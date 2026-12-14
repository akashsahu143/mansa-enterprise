import sharp from 'sharp';
import { buildProductImagePrompt } from '../src/utils/catalogHelpers.ts';

export interface GeneratedAiImageResult {
  previewDataUrl: string;
  mimeType: 'image/jpeg';
  modelUsed: string;
  revisedPrompt: string;
}

export function isOpenAiImageConfigured(): boolean {
  return Boolean((process.env.OPENAI_API_KEY || '').trim().length > 0);
}

interface OpenAiImageResponse {
  data?: Array<{
    b64_json?: string;
    revised_prompt?: string;
  }>;
  error?: {
    message?: string;
    code?: string;
    type?: string;
  };
}

async function callOpenAiImagesApi(
  apiKey: string,
  model: 'gpt-image-1' | 'dall-e-3',
  prompt: string
): Promise<{ ok: true; b64: string; revisedPrompt: string } | { ok: false; status: number; message: string; code?: string }> {
  const body =
    model === 'gpt-image-1'
      ? {
          model: 'gpt-image-1',
          prompt,
          n: 1,
          size: '1024x1024',
          quality: 'medium',
          output_format: 'png',
        }
      : {
          model: 'dall-e-3',
          prompt,
          n: 1,
          size: '1024x1024',
          quality: 'standard',
          response_format: 'b64_json',
        };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 55_000);

  try {
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const json = (await response.json().catch(() => ({}))) as OpenAiImageResponse;
    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        message: json.error?.message || `OpenAI API returned HTTP ${response.status}.`,
        code: json.error?.code,
      };
    }

    const first = json.data?.[0];
    if (!first?.b64_json) {
      return {
        ok: false,
        status: 502,
        message: 'OpenAI API did not return image data.',
      };
    }

    return {
      ok: true,
      b64: first.b64_json,
      revisedPrompt: first.revised_prompt || prompt,
    };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      status: isAbort ? 504 : 502,
      message: isAbort
        ? 'OpenAI image generation timed out. Please try again.'
        : 'Unable to reach OpenAI Images API from the server.',
    };
  } finally {
    clearTimeout(timeout);
  }
}

export async function generateProductImageWithOpenAI(params: {
  productName: string;
  sectorName?: string;
  subcategoryName?: string;
  customPrompt?: string;
}): Promise<{ ok: true; result: GeneratedAiImageResult } | { ok: false; status: number; error: string }> {
  const apiKey = (process.env.OPENAI_API_KEY || '').trim();
  if (!apiKey) {
    return {
      ok: false,
      status: 503,
      error:
        'OpenAI API key is not configured on the server. Add OPENAI_API_KEY in Settings > Secrets to generate product images with OpenAI.',
    };
  }

  const prompt = buildProductImagePrompt(params);

  let modelUsed: 'gpt-image-1' | 'dall-e-3' = 'gpt-image-1';
  let attempt = await callOpenAiImagesApi(apiKey, 'gpt-image-1', prompt);

  // If the OpenAI organization is not verified for gpt-image-1, cleanly fall back to dall-e-3
  if (
    !attempt.ok &&
    (attempt.status === 403 ||
      attempt.status === 404 ||
      /verified|gpt-image-1|model/i.test(attempt.message))
  ) {
    modelUsed = 'dall-e-3';
    attempt = await callOpenAiImagesApi(apiKey, 'dall-e-3', prompt);
  }

  if (!attempt.ok) {
    return {
      ok: false,
      status: attempt.status >= 400 && attempt.status < 600 ? attempt.status : 502,
      error: attempt.message,
    };
  }

  try {
    const rawBuf = Buffer.from(attempt.b64, 'base64');
    const normalized = await sharp(rawBuf, { limitInputPixels: 25_000_000, failOn: 'error' })
      .resize({
        width: 800,
        height: 600,
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 1 },
      })
      .flatten({ background: { r: 255, g: 255, b: 255 } })
      .jpeg({ quality: 86, progressive: true, mozjpeg: true })
      .toBuffer();

    return {
      ok: true,
      result: {
        previewDataUrl: `data:image/jpeg;base64,${normalized.toString('base64')}`,
        mimeType: 'image/jpeg',
        modelUsed,
        revisedPrompt: attempt.revisedPrompt,
      },
    };
  } catch {
    return {
      ok: false,
      status: 502,
      error: 'Received image from OpenAI could not be processed.',
    };
  }
}
