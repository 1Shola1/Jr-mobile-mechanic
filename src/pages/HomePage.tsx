import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarClock,
  ClipboardCheck,
  MapPin,
  Phone,
  Search,
  Wrench,
} from 'lucide-react';
import {
  BUSINESS,
  FAQS,
  MEDIA,
  PROCESS_STEPS,
  SERVICES,
  SYMPTOMS,
} from '../data/business';
import { Link, usePageMeta, useRouter } from '../lib/router';
import { SafeImage } from '../components/SafeImage';
import { ServiceAreaMap } from '../components/ServiceAreaMap';
import { FaqAccordion } from '../components/FaqAccordion';
import { useFirebase } from '../contexts/FirebaseContext';

const STEP_ICONS = [Phone, MapPin, Search, ClipboardCheck, Wrench];

const WHY_CARDS = [
  {
    index: '01',
    label: 'Mobile Unit',
    title: 'Repairs at your driveway or work',
    image: MEDIA.mobileUnit,
    alt: 'Mobile mechanic service van beside a silver SUV in a Los Angeles driveway',
    to: '/request-service/?mode=mobile',
  },
  {
    index: '02',
    label: 'Workshop',
    title: 'Physical bay for lift-based work',
    image: MEDIA.workshopBay,
    alt: 'Independent automotive repair workshop bay with hydraulic lift',
    to: '/request-service/?mode=workshop',
  },
  {
    index: '03',
    label: 'Diagnostics',
    title: 'Clear findings before parts quotes',
    image: MEDIA.diagnostics,
    alt: 'Mechanic using a diagnostic scanner tablet under a vehicle hood',
    to: '/services/engine-diagnostics/',
  },
];

