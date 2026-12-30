import { ArrowUpRight, Phone } from 'lucide-react';
import { BUSINESS, MEDIA } from '../data/business';
import { Link, usePageMeta } from '../lib/router';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  usePageMeta(
    'About Us – JR Mobile Mechanic Repair',
    'Learn how JR Mobile Mechanic Repair serves Los Angeles drivers through both mobile mechanic visits and a physical repair workshop.'
  );

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-10 py-14 md:py-20 space-y-16">
      <div className="max-w-3xl space-y-5">
        <h1 className="font-display font-bold text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] tracking-tight">
          <span className="text-[#111315] block">Practical mobile service</span>
          <span className="text-[#8A9199] block">backed by a Los Angeles workshop.</span>
        </h1>
        <p className="text-base md:text-lg text-[#525860] leading-relaxed">
          {BUSINESS.name} serves Los Angeles drivers with two complementary options: bringing diagnostic and repair work directly to your driveway or workplace, and handling deeper, lift-dependent repairs inside our physical service bay.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#E5E8EC] bg-white">
          <SafeImage
            src={MEDIA.mobileUnit}
            alt="Mobile mechanic service van on a Los Angeles driveway"
            width={1080}
            height={603}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#E5E8EC] bg-white">
          <SafeImage
            src={MEDIA.workshopBay}
            alt="Independent automotive workshop bay with hydraulic lift"
            width={800}
            height={597}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#DFE3E7]">
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-[#111315]">Honest credentials</h2>
          <p className="text-sm text-[#525860] leading-relaxed">
            Unverified claims—such as ASE certification, blanket warranty guarantees, or invented satisfaction stats—are left off this site.
          </p>
        </div>
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-[#111315]">Straight pricing</h2>
          <p className="text-sm text-[#525860] leading-relaxed">
            Indicative price ranges are provided after reviewing your vehicle year, make, model, and symptoms rather than guessing fixed numbers upfront.
          </p>
        </div>
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-[#111315]">Clear appointment status</h2>
          <p className="text-sm text-[#525860] leading-relaxed">
            Online requests stay pending confirmation until the business accepts your preferred date and time window.
          </p>
        </div>
      </div>

      <div className="bg-white border border-[#E5E8EC] rounded-2xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-2xl font-bold text-[#111315]">Ready to talk through a repair?</h2>
          <p className="text-sm text-[#525860]">
            Call directly for current availability or send your vehicle details online for review.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={BUSINESS.phoneHref}
            className="min-h-[46px] px-5 inline-flex items-center gap-2 bg-[#F4F5F6] border border-[#DFE3E7] text-[#111315] font-semibold text-sm rounded-full hover:border-[#111315] transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#2F52A3]" aria-hidden="true" />
            <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
          </a>
          <Link
            to="/request-service/"
            className="min-h-[46px] pl-5 pr-1.5 inline-flex items-center gap-2.5 bg-[#111315] hover:bg-[#23272C] text-white font-semibold text-sm rounded-full transition-colors whitespace-nowrap"
          >
            <span>Request Service</span>
            <span className="w-7 h-7 rounded-full bg-white text-[#111315] inline-flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
