import { BUSINESS } from '../data/business';
import { usePageMeta } from '../lib/router';

export function PrivacyPolicyPage() {
  usePageMeta(
    'Privacy Policy – JR Mobile Mechanic Repair',
    'How JR Mobile Mechanic Repair collects and protects customer details submitted through online service booking requests.'
  );

  return (
    <div className="max-w-3xl mx-auto px-5 md:px-10 py-14 md:py-20 space-y-10">
      <div className="space-y-4">
        <h1 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] leading-[1.08] tracking-tight text-[#111315]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#525860]">
          How booking information submitted to {BUSINESS.name} is handled.
        </p>
      </div>

      <div className="bg-white border border-[#E5E8EC] rounded-2xl p-7 md:p-9 space-y-8 text-sm md:text-[15px] text-[#525860] leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#111315]">Information we collect</h2>
          <p>
            When you submit a service booking request, we collect your name, phone number, optional email address, vehicle year/make/model, selected service area, location details, symptom description, and preferred date/time window.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#111315]">How it is used</h2>
          <p>
            Details are used solely to review your vehicle issue, confirm whether mobile or workshop service is suitable, provide an indicative estimate range, and follow up to accept or reschedule your requested appointment.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#111315]">Access protection</h2>
          <p>
            Booking request records are never publicly listed or readable by other visitors. Only the authorized business owner account can access, review, update, or remove submitted requests.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#111315]">Contact for deletion or questions</h2>
          <p>
            To request removal or correction of a booking request, contact {BUSINESS.name} at{' '}
            <a href={BUSINESS.phoneHref} className="text-[#111315] font-semibold underline underline-offset-4">
              {BUSINESS.phoneDisplay}
            </a>{' '}
            or{' '}
            <a href={BUSINESS.emailHref} className="text-[#111315] font-semibold underline underline-offset-4">
              {BUSINESS.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
