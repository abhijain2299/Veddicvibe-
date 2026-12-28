import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../lib/webinar';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="questions"
      aria-labelledby="faq-heading"
      className="py-20 sm:py-24 border-t border-[#E2DED6]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="text-[13px] text-[#A35212] font-medium mb-3">
            Common Questions
          </p>
          <h2
            id="faq-heading"
            className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#171614] mb-4"
          >
            Everything clear before Saturday afternoon.
          </h2>
          <p className="text-[15px] leading-[1.65] text-[#56524B] max-w-[34ch]">
            Have another question for Acharya Nair? Include it directly inside your registration form to hear it answered live at 6:10 PM.
          </p>
        </div>

        <div className="lg:col-span-8 border-t border-[#E2DED6]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-[#E2DED6]">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A35212] rounded-sm"
                >
                  <span className="font-display text-[1.35rem] sm:text-[1.45rem] font-medium leading-[1.2] text-[#171614]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#757067] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#A35212]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-6 pr-8 text-[15px] leading-[1.7] text-[#56524B] max-w-[65ch]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
