import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { Link, usePageMeta } from '../lib/router';
import { useFirebase } from '../contexts/FirebaseContext';

export function ContactPage() {
  const { ownerSettings } = useFirebase();

  usePageMeta(
    'Contact Us – JR Mobile Mechanic Repair',
    `Call ${BUSINESS.phoneDisplay}, email ${BUSINESS.email}, or submit an online booking request for mobile or workshop service in Los Angeles.`
  );

  const hoursText =
    ownerSettings.hoursPublished && ownerSettings.hoursSummary
      ? ownerSettings.hoursSummary
      : BUSINESS.hoursFallback;

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-10 py-14 md:py-20 space-y-14">
      <div className="max-w-3xl space-y-5">
        <h1 className="font-display font-bold text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] tracking-tight">
          <span className="text-[#111315] block">Get in touch</span>
          <span className="text-[#8A9199] block">By phone or online</span>
        </h1>
        <p className="text-base text-[#525860] leading-relaxed">
          For urgent breakdowns or quick availability checks, calling is fastest. For planned repairs or diagnostics, send your vehicle details online so we can review and follow up.
        </p>

        <div className="flex items-center gap-2.5 pt-1">
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call ${BUSINESS.phoneDisplay}`}
            title="Call"
            className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-white border border-[#DFE3E7] text-[#111315] hover:bg-[#111315] hover:text-white hover:border-[#111315] transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={BUSINESS.smsHref}
            aria-label={`Text ${BUSINESS.phoneDisplay}`}
            title="Text"
            className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-white border border-[#DFE3E7] text-[#111315] hover:bg-[#111315] hover:text-white hover:border-[#111315] transition-colors"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={BUSINESS.emailHref}
            aria-label={`Email ${BUSINESS.email}`}
            title="Email"
            className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-white border border-[#DFE3E7] text-[#111315] hover:bg-[#111315] hover:text-white hover:border-[#111315] transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={BUSINESS.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open workshop address in Google Maps"
            title="Directions"
            className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-white border border-[#DFE3E7] text-[#111315] hover:bg-[#111315] hover:text-white hover:border-[#111315] transition-colors"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E5E8EC] rounded-2xl p-6 space-y-3">
          <Phone className="w-5 h-5 text-[#2F52A3]" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#111315]">Phone</h2>
          <a
            href={BUSINESS.phoneHref}
            className="block text-xl font-bold text-[#111315] hover:text-[#2F52A3] transition-colors tabular-nums"
          >
            {BUSINESS.phoneDisplay}
          </a>
          <p className="text-xs text-[#646B73]">
            Direct line for mobile and workshop inquiries.
          </p>
        </div>

        <div className="bg-white border border-[#E5E8EC] rounded-2xl p-6 space-y-3">
          <Mail className="w-5 h-5 text-[#2F52A3]" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#111315]">Email</h2>
          <a
            href={BUSINESS.emailHref}
            className="block text-base font-semibold text-[#111315] hover:text-[#2F52A3] transition-colors break-all"
          >
            {BUSINESS.email}
          </a>
          <p className="text-xs text-[#646B73]">
            For written questions and follow-up details.
          </p>
        </div>

        <div className="bg-white border border-[#E5E8EC] rounded-2xl p-6 space-y-3">
          <MapPin className="w-5 h-5 text-[#2F52A3]" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#111315]">Workshop Address</h2>
          <a
            href={BUSINESS.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm font-medium text-[#111315] hover:text-[#2F52A3] transition-colors leading-relaxed"
          >
            {BUSINESS.address}
          </a>
          <p className="text-xs text-[#646B73]">
            Please call ahead before arriving at the workshop bay.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#E5E8EC] rounded-2xl p-8 md:p-10">
        <div className="lg:col-span-7 space-y-2.5">
          <h2 className="text-2xl font-bold text-[#111315]">{hoursText}</h2>
          <p className="text-sm text-[#525860] leading-relaxed max-w-xl">
            {ownerSettings.hoursPublished
              ? 'Availability is confirmed individually for mobile dispatch and workshop bays.'
              : 'Specific operating hours will be published once confirmed by the business owner. Call directly or send a request with your preferred date and window.'}
          </p>
        </div>
        <div className="lg:col-span-5 flex lg:justify-end">
          <Link
            to="/request-service/"
            className="min-h-[48px] pl-5 pr-1.5 inline-flex items-center gap-3 bg-[#111315] hover:bg-[#23272C] text-white font-semibold text-sm rounded-full transition-colors whitespace-nowrap"
          >
            <span>Open booking request</span>
            <span className="w-8 h-8 rounded-full bg-white text-[#111315] inline-flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
