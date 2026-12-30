import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Phone } from 'lucide-react';
import { BUSINESS, SERVICES, type ServiceItem } from '../data/business';
import { Link, usePageMeta } from '../lib/router';
import { SafeImage } from '../components/SafeImage';

type FilterMode = 'all' | 'mobile-friendly' | 'workshop-recommended';

export function ServicesPage({ slug }: { slug?: string }) {
  if (slug) {
    const found = SERVICES.find((s) => s.slug === slug);
    if (found) {
      return <ServiceDetailView service={found} />;
    }
  }
  return <ServicesDirectoryView />;
}

function ServicesDirectoryView() {
  const [filter, setFilter] = useState<FilterMode>('all');

  usePageMeta(
    'Services – JR Mobile Mechanic Repair',
    'Browse mobile mechanic and Los Angeles workshop auto repair services including diagnostics, brakes, batteries, oil changes, steering, AC, and engine repair.'
  );

  const filtered = SERVICES.filter((service) => {
    if (filter === 'all') return true;
    if (filter === 'mobile-friendly') {
      return service.availability === 'both' || service.availability === 'mobile-primary';
    }
    return service.availability === 'workshop-recommended';
  });

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20 space-y-12">
      <div className="max-w-3xl space-y-4">
        <h1 className="font-display font-bold text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] tracking-tight">
          <span className="text-[#111315] block">Automotive services</span>
          <span className="text-[#8A9199] block">Mobile & workshop</span>
        </h1>
        <p className="text-base text-[#525860] leading-relaxed">
          {BUSINESS.pricingNote}
        </p>
      </div>

      {/* Filter buttons */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#DFE3E7] pb-5">
        {(
          [
            { key: 'all', label: `All services (${SERVICES.length})` },
            { key: 'mobile-friendly', label: 'Mobile or workshop' },
            { key: 'workshop-recommended', label: 'Workshop recommended' },
          ] as { key: FilterMode; label: string }[]
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
              filter === tab.key
                ? 'bg-[#111315] text-white'
                : 'bg-white text-[#525860] hover:text-[#111315] border border-[#DFE3E7]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((service) => (
          <article
            key={service.slug}
            className="bg-white border border-[#E5E8EC] rounded-2xl p-6 md:p-7 flex flex-col justify-between gap-6 hover:border-[#C7CDD4] transition-colors"
          >
            <div className="space-y-3">
              <p className="text-xs text-[#646B73]">
                {service.category} · {service.availabilityLabel}
              </p>
              <h2 className="text-2xl font-bold text-[#111315] tracking-tight">
                <Link
                  to={`/services/${service.slug}/`}
                  className="hover:text-[#2F52A3] transition-colors"
                >
                  {service.title}
                </Link>
              </h2>
              <p className="text-sm md:text-[15px] text-[#525860] leading-relaxed">
                {service.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-[#ECEEF1] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#646B73]">{service.pricingGuidance}</span>
              <div className="flex items-center gap-4 text-sm font-semibold">
                <Link
                  to={`/services/${service.slug}/`}
                  className="text-[#111315] hover:text-[#2F52A3] inline-flex items-center gap-1 whitespace-nowrap"
                >
                  Details
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/request-service/?service=${encodeURIComponent(service.title)}`}
                  className="text-[#2F52A3] hover:text-[#244083] whitespace-nowrap"
                >
                  Request
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ServiceDetailView({ service }: { service: ServiceItem }) {
  usePageMeta(
    `${service.title} – JR Mobile Mechanic Repair`,
    `${service.summary} Available through mobile service or our Los Angeles workshop. Call ${BUSINESS.phoneDisplay} or request service online.`
  );

  const recommendedMode =
    service.availability === 'workshop-recommended' ? 'workshop' : 'mobile';

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-10 py-12 md:py-20 space-y-12">
      <Link
        to="/services/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#525860] hover:text-[#111315] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        All services
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-sm font-medium text-[#2F52A3]">
            {service.category} · {service.availabilityLabel}
          </p>
          <h1 className="font-display font-bold text-[clamp(2rem,4vw,3.3rem)] leading-[1.06] tracking-tight text-[#111315]">
            {service.title}
          </h1>
          <p className="text-base md:text-lg text-[#525860] leading-relaxed">
            {service.details}
          </p>

          {service.image && (
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#E5E8EC] bg-white">
              <SafeImage
                src={service.image}
                alt={service.title}
                width={800}
                height={597}
                className="w-full h-full object-cover"
                fallbackLabel={service.title}
              />
            </div>
          )}

          <div className="pt-4 space-y-4">
            <h2 className="text-xl font-bold text-[#111315]">
              Common signs you may need this service
            </h2>
            <ul className="bg-white border border-[#E5E8EC] rounded-2xl divide-y divide-[#ECEEF1] px-6">
              {service.commonSigns.map((sign) => (
                <li key={sign} className="py-4 text-sm md:text-[15px] text-[#525860]">
                  {sign}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:col-span-5 bg-white border border-[#E5E8EC] rounded-2xl p-6 md:p-8 space-y-6 lg:sticky lg:top-24">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#111315]">Request an estimate</h2>
            <p className="text-sm text-[#525860] leading-relaxed">
              {service.pricingGuidance}
            </p>
          </div>

          <div className="text-xs text-[#525860] space-y-2 border-t border-[#ECEEF1] pt-4">
            <p>
              <strong className="text-[#111315]">Service fit:</strong> {service.availabilityLabel}
            </p>
            <p>
              <strong className="text-[#111315]">Booking status:</strong> Online requests remain pending confirmation until accepted.
            </p>
            <p>
              <strong className="text-[#111315]">Hours:</strong> {BUSINESS.hoursFallback}
            </p>
          </div>

          <div className="space-y-3 pt-1">
            <Link
              to={`/request-service/?service=${encodeURIComponent(service.title)}&mode=${recommendedMode}`}
              className="w-full min-h-[48px] pl-5 pr-2 inline-flex items-center justify-between bg-[#111315] hover:bg-[#23272C] text-white font-semibold text-sm rounded-full transition-colors"
            >
              <span>Request {service.title}</span>
              <span className="w-8 h-8 rounded-full bg-white text-[#111315] inline-flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="w-full min-h-[48px] px-5 inline-flex items-center justify-center gap-2 bg-[#F4F5F6] hover:bg-[#EAECEF] border border-[#DFE3E7] text-[#111315] font-semibold text-sm rounded-full transition-colors"
            >
              <Phone className="w-4 h-4 text-[#2F52A3]" aria-hidden="true" />
              <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
