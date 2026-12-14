import { useSearchParams } from 'react-router-dom';
import { Phone, MessageCircle, Mail, CheckCircle2 } from 'lucide-react';
import { COMPANY } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { QuoteForm } from '../components/QuoteForm';

export function RequestQuotePage() {
  const [params] = useSearchParams();
  const defaultSector = params.get('sector') || '';
  const defaultCategory = params.get('category') || '';
  const defaultProduct = params.get('product') || '';

  useDocumentMeta({
    title: 'Request a Quote – Institutional & Bulk Procurement | Mansa Enterprises',
    description:
      'Submit a formal quotation request to Mansa Enterprises for TEXON furniture, medical equipment, agriculture, hospitality, IT, solar, kitchen, sports, or uniform supplies.',
  });

  return (
    <div>
      <section className="bg-[#092D62] text-white py-12 lg:py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Request a Quote' }]} dark />
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Request a Formal Quotation
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-white/80 max-w-2xl">
            Provide your sector, category, quantity, and project details to receive pricing and official product
            specifications from Mansa Enterprises.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F4F6F9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <QuoteForm
                defaultSector={defaultSector}
                defaultCategory={defaultCategory}
                defaultProduct={defaultProduct}
                formType="quote"
                title="Institutional & B2B Quotation Form"
                subtitle="All enquiries are logged with a unique tracking reference code."
              />
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h2 className="text-lg font-bold text-[#092D62]">Procurement Assistance</h2>
                <ul className="mt-4 space-y-3 text-sm text-[#526074]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#168B58] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Registered GeM Seller (Brand: {COMPANY.furnitureBrand})</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#168B58] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Bulk institutional, district, and turnkey tender supply</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#168B58] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>30,480 sq. ft. Ranchi warehouse for staged deliveries</span>
                  </li>
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
                  <a
                    href={COMPANY.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91] tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    Call {COMPANY.phoneDisplay}
                  </a>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#168B58] text-white text-sm font-semibold hover:bg-[#127348]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    WhatsApp Quotation Desk
                  </a>
                  <a
                    href={COMPANY.emailHref}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-slate-300 text-xs sm:text-sm font-medium text-[#092D62] hover:bg-[#F4F6F9]"
                  >
                    <Mail className="w-4 h-4 text-[#164E91]" aria-hidden="true" />
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
