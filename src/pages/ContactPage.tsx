import { Phone, Mail, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import { COMPANY } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { QuoteForm } from '../components/QuoteForm';

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact Us – Mansa Enterprises, Ranchi | +91 92962 40972',
    description:
      'Contact Mansa Enterprises in Ranchi, Jharkhand. Call +91 92962 40972, WhatsApp, email sales.teammansa@gmail.com, or submit an institutional supply enquiry.',
  });

  const officeCards = [
    COMPANY.offices.registered,
    COMPANY.offices.branch,
    COMPANY.offices.manufacturing,
  ];

  return (
    <div>
      <section className="bg-[#092D62] text-white py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} dark />
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight">
            Contact Mansa Enterprises
          </h1>
          <p className="mt-3 text-base text-white/80 max-w-2xl">
            Reach our Ranchi offices and manufacturing unit for product quotations, bulk institutional procurement,
            and turnkey project enquiries.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F4F6F9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Official Direct Channels & 3 Ranchi Locations */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h2 className="text-xl font-bold text-[#092D62]">Direct Contact Channels</h2>
                <p className="mt-1.5 text-sm text-[#526074]">
                  Official sales and institutional procurement desk for {COMPANY.name}.
                </p>

                <div className="mt-5 space-y-3.5">
                  <a
                    href={COMPANY.phoneHref}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-md border border-slate-200 hover:border-[#092D62] hover:bg-[#F4F6F9] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-[#092D62] shrink-0" aria-hidden="true" />
                      <span>
                        <span className="block text-xs text-[#526074]">Official Phone</span>
                        <span className="block text-base font-bold text-[#092D62] tabular-nums">
                          {COMPANY.phoneDisplay}
                        </span>
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-[#164E91]">Call Now</span>
                  </a>

                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-3.5 rounded-md bg-[#168B58] text-white hover:bg-[#127348] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>
                        <span className="block text-xs text-white/80">WhatsApp Business Desk</span>
                        <span className="block text-base font-bold tabular-nums">{COMPANY.phoneDisplay}</span>
                      </span>
                    </span>
                    <span className="text-xs font-semibold">Chat →</span>
                  </a>

                  <a
                    href={COMPANY.emailHref}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-md border border-slate-200 hover:border-[#164E91] hover:bg-[#F4F6F9] transition-colors"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Mail className="w-5 h-5 text-[#164E91] shrink-0" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="block text-xs text-[#526074]">Official Email</span>
                        <span className="block text-sm font-semibold text-[#092D62] truncate">
                          {COMPANY.email}
                        </span>
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-[#164E91] shrink-0">Email</span>
                  </a>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
                <h2 className="text-xl font-bold text-[#092D62]">Offices & Manufacturing Unit</h2>
                {officeCards.map((office) => (
                  <div key={office.title} className="pb-4 last:pb-0 border-b last:border-b-0 border-slate-100">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#168B58] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <h3 className="text-sm font-bold text-[#092D62]">{office.title}</h3>
                        <p className="mt-1 text-sm text-[#526074] leading-relaxed">{office.address}</p>
                        <a
                          href={office.mapsQuery}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#164E91] hover:text-[#092D62]"
                        >
                          Open Location on Google Maps
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Validated Contact & Quote Form */}
            <div className="lg:col-span-7">
              <QuoteForm
                formType="contact"
                title="Send an Enquiry or Request a Quote"
                subtitle="Complete the form below for tender quotations, institutional supply discussions, or product catalogues."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
