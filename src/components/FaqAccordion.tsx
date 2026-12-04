import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export interface FaqItem {
  id: number;
  question: string;
  answerHtml: string;
}

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openId, setOpenId] = useState<number | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-2.5 faq-content-body">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="bg-[linear-gradient(180deg,_rgba(255,255,255,0.2)_10%,_rgba(153,153,153,0.2)_100%)] backdrop-blur-[40px] border-2 border-[#EC1F3E] rounded-xl px-4 py-3"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full flex justify-between items-center gap-3 text-left cursor-pointer"
            >
              <h3 className="text-white text-sm sm:text-base font-semibold leading-snug">
                {item.question}
              </h3>
              <span className="text-white w-6 h-6 rounded-full flex items-center justify-center border border-white shrink-0">
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            </button>
            {isOpen && (
              <div
                className="mt-2.5 pt-2.5 border-t border-white/15 text-xs sm:text-sm text-white/90 leading-relaxed vexa-rich-text"
                dangerouslySetInnerHTML={{ __html: item.answerHtml }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
