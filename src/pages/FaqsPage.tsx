import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FAQS, type FaqItem } from '../data/business';
import { Link, usePageMeta } from '../lib/router';
import { FaqAccordion } from '../components/FaqAccordion';

const CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Service Model',
  'Booking',
  'Pricing',
  'Areas & Hours',
];

export function FaqsPage() {
  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');

  usePageMeta(
    'FAQs – JR Mobile Mechanic Repair',
    'Answers about mobile and workshop auto repair, pending-confirmation online booking requests, pricing estimates, and Los Angeles coverage.'
  );

  const visible =
    category === 'All' ? FAQS : FAQS.filter((item) => item.category === category);

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-10 py-14 md:py-20 space-y-10">
      <div className="space-y-4">
        <h1 className="font-display font-bold text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.06] tracking-tight">
          <span className="text-[#111315] block">Got any questions?</span>
          <span className="text-[#8A9199] block">We have got answers</span>
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
              category === cat
                ? 'bg-[#111315] text-white'
                : 'bg-white text-[#525860] border border-[#DFE3E7] hover:text-[#111315]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <FaqAccordion items={visible} twoColumn={visible.length > 3} />

      <div className="pt-4">
        <Link
          to="/request-service/"
          className="inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 bg-[#111315] hover:bg-[#23272C] text-white font-semibold text-sm rounded-full transition-colors"
        >
          <span>Submit a booking request</span>
          <span className="w-8 h-8 rounded-full bg-white text-[#111315] inline-flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </div>
  );
}
