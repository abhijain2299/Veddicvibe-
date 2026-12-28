import { useEffect, useMemo } from 'react';
import { ResilientImage } from './components/ResilientImage';
import {
  formatSessionDate,
  formatShortSessionDate,
  getNextSaturdayAtFivePM,
  getTimezoneLabel,
  IMAGES,
} from './lib/webinar';

const EMBED_FORM_ID = 'JIlJx3SHGkYZ7dbXF6ZO';
const EMBED_FORM_URL = `https://links.gonnagrow.in/widget/form/${EMBED_FORM_ID}`;
const EMBED_SCRIPT_URL = 'https://links.gonnagrow.in/js/form_embed.js';

export default function App() {
  const sessionDate = useMemo(() => getNextSaturdayAtFivePM(new Date()), []);
  const timezoneLabel = useMemo(() => getTimezoneLabel(), []);
  const shortDate = useMemo(() => formatShortSessionDate(sessionDate), [sessionDate]);
  const fullDate = useMemo(() => formatSessionDate(sessionDate), [sessionDate]);

  useEffect(() => {
    const existing = document.querySelector(`script[src="${EMBED_SCRIPT_URL}"]`);
    if (existing) return;

    const script = document.createElement('script');
    script.src = EMBED_SCRIPT_URL;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#171614] flex flex-col">
      {/* Minimal top header */}
      <header className="border-b border-[#E2DED6]">
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 py-2.5 flex items-center justify-between gap-6">
          <a
            href="#top"
            aria-label="VeddicVibe — Home"
            className="block w-[124px] sm:w-[144px] aspect-[16/10] overflow-hidden shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A35212] rounded-sm"
          >
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-12-28_at_12.52.59_7a5d0dfd.jpeg"
              alt="VeddicVibe — Learn. Predict. Build Your Legacy."
              className="w-full h-full object-cover object-[50%_55%] mix-blend-multiply"
            />
          </a>
          <p className="text-[13px] text-[#56524B] tabular-nums whitespace-nowrap shrink-0">
            {shortDate} · 5:00 PM
          </p>
        </div>
      </header>

      {/* Single focused content section */}
      <main id="top" className="flex-1 flex items-center py-12 sm:py-16">
        <div className="max-w-[980px] w-full mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          {/* Left: Essential webinar knowledge */}
          <div className="md:col-span-6 space-y-6">
            <div>
              <p className="text-[13px] font-medium text-[#A35212] mb-3">
                Free Live Webinar · {shortDate}, 5:00 PM ({timezoneLabel})
              </p>
              <h1 className="font-display text-[clamp(2.4rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#171614] mb-4">
                Calm Vedic wisdom for everyday life.
              </h1>
              <p className="text-[15px] leading-[1.68] text-[#56524B] max-w-[42ch]">
                Join Acharya Raghavendra Nair this Saturday at 5:00 PM for a practical 90-minute live session. Register to receive the joining link and session notes.
              </p>
            </div>

            <div className="border-t border-[#E2DED6] pt-5 space-y-2.5 text-[14px] text-[#56524B] tabular-nums">
              <div className="flex items-baseline gap-3">
                <span className="text-[#A35212] font-medium w-16 shrink-0">5:00 PM</span>
                <span className="text-[#171614]">Daily rhythm &amp; morning clarity (Dinacharya)</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-[#A35212] font-medium w-16 shrink-0">5:25 PM</span>
                <span className="text-[#171614]">Simple breath cadence for steady focus</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-[#A35212] font-medium w-16 shrink-0">5:45 PM</span>
                <span className="text-[#171614]">Mantra resonance, guided sit &amp; live Q&amp;A</span>
              </div>
            </div>

            <div className="aspect-[16/9] w-full rounded-sm overflow-hidden bg-[#EAE5DC] border border-[#E2DED6]">
              <ResilientImage
                src={IMAGES.heroSanctuary}
                alt="Sunlit sandstone meditation pavilion at late afternoon golden hour with a brass oil diya"
                fallbackLabel="Veddic Vibe — Saturday 5:00 PM"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Embedded registration form */}
          <div className="md:col-span-6">
            <div className="bg-[#FFFFFF] border border-[#E2DED6] rounded-sm overflow-hidden">
              <div className="px-6 pt-6 pb-4 border-b border-[#E2DED6]">
                <h2 className="font-display text-[1.75rem] font-medium leading-tight text-[#171614]">
                  Reserve your free seat
                </h2>
                <p className="text-[13px] text-[#757067] mt-1 tabular-nums">
                  {fullDate} · 5:00 PM – 6:30 PM ({timezoneLabel})
                </p>
              </div>
              <iframe
                src={EMBED_FORM_URL}
                id={`inline-${EMBED_FORM_ID}`}
                data-layout="{'id':'INLINE'}"
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name="Veddic Vibe Webinar Form"
                data-height="560"
                data-layout-iframe-id={`inline-${EMBED_FORM_ID}`}
                data-form-id={EMBED_FORM_ID}
                title="Veddic Vibe Webinar Registration Form"
                className="w-full min-h-[560px] border-0 block bg-[#FFFFFF]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Quiet minimal footer */}
      <footer className="border-t border-[#E2DED6] py-5">
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#757067]">
          <span>&copy; {new Date().getFullYear()} Veddic Vibe</span>
          <a href="mailto:hello@veddicvibe.org" className="hover:text-[#171614] transition-colors">
            hello@veddicvibe.org
          </a>
        </div>
      </footer>
    </div>
  );
}
