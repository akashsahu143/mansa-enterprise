import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY } from '../data/company';
import { useCatalog } from '../context/CatalogContext';

export function Footer() {
  const { sectors } = useCatalog();

  return (
    <footer className="bg-[#092D62] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Summary */}
          <div className="lg:col-span-4">
            <div className="inline-block bg-white rounded-md px-3.5 py-2 mb-4">
              <img
                src={COMPANY.logo}
                alt="Mansa Enterprises Logo"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              Established in {COMPANY.established}, {COMPANY.displayName} is an ISO 9001:2015 certified enterprise engaged in
              manufacturing, production, import, supply, and institutional procurement across India. Furniture brand:{' '}
              <strong className="text-white">{COMPANY.furnitureBrand}</strong>.
            </p>
            <div className="mt-5 space-y-2.5 text-sm">
              <a
                href={COMPANY.phoneHref}
                className="flex items-center gap-2.5 text-white hover:text-[#86EFAC] transition-colors font-semibold tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#168B58] shrink-0" aria-hidden="true" />
                {COMPANY.phoneDisplay}
              </a>
              <a
                href={COMPANY.emailHref}
                className="flex items-center gap-2.5 text-white/90 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#168B58] shrink-0" aria-hidden="true" />
                {COMPANY.email}
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-md bg-[#168B58] hover:bg-[#13794c] text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp Enquiry ({COMPANY.phoneDisplay})
              </a>
            </div>
          </div>

          {/* Business Sectors */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white tracking-wide mb-4">Our Business Sectors</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-white/80">
              {sectors.map((s) => (
                <li key={s.slug}>
                  <Link to={`/sectors/${s.slug}`} className="hover:text-white transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white tracking-wide mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Product Catalogue</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Projects & Experience</Link></li>
              <li><Link to="/certifications" className="hover:text-white transition-colors">Certifications</Link></li>
              <li><Link to="/infrastructure" className="hover:text-white transition-colors">Infrastructure</Link></li>
              <li><Link to="/request-quote" className="hover:text-white transition-colors">Request a Quote</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/admin" className="text-white/60 hover:text-white transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Offices & Manufacturing Unit */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white tracking-wide mb-4">Offices & Manufacturing Unit</h3>
            <div className="space-y-4 text-xs text-white/80 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#168B58] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">{COMPANY.offices.registered.title}</div>
                  <div>{COMPANY.offices.registered.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#168B58] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">{COMPANY.offices.branch.title}</div>
                  <div>{COMPANY.offices.branch.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#168B58] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">{COMPANY.offices.manufacturing.title}</div>
                  <div>{COMPANY.offices.manufacturing.address}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved. Proprietor: {COMPANY.proprietor}.
          </p>
          <p>
            Ranchi, Jharkhand, India · Official Desk: {COMPANY.phoneDisplay}
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10 text-center text-xs text-white/75">
          Designed and Developed by <span className="font-semibold text-white">Zephyrra Studio</span>
        </div>
      </div>
    </footer>
  );
}
