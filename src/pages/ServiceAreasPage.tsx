import { ArrowLeft, ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS, SERVICE_AREAS, SERVICES, type ServiceArea } from '../data/business';
import { Link, usePageMeta } from '../lib/router';
import { ServiceAreaMap } from '../components/ServiceAreaMap';

export function ServiceAreasPage({ citySlug }: { citySlug?: string }) {
  if (citySlug) {
    const area = SERVICE_AREAS.find((a) => a.slug === citySlug);
    if (area) return <AreaDetailView area={area} />;
  }
  return <AreasOverviewView />;
}

function AreasOverviewView() {
  usePageMeta(
    'Service Areas – JR Mobile Mechanic Repair',
    'Mobile mechanic and workshop service across Los Angeles, Burbank, Alhambra, Glendale, Universal City, West Hollywood, Pasadena, Downey, Norwalk, and nearby areas.'
  );

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20 space-y-14">
      <div className="max-w-3xl space-y-4">
        <h1 className="font-display font-bold text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] tracking-tight">
          <span className="text-[#111315] block">Service areas</span>
          <span className="text-[#8A9199] block">Los Angeles & 12 cities</span>
        </h1>
        <p className="text-base text-[#525860] leading-relaxed">
          Call to confirm travel availability for your exact address and vehicle issue.
        </p>
      </div>

      <ServiceAreaMap />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {SERVICE_AREAS.map((area) => (
          <article
            key={area.slug}
            className="bg-white border border-[#E5E8EC] rounded-2xl p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#2F52A3]">{area.region}</p>
              <h2 className="text-xl font-bold text-[#111315]">{area.name}</h2>
              <p className="text-sm text-[#525860] leading-relaxed">{area.description}</p>
            </div>
            <div className="pt-3 border-t border-[#ECEEF1] flex items-center justify-between text-xs font-medium">
              <Link
                to={`/service-areas/${area.slug}/`}
                className="text-[#111315] hover:text-[#2F52A3]"
              >
                City page
              </Link>
              <Link
                to={`/request-service/?area=${encodeURIComponent(area.name)}`}
                className="text-[#2F52A3] hover:text-[#244083] inline-flex items-center gap-1"
              >
                Request service
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function AreaDetailView({ area }: { area: ServiceArea }) {
  usePageMeta(
    `Mobile Mechanic in ${area.name}, CA – ${BUSINESS.name}`,
    `${area.description} Call ${BUSINESS.phoneDisplay} or submit a booking request pending confirmation.`
  );

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-10 py-12 md:py-20 space-y-12">
      <Link
        to="/service-areas/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#525860] hover:text-[#111315]"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        All service areas
      </Link>

      <div className="space-y-5 max-w-3xl">
        <p className="text-sm font-medium text-[#2F52A3] inline-flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
          {area.region}
        </p>
        <h1 className="font-display font-bold text-[clamp(2rem,4vw,3.3rem)] leading-[1.06] tracking-tight text-[#111315]">
          Mobile mechanic & workshop repair serving {area.name}.
        </h1>
        <p className="text-base md:text-lg text-[#525860] leading-relaxed">
          {area.description}
        </p>
        <p className="text-sm text-[#646B73]">{area.distanceNote}</p>

        <div className="pt-2 flex flex-wrap items-center gap-3.5">
          <Link
            to={`/request-service/?area=${encodeURIComponent(area.name)}`}
            className="min-h-[46px] pl-5 pr-1.5 inline-flex items-center gap-2.5 bg-[#111315] hover:bg-[#23272C] text-white font-semibold text-sm rounded-full transition-colors"
          >
            <span>Request service in {area.name}</span>
            <span className="w-7 h-7 rounded-full bg-white text-[#111315] inline-flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </Link>
          <a
            href={BUSINESS.phoneHref}
            className="min-h-[46px] px-5 inline-flex items-center gap-2 bg-white border border-[#DFE3E7] text-[#111315] font-semibold text-sm rounded-full hover:border-[#111315] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#2F52A3]" aria-hidden="true" />
            <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-[#111315]">Services available to request</h2>
        <div className="bg-white border border-[#E5E8EC] rounded-2xl divide-y divide-[#ECEEF1] px-6">
          {SERVICES.map((svc) => (
            <Link
              key={svc.slug}
              to={`/services/${svc.slug}/`}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group"
            >
              <span className="font-semibold text-[#111315] group-hover:text-[#2F52A3] transition-colors">
                {svc.title}
              </span>
              <span className="text-xs text-[#646B73]">{svc.availabilityLabel}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
