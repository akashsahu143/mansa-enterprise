import { Link } from 'react-router-dom';
import { MapPin, Truck, Factory, Warehouse, ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';

export function InfrastructurePage() {
  useDocumentMeta({
    title: 'Infrastructure, Manufacturing Unit & 30,480 sq. ft. Warehouse | Mansa Enterprises',
    description:
      'Explore Mansa Enterprises infrastructure in Ranchi, Jharkhand: Registered Office, Branch Office, Kokar Manufacturing Unit, and 30,480 sq. ft. warehousing & logistics hub.',
  });

  return (
    <div>
      <section className="bg-[#092D62] text-white py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Infrastructure' }]} dark />
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight">
            Manufacturing Infrastructure & Warehousing
          </h1>
          <p className="mt-3 text-base text-white/80 max-w-3xl leading-relaxed">
            Purpose-built corporate offices, Kokar Industrial Area manufacturing unit, and a {COMPANY.warehouseAreaSqFt}{' '}
            warehousing facility in Ranchi enabling bulk production, quality inspection, and timely multi-district
            delivery.
          </p>
        </div>
      </section>

      {/* Four Key Facility Locations */}
      <section className="py-14 lg:py-18 bg-[#F4F6F9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPANY.infrastructureCapabilities.map((fac) => (
              <article
                key={fac.title}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] bg-[#F4F6F9] border-b border-slate-200 overflow-hidden">
                  <SmartImage
                    src={fac.image}
                    alt={fac.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-xl font-bold text-[#092D62]">{fac.title}</h2>
                  <p className="mt-2.5 text-sm text-[#526074] leading-relaxed flex-1">{fac.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NSIC Registered Annual Production Capacities & Operational Pillars */}
      <section className="py-14 lg:py-18 bg-white border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-[#092D62]">
                NSIC Enlisted Manufacturing Capacities
              </h2>
              <p className="mt-2 text-sm text-[#526074]">
                Documented annual production capacities recorded under NSIC Government Purchase Enlistment
                (Kokar Industrial Area, Ranchi).
              </p>

              <div className="mt-6 overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F4F6F9] text-[#092D62] border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Approved Manufacturing Category</th>
                      <th className="py-3 px-4 font-semibold text-right">Quantitative Capacity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {COMPANY.nsicCapabilities.map((row) => (
                      <tr key={row.item} className="hover:bg-[#F4F6F9]/50">
                        <td className="py-3 px-4 text-[#202938]">{row.item}</td>
                        <td className="py-3 px-4 text-right font-mono text-xs sm:text-sm font-medium text-[#092D62] tabular-nums whitespace-nowrap">
                          {row.capacity}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="p-6 rounded-lg bg-[#F4F6F9] border border-slate-200">
                <Warehouse className="w-6 h-6 text-[#164E91] mb-3" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#092D62]">30,480 sq. ft. Ranchi Warehouse</h3>
                <p className="mt-2 text-sm text-[#526074] leading-relaxed">
                  High-bay covered storage allowing organized staging for statewide institutional supplies, kit
                  packing, sample verification photography, and rapid dispatch.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-[#F4F6F9] border border-slate-200">
                <Factory className="w-6 h-6 text-[#168B58] mb-3" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#092D62]">Kokar Industrial Manufacturing</h3>
                <p className="mt-2 text-sm text-[#526074] leading-relaxed">
                  Dedicated fabrication, powder-coating, assembly, and institutional furniture manufacturing for
                  our TEXON product range and custom government specifications.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-[#F4F6F9] border border-slate-200">
                <Truck className="w-6 h-6 text-[#092D62] mb-3" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#092D62]">Regional & Multi-District Logistics</h3>
                <p className="mt-2 text-sm text-[#526074] leading-relaxed">
                  Experienced transport coordination reaching district headquarters, rural blocks, schools, and
                  health centres across Jharkhand and neighbouring states.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#164E91] hover:text-[#092D62]"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    View Office Addresses & Maps
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
