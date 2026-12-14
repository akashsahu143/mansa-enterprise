import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Send, Phone, MessageCircle } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { COMPANY } from '../data/company';
import { validateQuoteForm } from '../utils/catalogLogic';

interface QuoteFormProps {
  defaultSector?: string;
  defaultCategory?: string;
  defaultProduct?: string;
  formType?: 'quote' | 'contact';
  title?: string;
  subtitle?: string;
}

export function QuoteForm({
  defaultSector = '',
  defaultCategory = '',
  defaultProduct = '',
  formType = 'quote',
  title = 'Request a Quote',
  subtitle = 'Share your institutional, commercial, or government procurement requirements. Our sales desk responds promptly.',
}: QuoteFormProps) {
  const { sectors } = useCatalog();

  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sector, setSector] = useState(defaultSector);
  const [productCategory, setProductCategory] = useState(defaultCategory);
  const [productName, setProductName] = useState(defaultProduct);
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // spam honeypot

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (defaultSector) setSector(defaultSector);
  }, [defaultSector]);

  useEffect(() => {
    if (defaultCategory) setProductCategory(defaultCategory);
  }, [defaultCategory]);

  useEffect(() => {
    if (defaultProduct) setProductName(defaultProduct);
  }, [defaultProduct]);

  const matchedSector = sectors.find((s) => s.name === sector || s.slug === sector);
  const subcategoryOptions = matchedSector ? matchedSector.subcategories : [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    const payload = {
      fullName,
      organization,
      email,
      phone,
      sector,
      productCategory,
      productName,
      quantity,
      message,
      website,
    };

    const validation = validateQuoteForm(payload);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, type: formType }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (!res.ok) {
          if (data.fieldErrors) setFieldErrors(data.fieldErrors);
          setServerError(data.error || 'Unable to submit your enquiry right now. Please try again.');
          return;
        }
        setSubmittedRef(data.referenceCode);
      } else {
        // Static Netlify hosting fallback: submit to Netlify Forms
        const formBody = new URLSearchParams({
          'form-name': 'mansa-enquiry',
          type: formType,
          fullName: payload.fullName,
          organization: payload.organization,
          email: payload.email,
          phone: payload.phone,
          sector: payload.sector,
          productCategory: payload.productCategory,
          productName: payload.productName,
          quantity: payload.quantity,
          message: payload.message,
          website: payload.website,
        });
        const netlifyRes = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formBody.toString(),
        });
        if (!netlifyRes.ok) {
          setServerError('Unable to submit your enquiry right now. Please call or WhatsApp +91 92962 40972.');
          return;
        }
        const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        const rand = Math.floor(1000 + Math.random() * 9000);
        setSubmittedRef(`ME-${dateStamp}-${rand}`);
      }
      setFullName('');
      setOrganization('');
      setEmail('');
      setPhone('');
      setQuantity('');
      setMessage('');
    } catch {
      setServerError('Network error while submitting your enquiry. You may also reach us directly at +91 92962 40972.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="bg-white border border-[#168B58]/30 rounded-lg p-6 sm:p-8" data-testid="quote-success">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#168B58] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-bold text-[#092D62]">Enquiry Submitted Successfully</h3>
            <p className="mt-2 text-sm text-[#202938]">
              Thank you for contacting Mansa Enterprises. Your enquiry has been recorded under reference number{' '}
              <span className="font-mono font-semibold text-[#092D62] tabular-nums">{submittedRef}</span>.
            </p>
            <p className="mt-2 text-sm text-[#526074]">
              Our procurement team will review your requirements and contact you shortly. For immediate assistance,
              call or message our official desk directly.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md bg-[#092D62] text-white hover:bg-[#164E91] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call {COMPANY.phoneDisplay}
              </a>
              <a
                href={`${COMPANY.whatsappHref}?text=${encodeURIComponent(
                  `Hello Mansa Enterprises, I submitted enquiry reference ${submittedRef}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md bg-[#168B58] text-white hover:bg-[#127348] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp Follow-up
              </a>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#164E91] hover:text-[#092D62] underline underline-offset-4"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8"
      aria-label={title}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#092D62]">{title}</h2>
        <p className="mt-1.5 text-sm text-[#526074]">{subtitle}</p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Honeypot hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="qf-website">Website</label>
        <input
          id="qf-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label htmlFor="qf-fullName" className="block text-sm font-medium text-[#202938] mb-1.5">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="qf-fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
          />
          {fieldErrors.fullName && <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="qf-organization" className="block text-sm font-medium text-[#202938] mb-1.5">
            Company / Organisation Name <span className="text-red-600">*</span>
          </label>
          <input
            id="qf-organization"
            name="organization"
            type="text"
            required
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Department, School, Hospital, or Company"
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
          />
          {fieldErrors.organization && <p className="mt-1 text-xs text-red-600">{fieldErrors.organization}</p>}
        </div>

        <div>
          <label htmlFor="qf-email" className="block text-sm font-medium text-[#202938] mb-1.5">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="qf-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@organisation.com"
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
          />
          {fieldErrors.email && <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="qf-phone" className="block text-sm font-medium text-[#202938] mb-1.5">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="qf-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
          />
          {fieldErrors.phone && <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>}
        </div>

        <div>
          <label htmlFor="qf-sector" className="block text-sm font-medium text-[#202938] mb-1.5">
            Sector <span className="text-red-600">*</span>
          </label>
          <select
            id="qf-sector"
            name="sector"
            required
            value={sector}
            onChange={(e) => {
              setSector(e.target.value);
              setProductCategory('');
            }}
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
          >
            <option value="">Select a business sector</option>
            {sectors.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Turnkey & General Institutional Supply">Turnkey & General Institutional Supply</option>
          </select>
          {fieldErrors.sector && <p className="mt-1 text-xs text-red-600">{fieldErrors.sector}</p>}
        </div>

        <div>
          <label htmlFor="qf-productCategory" className="block text-sm font-medium text-[#202938] mb-1.5">
            Product Category
          </label>
          {subcategoryOptions.length > 0 ? (
            <select
              id="qf-productCategory"
              name="productCategory"
              value={productCategory}
              onChange={(e) => setProductCategory(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
            >
              <option value="">Select product category</option>
              {subcategoryOptions.map((sub) => (
                <option key={sub.slug} value={sub.name}>
                  {sub.name}
                </option>
              ))}
            </select>
          ) : (
            <input
              id="qf-productCategory"
              name="productCategory"
              type="text"
              value={productCategory}
              onChange={(e) => setProductCategory(e.target.value)}
              placeholder="e.g., School & Classroom Furniture"
              className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
            />
          )}
        </div>

        <div>
          <label htmlFor="qf-productName" className="block text-sm font-medium text-[#202938] mb-1.5">
            Product Name
          </label>
          <input
            id="qf-productName"
            name="productName"
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="e.g., Student Desks, Hospital Beds, Autoclaves"
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
          />
        </div>

        <div>
          <label htmlFor="qf-quantity" className="block text-sm font-medium text-[#202938] mb-1.5">
            Quantity
          </label>
          <input
            id="qf-quantity"
            name="quantity"
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g., 250 units / Bulk Tender"
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
          />
          {fieldErrors.quantity && <p className="mt-1 text-xs text-red-600">{fieldErrors.quantity}</p>}
        </div>
      </div>

      <div className="mt-4 sm:mt-5">
        <label htmlFor="qf-message" className="block text-sm font-medium text-[#202938] mb-1.5">
          Message / Project Specifications <span className="text-red-600">*</span>
        </label>
        <textarea
          id="qf-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Include delivery location, timeline, tender or institutional specifications..."
          className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
        />
        {fieldErrors.message && <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>}
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91] disabled:opacity-60 transition-colors whitespace-nowrap"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
        </button>
        <p className="text-xs text-[#526074]">
          Direct desk:{' '}
          <a href={COMPANY.phoneHref} className="font-semibold text-[#092D62] hover:underline">
            {COMPANY.phoneDisplay}
          </a>{' '}
          ·{' '}
          <a href={COMPANY.emailHref} className="font-medium text-[#164E91] hover:underline">
            {COMPANY.email}
          </a>
        </p>
      </div>
    </form>
  );
}
