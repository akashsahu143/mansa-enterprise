import { useState } from 'react';
import { ZoomIn, FileText } from 'lucide-react';
import { CERTIFICATIONS, ADDITIONAL_REGISTRATIONS } from '../data/certifications';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';

export function CertificationsPage() {
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useDocumentMeta({
    title: 'Certifications & Recognitions – 11 Quality & Compliance Standards | Mansa Enterprises',
    description:
      'View original ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, ISO 13485:2016, GMP, GreenGuard, RoHS, CE, MSME ZED Bronze, IEC, OHSAS 18001:2007, and NSIC registrations of Mansa Enterprises.',
  });

  const certLightboxList: LightboxItem[] = CERTIFICATIONS.map((c) => ({
    src: c.fullCertificateImage || c.sealImage,
    title: `${c.order}. ${c.title} – ${c.subtitle}`,
    subtitle: c.certificateNo ? `Certificate No.: ${c.certificateNo}` : 'Original Certification Graphic — Mansa Enterprises',
  }));

  const regLightboxList: LightboxItem[] = ADDITIONAL_REGISTRATIONS.map((doc) => ({
    src: doc.image,
    title: doc.title,
    subtitle: doc.subtitle,
  }));

  return (
    <div>
      <section className="bg-[#092D62] text-white py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Certifications' }]} dark />
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight">
            Certifications & Recognitions
          </h1>
          <p className="mt-3 text-base text-white/80 max-w-3xl leading-relaxed">
            Original certification seals and registration documents supporting Mansa Enterprises quality management,
            environmental compliance, occupational safety, medical device standards, and manufacturing practices. Click
            any entry to inspect the original certificate scan.
          </p>
        </div>
      </section>

      {/* All 11 Official Certifications */}
      <section className="py-14 lg:py-18 bg-[#F4F6F9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#092D62]">
                11 Official Certifications & Compliance Registrations
              </h2>
              <p className="mt-1.5 text-sm text-[#526074]">
                Original seals extracted directly from the Mansa Enterprises Certification Details reference.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setLightboxItems([
                  {
                    src: '/certificates/certification-overview.jpg',
                    title: 'Mansa Enterprises — Complete Certifications & Recognitions Sheet',
                    subtitle: 'Original 11-Certification Reference Graphic',
                  },
                ]);
                setLightboxIdx(0);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white border border-slate-300 text-xs sm:text-sm font-semibold text-[#092D62] hover:bg-slate-50 whitespace-nowrap self-start sm:self-auto"
            >
              <FileText className="w-4 h-4 text-[#164E91]" aria-hidden="true" />
              View Original Reference Sheet
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <article
                key={cert.id}
                className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between hover:border-[#164E91]/50 transition-colors"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setLightboxItems(certLightboxList);
                        setLightboxIdx(idx);
                      }}
                      aria-label={`View original certificate for ${cert.title}`}
                      className="w-24 h-24 shrink-0 rounded-md border border-slate-100 bg-white p-1.5 hover:border-[#164E91]/50 transition-colors"
                    >
                      <SmartImage
                        src={cert.sealImage}
                        alt={`${cert.title} original seal`}
                        className="w-full h-full object-contain"
                      />
                    </button>
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-[#526074] tabular-nums">
                        {String(cert.order).padStart(2, '0')} / 11
                      </p>
                      <h3 className="mt-0.5 text-lg font-bold text-[#092D62]">{cert.title}</h3>
                      <p className="text-xs font-semibold text-[#164E91] mt-0.5">{cert.subtitle}</p>
                      {cert.certificateNo && (
                        <p className="text-[11px] font-mono text-[#526074] mt-1 tabular-nums">
                          Ref: {cert.certificateNo}
                        </p>
                      )}
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-[#526074] leading-relaxed">{cert.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs text-[#526074]">Original certificate scan</span>
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxItems(certLightboxList);
                      setLightboxIdx(idx);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#092D62] hover:text-[#164E91]"
                  >
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    View Certificate
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NSIC Manufacturing License & ISO 50001 Registration Gallery */}
      <section className="py-14 lg:py-18 bg-white border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#092D62]">
              NSIC Manufacturing Enlistment & Additional Registrations
            </h2>
            <p className="mt-1.5 text-sm text-[#526074]">
              Original Government Purchase Enlistment and Energy Management documentation from the Company Profile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ADDITIONAL_REGISTRATIONS.map((doc, idx) => (
              <article key={doc.id} className="border border-slate-200 rounded-lg overflow-hidden bg-white flex flex-col">
                <button
                  type="button"
                  onClick={() => {
                    setLightboxItems(regLightboxList);
                    setLightboxIdx(idx);
                  }}
                  aria-label={`Zoom ${doc.title}`}
                  className="group relative aspect-[3/4] bg-[#F4F6F9] border-b border-slate-200 overflow-hidden"
                >
                  <SmartImage
                    src={doc.image}
                    alt={doc.title}
                    className="w-full h-full object-contain p-2 group-hover:scale-[1.02] transition-transform duration-200"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#092D62]/90 text-white text-xs font-semibold">
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    Zoom
                  </span>
                </button>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#092D62]">{doc.title}</h3>
                  <p className="mt-1 text-xs text-[#526074] leading-relaxed">{doc.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  );
}
