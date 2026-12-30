import { useState, type ReactNode } from 'react';
import { ArrowUpRight, Mail, MapPin, Menu, MessageSquare, Phone, X } from 'lucide-react';
import { BUSINESS, LOGO_SRC } from '../data/business';
import { Link, useRouter } from '../lib/router';
import { useFirebase } from '../contexts/FirebaseContext';

const NAV_ITEMS = [
  { label: 'Services', to: '/services/' },
  { label: 'Areas', to: '/service-areas/' },
  { label: 'About', to: '/about-us/' },
  { label: 'Contact', to: '/contact-us/' },
  { label: 'Owner', to: '/owner/' },
];

export function Layout({
  children,
}: {
  children: ReactNode;
  snapCanvas?: boolean;
}) {
  const { path } = useRouter();
  const { ownerSettings } = useFirebase();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (target: string) => {
    if (target === '/') return path === '/';
    return path.startsWith(target);
  };

  const hoursDisplay =
    ownerSettings.hoursPublished && ownerSettings.hoursSummary
      ? ownerSettings.hoursSummary
      : BUSINESS.hoursFallback;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F6] text-[#111315]">
      {/* Sleek Light Sticky Header — transparent logo sits directly with zero background box */}
      <header className="sticky top-0 z-40 h-16 bg-[#F4F5F6]/92 backdrop-blur-md border-b border-[#DFE3E7]/80">
        <div className="max-w-7xl mx-auto h-full px-5 md:px-10 flex items-center justify-between gap-8">
          {/* Brand Logo — no background box */}
          <Link
            to="/"
            ariaLabel={`${BUSINESS.name} home`}
            className="inline-flex items-center shrink-0"
          >
            <img
              src={LOGO_SRC}
              alt={BUSINESS.name}
              width={132}
              height={48}
              decoding="async"
              className="h-9 md:h-10 w-auto object-contain"
            />
          </Link>

          {/* Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#525860]"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                  isActive(item.to)
                    ? 'text-[#111315] border-[#111315]'
                    : 'border-transparent hover:text-[#111315]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Primary Pill CTA (reference-inspired dark button with circular arrow) */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/request-service/"
              className="hidden md:inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 text-sm font-medium bg-[#111315] hover:bg-[#23272C] text-white rounded-full transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Service</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#111315] inline-flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#DFE3E7] text-[#111315] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-x-0 top-16 bottom-14 z-30 bg-[#F4F5F6] border-b border-[#DFE3E7] overflow-y-auto"
          role="dialog"
          aria-label="Mobile menu"
        >
          <nav className="px-6 py-6 flex flex-col divide-y divide-[#DFE3E7]">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-4 text-lg font-semibold ${
                  isActive(item.to) ? 'text-[#2F52A3]' : 'text-[#111315]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/faqs/"
              onClick={() => setMobileMenuOpen(false)}
              className={`py-4 text-lg font-semibold ${
                isActive('/faqs/') ? 'text-[#2F52A3]' : 'text-[#111315]'
              }`}
            >
              FAQs
            </Link>
          </nav>

          <div className="px-6 pt-4 pb-8 space-y-5">
            <a
              href={BUSINESS.phoneHref}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#111315] text-white font-semibold text-sm"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
            </a>
            <div className="flex items-center justify-center gap-2.5">
              <a
                href={BUSINESS.phoneHref}
                aria-label={`Call ${BUSINESS.phoneDisplay}`}
                title="Call"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white border border-[#DFE3E7] text-[#111315] hover:border-[#111315] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.smsHref}
                aria-label={`Text ${BUSINESS.phoneDisplay}`}
                title="Text"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white border border-[#DFE3E7] text-[#111315] hover:border-[#111315] transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.emailHref}
                aria-label={`Email ${BUSINESS.email}`}
                title="Email"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white border border-[#DFE3E7] text-[#111315] hover:border-[#111315] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Workshop directions"
                title="Directions"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white border border-[#DFE3E7] text-[#111315] hover:border-[#111315] transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs text-[#525860] text-center">{hoursDisplay}</p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 pb-16 md:pb-0">{children}</main>

      {/* Architectural Light-Gray Footer (inspired by reference) */}
      <footer className="bg-[#EAECEF] border-t border-[#D8DCE1] text-[#525860] pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-5">
              {/* Transparent logo with zero background box */}
              <Link
                to="/"
                ariaLabel={`${BUSINESS.name} home`}
                className="inline-flex items-center"
              >
                <img
                  src={LOGO_SRC}
                  alt={BUSINESS.name}
                  width={168}
                  height={61}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-auto object-contain"
                />
              </Link>
              <div className="space-y-1 text-sm text-[#111315]">
                <p className="font-semibold">{BUSINESS.address}</p>
                <p className="text-[#525860]">{hoursDisplay}</p>
              </div>
              {/* Icon-only contact & social links */}
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={BUSINESS.phoneHref}
                  aria-label={`Call ${BUSINESS.phoneDisplay}`}
                  title={`Call ${BUSINESS.phoneDisplay}`}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white border border-[#D4D8DD] text-[#111315] hover:bg-[#111315] hover:text-white hover:border-[#111315] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS.smsHref}
                  aria-label={`Text ${BUSINESS.phoneDisplay}`}
                  title={`Text ${BUSINESS.phoneDisplay}`}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white border border-[#D4D8DD] text-[#111315] hover:bg-[#111315] hover:text-white hover:border-[#111315] transition-colors"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS.emailHref}
                  aria-label={`Email ${BUSINESS.email}`}
                  title={`Email ${BUSINESS.email}`}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white border border-[#D4D8DD] text-[#111315] hover:bg-[#111315] hover:text-white hover:border-[#111315] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open workshop address in Google Maps"
                  title={BUSINESS.address}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white border border-[#D4D8DD] text-[#111315] hover:bg-[#111315] hover:text-white hover:border-[#111315] transition-colors"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-sm font-semibold text-[#111315]">Explore</p>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/services/" className="hover:text-[#111315] transition-colors">Services</Link></li>
                <li><Link to="/service-areas/" className="hover:text-[#111315] transition-colors">Service Areas</Link></li>
                <li><Link to="/request-service/" className="hover:text-[#111315] transition-colors">Request Service</Link></li>
                <li><Link to="/about-us/" className="hover:text-[#111315] transition-colors">About Us</Link></li>
                <li><Link to="/faqs/" className="hover:text-[#111315] transition-colors">FAQs</Link></li>
                <li><Link to="/contact-us/" className="hover:text-[#111315] transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-sm font-semibold text-[#111315]">Booking & notice</p>
              <p className="text-sm leading-relaxed">
                Online requests remain pending confirmation until accepted by the business. Indicative price ranges are shared after review.
              </p>
              <p className="text-xs leading-relaxed text-[#646B73]">
                Contact details and service areas are subject to final owner approval.
              </p>
              <div className="pt-2 flex items-center gap-4 text-xs">
                <Link to="/privacy-policy/" className="hover:text-[#111315] transition-colors">
                  Privacy Policy
                </Link>
                <span aria-hidden="true">·</span>
                <Link to="/owner/" className="hover:text-[#111315] transition-colors">
                  Owner Portal
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#D6DADF] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#646B73]">
            <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
            <p>Los Angeles, California</p>
          </div>
        </div>
      </footer>

      {/* Compact Sticky Mobile Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#F4F5F6]/95 backdrop-blur-md border-t border-[#DFE3E7] px-3 flex items-center gap-2.5">
        <a
          href={BUSINESS.phoneHref}
          className="flex-1 h-10 inline-flex items-center justify-center gap-2 bg-[#111315] text-white font-semibold text-sm rounded-full whitespace-nowrap"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
        </a>
        <Link
          to="/request-service/"
          className="h-10 px-4 inline-flex items-center justify-center bg-white border border-[#D4D8DD] text-[#111315] font-semibold text-sm rounded-full whitespace-nowrap shrink-0"
        >
          Request
        </Link>
      </div>
    </div>
  );
}