function MinimalBrandMark() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="text-[#111315]"
    >
      <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M16 3V7M16 25V29M3 16H7M25 16H29M6.8 6.8L9.6 9.6M22.4 22.4L25.2 25.2M25.2 6.8L22.4 9.6M9.6 22.4L6.8 25.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HomePage() {
  const prefersReduced = useReducedMotion();
  const { ownerSettings } = useFirebase();
  const { navigate } = useRouter();
  const [activeStep, setActiveStep] = useState(0);

  // Quick pre-fill form state (routes cleanly into the full Firestore booking request page)
  const [quickVehicle, setQuickVehicle] = useState('');
  const [quickArea, setQuickArea] = useState('');
  const [quickService, setQuickService] = useState(SERVICES[0].title);

  usePageMeta(
    'JR Mobile Mechanic Repair – Los Angeles Mobile & Workshop',
    'Mobile mechanic and workshop auto repair in Los Angeles and 12 surrounding areas. Diagnostics, brakes, batteries, oil changes, and engine repair. Call (424) 309-4289 or request service online.'
  );

  const revealProps = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      };

  const hoursLabel =
    ownerSettings.hoursPublished && ownerSettings.hoursSummary
      ? ownerSettings.hoursSummary
      : BUSINESS.hoursFallback;

  const featuredServices = SERVICES.slice(0, 3);
  const additionalServices = SERVICES.slice(3);

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (quickService) params.set('service', quickService);
    if (quickArea.trim()) params.set('area', quickArea.trim());
    if (quickVehicle.trim()) params.set('vehicle', quickVehicle.trim());
    navigate(`/request-service/?${params.toString()}`);
  };

  return (
    <div className="bg-[#F4F5F6] text-[#111315]">
      {/* 1. Full-Bleed Sleek Photographic Hero (reference-inspired layout) */}
      <section className="relative min-h-[calc(100svh-64px)] max-h-[900px] flex flex-col justify-between overflow-hidden bg-[#171A1E]">
        <div className="absolute inset-0">
          <SafeImage
            src={MEDIA.heroMechanic}
            alt="Mechanic inspecting a vehicle engine bay in a Los Angeles driveway"
            priority
            width={1280}
            height={714}
            className="w-full h-full object-cover object-[68%_35%]"
            fallbackLabel="JR Mobile Mechanic Repair"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/78" />
        </div>

        {/* Hero Headline Top-Left */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 md:px-10 pt-14 md:pt-20">
          <h1 className="font-display font-bold tracking-[-0.03em] leading-[1.04] text-[clamp(2.4rem,5vw,4.5rem)] text-white max-w-2xl">
            Car trouble?
            <br />
            We come to you.
          </h1>
        </div>

        {/* Hero Bottom Split: 3 crisp points left + primary call/request action right */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 md:px-10 pb-10 md:pb-14 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-start gap-3.5 text-white/95">
              <span className="w-9 h-9 rounded-full border border-white/30 bg-black/20 backdrop-blur-sm inline-flex items-center justify-center shrink-0 mt-0.5">
                <Wrench className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold">Mobile auto repair</p>
                <p className="text-xs text-white/75 leading-relaxed">
                  On-site diagnostics, batteries, oil changes, and brakes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-white/95">
              <span className="w-9 h-9 rounded-full border border-white/30 bg-black/20 backdrop-blur-sm inline-flex items-center justify-center shrink-0 mt-0.5">
                <Building2 className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold">Los Angeles workshop</p>
                <p className="text-xs text-white/75 leading-relaxed">
                  Physical service bay for lift-based and complex repairs.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-white/95">
              <span className="w-9 h-9 rounded-full border border-white/30 bg-black/20 backdrop-blur-sm inline-flex items-center justify-center shrink-0 mt-0.5">
                <CalendarClock className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold">Pending confirmation</p>
                <p className="text-xs text-white/75 leading-relaxed">
                  Online requests are held until accepted. {hoursLabel}.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:text-right space-y-5">
            <p className="text-xl sm:text-2xl md:text-[28px] font-semibold text-white leading-[1.2] tracking-tight lg:ml-auto max-w-xl">
              Reliable repair at your location or our workshop—built around your schedule.
            </p>
            <div className="flex flex-wrap items-center lg:justify-end gap-3.5">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 bg-white hover:bg-[#F1F2F4] text-[#111315] font-semibold text-sm rounded-full transition-colors whitespace-nowrap"
              >
                <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
                <span className="w-8 h-8 rounded-full bg-[#111315] text-white inline-flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>
              <Link
                to="/request-service/"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/14 hover:bg-white/22 backdrop-blur-sm border border-white/30 text-white font-medium text-sm rounded-full transition-colors whitespace-nowrap"
              >
                Request Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Centered Editorial Statement Band */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-5 md:px-10 text-center space-y-8">
          <div className="flex justify-start md:justify-center">
            <MinimalBrandMark />
          </div>
          <motion.p
            {...revealProps}
            className="font-display font-semibold text-[clamp(1.4rem,2.8vw,2.35rem)] leading-[1.28] tracking-tight text-[#7E858E] max-w-3xl mx-auto"
          >
            Mobile mechanic and physical workshop.
            <br />
            Serving <span className="text-[#111315]">Los Angeles and 12 surrounding cities</span>.
            <br />
            Clear estimates shared before work begins.
          </motion.p>
        </div>
      </section>

      {/* 3. Why Choose Us — Clean 3-card editorial grid */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-8">
          <motion.h2
            {...revealProps}
            className="font-display font-bold text-[clamp(2rem,3.5vw,2.85rem)] tracking-tight text-[#111315]"
          >
            Why Choose Us
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_CARDS.map((card) => (
              <motion.div key={card.index} {...revealProps}>
                <Link to={card.to} className="group block space-y-3.5">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#E5E8EC]">
                    <SafeImage
                      src={card.image}
                      alt={card.alt}
                      width={800}
                      height={597}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="w-8 h-8 rounded-full bg-[#111315] text-white text-xs font-semibold tabular-nums inline-flex items-center justify-center absolute top-4 left-4">
                      {card.index}
                    </span>
                  </div>
                  <div className="space-y-1 px-0.5">
                    <p className="text-xs text-[#646B73]">{card.label}</p>
                    <h3 className="text-lg font-bold text-[#111315] group-hover:text-[#2F52A3] transition-colors">
                      {card.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How it works (Step-by-step) — Sleek white card carousel */}
      <section className="py-16 md:py-24 border-t border-[#E4E7EB]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 className="font-display font-bold text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.08] tracking-tight">
              <span className="text-[#111315] block">How it works</span>
              <span className="text-[#8A9199] block">(Step-by-step)</span>
            </h2>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                aria-label="Previous step"
                onClick={() =>
                  setActiveStep((prev) => (prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1))
                }
                className="w-11 h-11 rounded-full bg-white border border-[#DFE3E7] text-[#111315] hover:border-[#111315] inline-flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next step"
                onClick={() =>
                  setActiveStep((prev) => (prev === PROCESS_STEPS.length - 1 ? 0 : prev + 1))
                }
                className="w-11 h-11 rounded-full bg-[#111315] hover:bg-[#23272C] text-white inline-flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx] || Wrench;
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left rounded-2xl p-6 min-h-[210px] flex flex-col justify-between transition-all border ${
                    isActive
                      ? 'bg-white border-[#111315] shadow-sm'
                      : 'bg-white/80 border-[#E5E8EC] hover:bg-white hover:border-[#CFD4DA]'
                  }`}
                >
                  <div className="space-y-2.5">
                    <h3 className="text-base font-bold text-[#111315] leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-xs md:text-[13px] text-[#525860] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div className="pt-6 flex items-center justify-between">
                    <span
                      className={`w-9 h-9 rounded-full inline-flex items-center justify-center ${
                        isActive ? 'bg-[#111315] text-white' : 'bg-[#F1F3F5] text-[#525860]'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-[#8A9199]">
                      {step.number}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Step selector strip */}
          <div className="flex items-center justify-center gap-2">
            {PROCESS_STEPS.map((step, idx) => (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tabular-nums transition-colors ${
                  idx === activeStep
                    ? 'bg-[#111315] text-white'
                    : 'bg-white border border-[#DFE3E7] text-[#525860] hover:text-[#111315]'
                }`}
              >
                {step.number}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Services Showcase & Directory */}
      <section className="py-16 md:py-24 border-t border-[#E4E7EB]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 className="font-display font-bold text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.08] tracking-tight">
              <span className="text-[#111315] block">Repair Services</span>
              <span className="text-[#8A9199] block">Mobile & Workshop</span>
            </h2>
            <Link
              to="/services/"
              className="inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 bg-white border border-[#DFE3E7] hover:border-[#111315] rounded-full text-sm font-medium text-[#111315] transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <span>All 10 services</span>
              <span className="w-7 h-7 rounded-full bg-[#111315] text-white inline-flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>

          {/* 3 Featured Dark-Overlay Photo Cards (mirrors reference "Trusted by" cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredServices.map((service, i) => (
              <motion.article key={service.slug} {...revealProps}>
                <Link
                  to={`/services/${service.slug}/`}
                  className="group relative block aspect-[4/4.2] rounded-2xl overflow-hidden bg-[#1D2024]"
                >
                  <SafeImage
                    src={service.image || MEDIA.diagnostics}
                    alt={service.title}
                    width={800}
                    height={597}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/25 to-black/45" />

                  <div className="absolute top-5 left-5 right-5 flex items-start justify-between text-white">
                    <span className="font-display font-bold text-3xl tabular-nums leading-none">
                      0{i + 1}
                    </span>
                    <span className="text-xs font-medium text-white/85">
                      {service.availabilityLabel}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 space-y-1.5 text-white">
                    <h3 className="text-xl font-bold tracking-tight">{service.title}</h3>
                    <p className="text-xs md:text-[13px] text-white/80 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {/* Remaining services in sleek hairline list */}
          <div className="bg-white border border-[#E5E8EC] rounded-2xl divide-y divide-[#ECEEF1] overflow-hidden">
            {additionalServices.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}/`}
                className="px-6 py-4.5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-center group hover:bg-[#F7F8FA] transition-colors"
              >
                <div className="md:col-span-4 font-semibold text-[#111315] group-hover:text-[#2F52A3] transition-colors">
                  {service.title}
                </div>
                <div className="md:col-span-5 text-sm text-[#525860]">
                  {service.summary}
                </div>
                <div className="md:col-span-3 flex items-center md:justify-end gap-2 text-xs text-[#646B73]">
                  <span>{service.availabilityLabel}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:text-[#2F52A3]" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          {/* Symptom Quick Lookup */}
          <div className="pt-4 space-y-5">
            <h3 className="text-xl font-bold text-[#111315]">
              Common symptoms <span className="text-[#8A9199] font-medium">and what we check</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
              {SYMPTOMS.map((item) => {
                const svc = SERVICES.find((s) => s.slug === item.serviceSlug);
                return (
                  <Link
                    key={item.symptom}
                    to={`/request-service/?service=${encodeURIComponent(svc?.title || 'Engine Diagnostics')}`}
                    className="pt-4 border-t border-[#DFE3E7] group flex flex-col justify-between gap-2"
                  >
                    <p className="font-semibold text-[#111315] group-hover:text-[#2F52A3] transition-colors">
                      {item.symptom}
                    </p>
                    <p className="text-xs text-[#525860] leading-relaxed">{item.likelyCheck}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Full-Bleed Photographic Booking Strip (mirrors reference "Submit a Delivery Request") */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-[#171A1E]">
        <div className="absolute inset-0">
          <SafeImage
            src={MEDIA.mobileUnit}
            alt="Mobile mechanic unit ready for Los Angeles service dispatch"
            width={1080}
            height={603}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/62" />
        </div>

        <div className="relative z-10 max-w-xl mx-auto px-5 text-center space-y-7">
          <div className="space-y-2">
            <h2 className="font-display font-bold text-[clamp(2rem,4vw,3.1rem)] leading-[1.08] tracking-tight text-white">
              Submit a Service Request
            </h2>
            <p className="text-sm text-white/80">
              All online requests start pending confirmation until accepted.
            </p>
          </div>

          <form onSubmit={handleQuickSubmit} className="space-y-3 text-left">
            <input
              type="text"
              value={quickVehicle}
              onChange={(e) => setQuickVehicle(e.target.value)}
              placeholder="Vehicle year, make & model"
              aria-label="Vehicle year, make and model"
              className="w-full h-12 px-5 rounded-full bg-white/12 backdrop-blur-md border border-white/35 text-sm text-white placeholder:text-white/75 focus:outline-none focus:border-white"
            />
            <select
              value={quickService}
              onChange={(e) => setQuickService(e.target.value)}
              aria-label="Service needed"
              className="w-full h-12 px-5 rounded-full bg-white/12 backdrop-blur-md border border-white/35 text-sm text-white focus:outline-none focus:border-white"
            >
              {SERVICES.map((svc) => (
                <option key={svc.slug} value={svc.title} className="text-[#111315] bg-white">
                  {svc.title}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={quickArea}
              onChange={(e) => setQuickArea(e.target.value)}
              placeholder="City or ZIP code (e.g. Glendale, 90044)"
              aria-label="City or ZIP code"
              className="w-full h-12 px-5 rounded-full bg-white/12 backdrop-blur-md border border-white/35 text-sm text-white placeholder:text-white/75 focus:outline-none focus:border-white"
            />
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 bg-white hover:bg-[#F2F3F5] text-[#111315] font-semibold text-sm rounded-full transition-colors"
              >
                <span>Continue Request</span>
                <span className="w-8 h-8 rounded-full bg-[#111315] text-white inline-flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white hover:text-white/80 underline underline-offset-4"
              >
                Or call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </form>
        </div>
      </section>

      {/* 7. Service Areas */}
      <section className="py-16 md:py-24 border-b border-[#E4E7EB]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display font-bold text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.08] tracking-tight">
              <span className="text-[#111315] block">Service areas</span>
              <span className="text-[#8A9199] block">Los Angeles & 12 cities</span>
            </h2>
            <Link
              to="/service-areas/"
              className="text-sm font-medium text-[#111315] hover:text-[#2F52A3] underline underline-offset-4 whitespace-nowrap self-start sm:self-auto"
            >
              Browse all area pages
            </Link>
          </div>
          <ServiceAreaMap />
        </div>
      </section>

      {/* 8. Two-Column FAQs (mirrors reference "Got any questions? / We've got answers") */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-10">
          <h2 className="font-display font-bold text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.08] tracking-tight">
            <span className="text-[#111315] block">Got any questions?</span>
            <span className="text-[#8A9199] block">We have got answers</span>
          </h2>
          <FaqAccordion items={FAQS} twoColumn />
        </div>
      </section>

      {/* 9. Closing Centered Statement (above footer, mirrors reference) */}
      <section className="py-16 md:py-24 border-t border-[#E4E7EB]">
        <div className="max-w-4xl mx-auto px-5 md:px-10 text-center space-y-7">
          <div className="flex justify-start md:justify-center">
            <MinimalBrandMark />
          </div>
          <p className="font-display font-semibold text-[clamp(1.35rem,2.7vw,2.2rem)] leading-[1.3] tracking-tight text-[#7E858E] max-w-2xl mx-auto">
            Need help with your vehicle?
            <br />
            Call <a href={BUSINESS.phoneHref} className="text-[#111315] hover:text-[#2F52A3] transition-colors tabular-nums">{BUSINESS.phoneDisplay}</a> for availability or submit an online request—simple, clear, and pending confirmation until accepted.
          </p>
        </div>
      </section>
    </div>
  );
}
