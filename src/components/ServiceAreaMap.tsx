import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { SERVICE_AREAS, type ServiceArea } from '../data/business';
import { Link } from '../lib/router';

export function ServiceAreaMap({ compact = false }: { compact?: boolean }) {
  const [selectedSlug, setSelectedSlug] = useState<string>('los-angeles');
  const selected: ServiceArea =
    SERVICE_AREAS.find((a) => a.slug === selectedSlug) ?? SERVICE_AREAS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Clean Light Schematic Map */}
      <div className="lg:col-span-7 relative bg-white border border-[#E5E8EC] rounded-2xl overflow-hidden p-5 sm:p-7 min-h-[340px] flex flex-col">
        <div className="flex items-center justify-between text-xs text-[#646B73] mb-3">
          <span className="font-medium text-[#111315]">Greater Los Angeles Coverage</span>
          <span>13 listed areas</span>
        </div>

        <div className="relative flex-1 w-full min-h-[260px]">
          <svg
            viewBox="0 0 100 96"
            className="w-full h-full max-h-[380px]"
            role="img"
            aria-label="Schematic service coverage map of Los Angeles and 12 surrounding cities"
          >
            <defs>
              <pattern id="basin-grid-light" width="10" height="10" patternUnits="userSpaceOnUse">
                <path
                  d="M 10 0 L 0 0 0 10"
                  fill="none"
                  stroke="#EEF0F3"
                  strokeWidth="0.4"
                />
              </pattern>
            </defs>
            <rect width="100" height="96" fill="url(#basin-grid-light)" rx="2" />

            {/* Stylized basin highways */}
            <path
              d="M 18 14 C 30 22, 42 40, 48 66 L 56 90"
              fill="none"
              stroke="#DCE0E5"
              strokeWidth="0.95"
              strokeDasharray="2 1.5"
            />
            <path
              d="M 8 46 Q 48 44, 94 37"
              fill="none"
              stroke="#DCE0E5"
              strokeWidth="0.95"
              strokeDasharray="2 1.5"
            />
            <path
              d="M 48 24 L 66 41 L 72 62 L 83 84"
              fill="none"
              stroke="#E2E6EB"
              strokeWidth="0.7"
            />

            {/* Dispatch lines from Los Angeles workshop base */}
            {SERVICE_AREAS.filter((a) => a.slug !== 'los-angeles').map((area) => {
              const isSelected = area.slug === selected.slug;
              return (
                <line
                  key={`line-${area.slug}`}
                  x1={42}
                  y1={66}
                  x2={area.x}
                  y2={area.y}
                  stroke={isSelected ? '#2F52A3' : '#DCE0E5'}
                  strokeWidth={isSelected ? '0.75' : '0.4'}
                  strokeOpacity={isSelected ? '0.95' : '0.75'}
                />
              );
            })}

            {/* Area Markers */}
            {SERVICE_AREAS.map((area) => {
              const isHub = area.slug === 'los-angeles';
              const isSelected = area.slug === selected.slug;
              const alignRight = area.x > 65;

              return (
                <g
                  key={area.slug}
                  className="cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`${area.name} — ${area.region}`}
                  onClick={() => setSelectedSlug(area.slug)}
                  onMouseEnter={() => setSelectedSlug(area.slug)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedSlug(area.slug);
                    }
                  }}
                >
                  {(isSelected || isHub) && (
                    <circle
                      cx={area.x}
                      cy={area.y}
                      r={isSelected ? 4.3 : 3.2}
                      fill="#2F52A3"
                      fillOpacity={isSelected ? 0.16 : 0.1}
                    />
                  )}
                  <circle
                    cx={area.x}
                    cy={area.y}
                    r={isHub ? 2.15 : isSelected ? 1.95 : 1.35}
                    fill={isSelected || isHub ? '#2F52A3' : '#111315'}
                    stroke="#FFFFFF"
                    strokeWidth="0.65"
                  />
                  <text
                    x={alignRight ? area.x - 2.6 : area.x + 2.6}
                    y={area.y + 0.9}
                    textAnchor={alignRight ? 'end' : 'start'}
                    fontSize={isSelected || isHub ? '2.85' : '2.35'}
                    fontFamily="DM Sans, sans-serif"
                    fontWeight={isSelected || isHub ? '700' : '500'}
                    fill={isSelected ? '#111315' : isHub ? '#2F52A3' : '#646B73'}
                  >
                    {area.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="text-[11px] text-[#7D858E] mt-2">
          Select any city to see mobile dispatch and workshop options.
        </p>
      </div>

      {/* Selected Area Detail */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-6">
        <div className="bg-white border border-[#E5E8EC] rounded-2xl p-6 md:p-7 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#2F52A3]">{selected.region}</p>
              <h3 className="text-2xl font-bold text-[#111315] mt-1 tracking-tight">
                {selected.name}
              </h3>
            </div>
            <span className="w-9 h-9 rounded-full bg-[#F4F5F6] inline-flex items-center justify-center text-[#2F52A3] shrink-0">
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>

          <p className="text-sm text-[#525860] leading-relaxed">
            {selected.description}
          </p>

          <p className="text-xs text-[#646B73] border-t border-[#ECEEF1] pt-3">
            {selected.distanceNote}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-4">
            <Link
              to={`/request-service/?area=${encodeURIComponent(selected.name)}`}
              className="inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 text-sm font-medium bg-[#111315] hover:bg-[#23272C] text-white rounded-full transition-colors whitespace-nowrap"
            >
              <span>Request in {selected.name}</span>
              <span className="w-6 h-6 rounded-full bg-white text-[#111315] inline-flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
            {!compact && (
              <Link
                to={`/service-areas/${selected.slug}/`}
                className="text-sm font-medium text-[#111315] hover:text-[#2F52A3] underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                Area page
              </Link>
            )}
          </div>
        </div>

        {/* City Selector */}
        <div>
          <p className="text-xs font-medium text-[#646B73] mb-3">All listed service areas</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5">
            {SERVICE_AREAS.map((area) => {
              const active = area.slug === selected.slug;
              return (
                <button
                  key={area.slug}
                  type="button"
                  onClick={() => setSelectedSlug(area.slug)}
                  className={`text-left text-sm py-1.5 border-b transition-colors truncate ${
                    active
                      ? 'text-[#2F52A3] border-[#2F52A3] font-semibold'
                      : 'text-[#525860] border-[#E0E4E8] hover:text-[#111315] hover:border-[#9CA3AB]'
                  }`}
                >
                  {area.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
