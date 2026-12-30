import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { FaqItem } from '../data/business';

export function FaqAccordion({
  items,
  twoColumn = false,
}: {
  items: FaqItem[];
  twoColumn?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (twoColumn) {
    const mid = Math.ceil(items.length / 2);
    const leftItems = items.slice(0, mid);
    const rightItems = items.slice(mid);

    const renderCard = (item: FaqItem, idx: number) => {
      const isOpen = openIndex === idx;
      return (
        <div
          key={item.question}
          className="bg-white border border-[#E5E8EC] rounded-2xl transition-shadow hover:shadow-sm"
        >
          <button
            type="button"
            onClick={() => setOpenIndex(isOpen ? null : idx)}
            aria-expanded={isOpen}
            className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
          >
            <span className="text-[15px] font-semibold text-[#111315] leading-snug">
              {item.question}
            </span>
            <span className="w-7 h-7 rounded-full border border-[#E5E8EC] inline-flex items-center justify-center shrink-0 text-[#525860]">
              {isOpen ? (
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </span>
          </button>
          {isOpen && (
            <div className="px-6 pb-6 text-sm text-[#525860] leading-relaxed">
              {item.answer}
            </div>
          )}
        </div>
      );
    };

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        <div className="space-y-4">
          {leftItems.map((item, i) => renderCard(item, i))}
        </div>
        <div className="space-y-4">
          {rightItems.map((item, i) => renderCard(item, i + mid))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="bg-white border border-[#E5E8EC] rounded-2xl transition-shadow hover:shadow-sm"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-6 py-5 flex items-center justify-between gap-6 text-left"
            >
              <span className="text-base font-semibold text-[#111315]">
                {item.question}
              </span>
              <span className="w-7 h-7 rounded-full border border-[#E5E8EC] inline-flex items-center justify-center shrink-0 text-[#525860]">
                {isOpen ? (
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-6 pr-12 text-sm md:text-[15px] text-[#525860] leading-relaxed max-w-3xl">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
