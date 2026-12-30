import { useId, useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import type { FaqItem } from '../site.config';

export function FaqAccordion({
  items,
  dark = false,
}: {
  items: readonly FaqItem[];
  dark?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-current/10 border-y border-current/10">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const btnId = `${baseId}-btn-${idx}`;

        return (
          <div
            key={item.question}
            className={`py-5 transition-colors ${
              dark ? 'border-white/10' : 'border-black/10'
            }`}
          >
            <button
              id={btnId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
            >
              <span
                className={`font-heading font-bold text-base sm:text-lg uppercase tracking-tight transition-colors ${
                  dark
                    ? 'text-white group-hover:text-[#FF4D1F]'
                    : 'text-[#0D1014] group-hover:text-[#FF4D1F]'
                }`}
              >
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
                  isOpen
                    ? 'bg-[#FF4D1F] border-[#FF4D1F] text-white'
                    : dark
                      ? 'border-white/20 text-white group-hover:border-[#FF4D1F]'
                      : 'border-black/15 text-[#0D1014] group-hover:border-[#FF4D1F]'
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
              style={{
                gridTemplateRows: isOpen ? '1fr' : '0fr',
                opacity: isOpen ? 1 : 0,
              }}
            >
              <div className="overflow-hidden">
                <p
                  className={`pt-3.5 pr-10 text-sm sm:text-base leading-relaxed ${
                    dark ? 'text-[#8A94A6]' : 'text-[#5E6778]'
                  }`}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
