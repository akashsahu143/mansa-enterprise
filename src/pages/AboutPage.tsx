import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Mail, MapPin, ShieldCheck, Globe, FlaskConical, Landmark } from 'lucide-react';
import { COMPANY } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';

export function AboutPage() {
  useDocumentMeta({
    title: 'About Us – Mansa Enterprises | Established 1987 in Ranchi, Jharkhand',
    description:
      'Learn about Mansa Enterprises (Est. 1987), an ISO 9001:2015 certified manufacturing, import, and institutional procurement company in Ranchi, Jharkhand.',
  });

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#092D62] text-white py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} dark />
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight">
            About Mansa Enterprises
          </h1>
          <p className="mt-3 text-base sm:text-lg text-white/80 max-w-3xl">
            Over three decades of manufacturing, import, institutional supply, and government project execution since 1987.
          </p>
        </div>
      </section>

      {/* Main Company Profile */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-[#202938]/90 leading-relaxed">
              <div className="flex items-center gap-4 pb-5 border-b border-slate-200">
                <img
                  src={COMPANY.logo}
                  alt="Mansa Enterprises Original Logo"
                  className="h-14 w-auto object-contain"
                />
                <div>
                  <div className="text-lg font-bold text-[#092D62]">{COMPANY.name}</div>
                  <div className="text-xs sm:text-sm text-[#526074]">
                    Established {COMPANY.established} · Proprietor: {COMPANY.proprietor}
                  </div>
                </div>
              </div>

              {COMPANY.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-lg bg-[#F4F6F9] border border-slate-200">
                  <FlaskConical className="w-5 h-5 text-[#164E91] mb-2" aria-hidden="true" />
                  <h2 className="text-base font-bold text-[#092D62]">Research & Development (R&D)</h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#526074] leading-relaxed">
                    Guided by specialists, we continuously refine institutional furniture, appliances, and livelihood tools
                    to match field requirements and evolving standards.
                  </p>
                </div>
                <div className="p-5 rounded-lg bg-[#F4F6F9] border border-slate-200">
                  <Globe className="w-5 h-5 text-[#168B58] mb-2" aria-hidden="true" />
                  <h2 className="text-base font-bold text-[#092D62]">Business Collaborations & Import</h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#526074] leading-relaxed">
                    Registered under Importer-Exporter Code (IEC) with established international supplier partnerships
                    supporting global best practices.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
                <div className="aspect-[16/10] bg-[#F4F6F9]">
                  <SmartImage
                    src="/images/company/ranchi-warehouse.jpg"
                    alt="Mansa Enterprises 30,480 sq. ft. Ranchi Warehouse"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#092D62]">Institutional Scale & Logistics</h3>
                  <p className="mt-1.5 text-sm text-[#526074]">
                    Backed by a {COMPANY.warehouseAreaSqFt} warehouse in Ranchi, our Kokar Industrial Area manufacturing
                    unit, and experienced multi-district logistics teams.
                  </p>
                </div>
              </div>

              <div className="border border-slate-200 rounded-lg p-5 bg-[#F4F6F9]">
                <h3 className="text-base font-bold text-[#092D62] mb-3">Official Corporate Desk</h3>
                <div className="space-y-3 text-sm text-[#202938]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#164E91] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <div className="font-semibold">{COMPANY.offices.registered.title}</div>
                      <div className="text-xs text-[#526074]">{COMPANY.offices.registered.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#168B58] shrink-0 mt-0.5" aria-hidden="true" />
                    <a href={COMPANY.phoneHref} className="font-semibold text-[#092D62] hover:underline tabular-nums">
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#164E91] shrink-0 mt-0.5" aria-hidden="true" />
                    <a href={COMPANY.emailHref} className="font-medium text-[#164E91] hover:underline">
                      {COMPANY.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GeM & TEXON Brand + Financial Strength */}
      <section className="py-14 lg:py-18 bg-[#F4F6F9] border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#168B58] mb-2">Public Procurement Ready</p>
                <h2 className="text-2xl font-bold text-[#092D62]">{COMPANY.gemInfo.title}</h2>
                <p className="mt-3 text-sm text-[#526074] leading-relaxed">{COMPANY.gemInfo.description}</p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 items-center pt-5 border-t border-slate-100">
                <div className="bg-[#F4F6F9] rounded p-3 h-24 flex items-center justify-center">
                  <SmartImage
                    src={COMPANY.gemInfo.gemLogo}
                    alt="Government e-Marketplace (GeM) Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="bg-[#F4F6F9] rounded p-3 h-24 flex items-center justify-center">
                  <SmartImage
                    src={COMPANY.gemInfo.image}
                    alt="TEXON Brand Registration on GeM for Mansa Enterprises"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#164E91] mb-2">
                  <Landmark className="w-4 h-4" aria-hidden="true" />
                  <span>Financial Strength & Execution Stability</span>
                </div>
                <h2 className="text-2xl font-bold text-[#092D62]">Financial Capability</h2>
                <ul className="mt-4 space-y-3 text-sm text-[#202938]/90 leading-relaxed">
                  <li>
                    • Continuous and successful institutional supply operations in Jharkhand with a clean financial
                    standing and established relationships with nationalized banks.
                  </li>
                  <li>
                    • Audited balance sheets demonstrating stable turnover, healthy net worth, and liquidity to
                    execute multi-district contracts without cash-flow constraints.
                  </li>
                  <li>
                    • Estimated financial capacity exceeding <strong className="text-[#092D62]">₹100 Crores</strong>{' '}
                    to execute large-scale institutional and government projects on schedule.
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-3">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#092D62] hover:text-[#164E91]"
                >
                  View Documented Work Orders
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <span className="text-slate-300">|</span>
                <Link
                  to="/certifications"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168B58] hover:text-[#092D62]"
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  View 11 Certifications
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
