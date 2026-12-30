import { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarPlus, Check, ExternalLink, ArrowLeft } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import {
  downloadCalendarInvite,
  getCountdownParts,
  getUpcomingWebinarDate,
} from '../lib/webinar';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const LOGO_URL = '/assets/aistudio/WhatsApp_Image_2026-12-28_at_12.52.59_7a5d0dfd.jpeg';
const IVORY_COSMOS_BG_URL = '/src/assets/images/hero_light_vedic_ivory_1798445557788.jpg';

const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/CdZ8deaKtD91XnRvEVivqo';
const INSTAGRAM_URL =
  'https://www.instagram.com/astrologybyjyoti?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==';
const YOUTUBE_URL = 'https://www.youtube.com/@jyotijainsahu';

interface ThankYouPageProps {
  onNavigateHome: () => void;
}

export function ThankYouPage({ onNavigateHome }: ThankYouPageProps) {
  const [calendarSaved, setCalendarSaved] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const hasTrackedConversionRef = useRef(false);

  const sessionDate = useMemo(() => getUpcomingWebinarDate(), []);

  useEffect(() => {
    if (hasTrackedConversionRef.current) return;
    if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;

    hasTrackedConversionRef.current = true;
    window.fbq('track', 'Lead');
    window.fbq('track', 'CompleteRegistration');
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const countdown = getCountdownParts(sessionDate, now);
  const pad = (val: number) => String(val).padStart(2, '0');

  const handleAddToCalendar = () => {
    const targetSessionDate = getUpcomingWebinarDate();
    downloadCalendarInvite(
      {
        passId: 'VV-JAN9',
        fullName: 'Guest',
        email: '',
        phone: '',
        intention: 'complete',
        question: '',
        registeredAt: new Date().toISOString(),
        sessionDateIso: targetSessionDate.toISOString(),
      },
      targetSessionDate,
    );
    setCalendarSaved(true);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8F5F0] text-[#241F1B]">
      {/* Refined Light Ivory Header */}
      <header className="sticky top-0 z-40 bg-[#FBF9F6]/95 backdrop-blur-md border-b border-[#E4DDD2]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-2 flex items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            aria-label="VeddicVibe — Back to Webinar Page"
            className="block w-[124px] sm:w-[146px] aspect-[16/10] overflow-hidden shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8923A] rounded-sm"
          >
            <img
              src={LOGO_URL}
              alt="VeddicVibe — Learn. Predict. Build Your Legacy."
              className="w-full h-full object-cover object-[50%_55%] mix-blend-multiply"
            />
          </a>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[40px] px-3 py-1.5 text-[14px] font-medium text-[#5C554C] hover:text-[#8B1E24] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8923A]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Webinar
          </a>
        </div>
      </header>

      {/* Main Confirmation Section with Luminous Animated Background */}
      <main className="relative flex-1 flex items-center justify-center overflow-hidden bg-[#FCF9F4] py-14 sm:py-20 px-5 sm:px-8">
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <ResilientImage
            src={IVORY_COSMOS_BG_URL}
            alt=""
            className="w-full h-full object-cover scale-[1.08] opacity-80"
          />

          <div className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(200,146,58,0.14)_0%,rgba(200,146,58,0)_70%)] animate-halo-breathe" />
          <div
            className="absolute -bottom-32 right-[10%] w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(139,30,36,0.06)_0%,rgba(139,30,36,0)_70%)] animate-halo-breathe"
            style={{ animationDelay: '-3.2s' }}
          />

          <svg
            viewBox="0 0 1000 1000"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[880px] h-[880px] sm:w-[1080px] sm:h-[1080px] max-w-none"
            fill="none"
          >
            <g className="animate-orbit-slow">
              <circle
                cx="500"
                cy="500"
                r="440"
                stroke="#B58438"
                strokeOpacity="0.30"
                strokeWidth="1.2"
                strokeDasharray="6 10"
              />
              <circle cx="940" cy="500" r="5" fill="#B58438" fillOpacity="0.56" />
              <circle cx="105" cy="500" r="4" fill="#8B1E24" fillOpacity="0.42" />
            </g>
            <g className="animate-orbit-medium">
              <circle
                cx="500"
                cy="500"
                r="310"
                stroke="#B58438"
                strokeOpacity="0.26"
                strokeWidth="1.15"
              />
              <circle cx="500" cy="190" r="4.5" fill="#B58438" fillOpacity="0.6" />
            </g>
            <g className="animate-star-glint">
              <path
                d="M210 214 L213.5 227 L226 230 L213.5 233 L210 246 L206.5 233 L194 230 L206.5 227 Z"
                fill="#B58438"
                fillOpacity="0.54"
              />
            </g>
            <g className="animate-star-glint" style={{ animationDelay: '-1.5s' }}>
              <path
                d="M790 250 L793 261 L804 263.5 L793 266 L790 277 L787 266 L776 263.5 L787 261 Z"
                fill="#B58438"
                fillOpacity="0.50"
              />
            </g>
          </svg>

          <div className="absolute inset-0 bg-gradient-to-b from-[#FCF9F4]/25 via-transparent to-[#FCF9F4]/50" />
        </div>

        {/* Centered Confirmation Card */}
        <section
          aria-labelledby="thankyou-heading"
          className="relative w-full max-w-[680px] bg-[#FFFFFF] border border-[#E6DAC8] border-t-[3px] border-t-[#C8923A] rounded-sm shadow-[0_18px_48px_rgba(166,115,34,0.10)] p-7 sm:p-11 text-center"
        >
          <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-[#FBF6EC] border border-[#E4D1AE] flex items-center justify-center text-[#8B1E24]">
            <Check className="w-6 h-6 stroke-[2.2]" aria-hidden="true" />
          </div>

          <p className="text-[13px] font-medium tracking-[0.02em] text-[#8B1E24] mb-3">
            Registration Confirmed · Free Live Astrology Webinar
          </p>

          <h1
            id="thankyou-heading"
            className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#241F1B] mb-4"
          >
            Thank You for Registering!
          </h1>

          <p className="text-[16px] leading-[1.7] text-[#5C554C] max-w-[50ch] mx-auto mb-7">
            Thanks for registering for our live Vedic Astrology webinar on{' '}
            <span className="font-medium text-[#241F1B]">Jan 9 Saturday at 05:00 pm</span>{' '}
            by Jyoti Sahu. For all updates and the webinar joining link, please join our official WhatsApp group below.
          </p>

          {/* Compact 3-cell session summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#EFE7DA] py-5 mb-6 text-center tabular-nums">
            <div>
              <p className="text-[11px] text-[#7A7062] mb-1">Date</p>
              <p className="font-display text-[1.25rem] font-semibold text-[#241F1B]">
                Jan 9 Saturday
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#7A7062] mb-1">Time</p>
              <p className="font-display text-[1.25rem] font-semibold text-[#241F1B]">
                05:00 pm
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#7A7062] mb-1">Mode</p>
              <p className="font-display text-[1.25rem] font-semibold text-[#8B1E24]">
                Online Session
              </p>
            </div>
          </div>

          {/* Live countdown timer to Saturday 5:00 pm */}
          <div className="mb-8">
            <p className="text-[12px] text-[#7A7062] mb-2.5">
              {countdown.isLive ? 'The live webinar is starting now' : 'Webinar begins in'}
            </p>
            {!countdown.isLive && (
              <div className="inline-flex items-center justify-center gap-3 sm:gap-5 px-5 py-3.5 rounded-sm bg-[#FBF9F6] border border-[#EFE7DA] font-mono tabular-nums text-[#A67322]">
                <div>
                  <span className="text-[1.5rem] sm:text-[1.7rem] font-medium leading-none block">
                    {pad(countdown.days)}
                  </span>
                  <span className="text-[11px] text-[#7A7062] mt-1 block">days</span>
                </div>
                <span className="text-[#C8923A]/60 -mt-3 text-[1.2rem]">:</span>
                <div>
                  <span className="text-[1.5rem] sm:text-[1.7rem] font-medium leading-none block">
                    {pad(countdown.hours)}
                  </span>
                  <span className="text-[11px] text-[#7A7062] mt-1 block">hrs</span>
                </div>
                <span className="text-[#C8923A]/60 -mt-3 text-[1.2rem]">:</span>
                <div>
                  <span className="text-[1.5rem] sm:text-[1.7rem] font-medium leading-none block">
                    {pad(countdown.minutes)}
                  </span>
                  <span className="text-[11px] text-[#7A7062] mt-1 block">min</span>
                </div>
                <span className="text-[#C8923A]/60 -mt-3 text-[1.2rem]">:</span>
                <div>
                  <span className="text-[1.5rem] sm:text-[1.7rem] font-medium leading-none block">
                    {pad(countdown.seconds)}
                  </span>
                  <span className="text-[11px] text-[#7A7062] mt-1 block">sec</span>
                </div>
              </div>
            )}
          </div>

          {/* Primary WhatsApp Group CTA */}
          <div className="space-y-4">
            <a
              href={WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3.5 w-full sm:w-auto min-w-[290px] min-h-[62px] px-8 py-3.5 bg-[#199E49] text-[#FFFFFF] rounded-sm shadow-[0_14px_30px_rgba(25,158,73,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14843D] hover:shadow-[0_18px_36px_rgba(20,132,61,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8923A] focus-visible:ring-offset-2"
            >
              <span className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                <svg
                  viewBox="0 0 24 24"
                  className="w-[22px] h-[22px]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.7 1.45h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.89-9.9 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
                </svg>
              </span>
              <span className="text-left">
                <span className="block text-[16px] font-semibold leading-tight">
                  Join WhatsApp Group
                </span>
                <span className="block text-[12px] text-[#E6FAEE] mt-0.5">
                  Get updates &amp; live webinar link
                </span>
              </span>
              <ExternalLink
                className="w-4 h-4 opacity-90 shrink-0 ml-1 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleAddToCalendar}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 text-[14px] font-medium border border-[#E4DDD2] bg-[#FFFFFF] text-[#241F1B] rounded-sm hover:border-[#8B1E24] hover:text-[#8B1E24] transition-colors cursor-pointer"
              >
                <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                {calendarSaved ? 'Calendar Reminder Saved' : 'Add Jan 9 Saturday 5:00 pm to Calendar'}
              </button>
            </div>
          </div>

          {/* Prominent Instagram & YouTube Follow Cards */}
          <div className="mt-8 pt-7 border-t border-[#EFE7DA]">
            <p className="text-[13px] font-medium text-[#5C554C] mb-4">
              Follow Jyoti Sahu for daily Vedic astrology insights
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow @astrologybyjyoti on Instagram"
                className="group flex items-center gap-3.5 px-4 py-3.5 rounded-sm border border-[#EBC6D3] bg-[#FDF3F6] text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C13584] hover:border-[#C13584] hover:shadow-[0_10px_24px_rgba(193,53,132,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C13584] focus-visible:ring-offset-2"
              >
                <span className="w-11 h-11 rounded-sm bg-[#C13584] text-[#FFFFFF] group-hover:bg-[#FFFFFF] group-hover:text-[#C13584] flex items-center justify-center shrink-0 transition-colors">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-[22px] h-[22px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold text-[#8E1C5B] group-hover:text-[#FFFFFF] leading-tight transition-colors">
                    Follow on Instagram
                  </span>
                  <span className="block text-[12px] text-[#7A4A63] group-hover:text-[#FCE7F1] truncate mt-0.5 transition-colors">
                    @astrologybyjyoti
                  </span>
                </span>
                <ExternalLink
                  className="w-4 h-4 text-[#B54E85] group-hover:text-[#FFFFFF] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>

              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe to @jyotijainsahu on YouTube"
                className="group flex items-center gap-3.5 px-4 py-3.5 rounded-sm border border-[#F0C6C4] bg-[#FDF3F2] text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#CC0000] hover:border-[#CC0000] hover:shadow-[0_10px_24px_rgba(204,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CC0000] focus-visible:ring-offset-2"
              >
                <span className="w-11 h-11 rounded-sm bg-[#CC0000] text-[#FFFFFF] group-hover:bg-[#FFFFFF] group-hover:text-[#CC0000] flex items-center justify-center shrink-0 transition-colors">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-[23px] h-[23px]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold text-[#991815] group-hover:text-[#FFFFFF] leading-tight transition-colors">
                    Watch on YouTube
                  </span>
                  <span className="block text-[12px] text-[#7D4947] group-hover:text-[#FDE8E8] truncate mt-0.5 transition-colors">
                    @jyotijainsahu
                  </span>
                </span>
                <ExternalLink
                  className="w-4 h-4 text-[#C24542] group-hover:text-[#FFFFFF] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Light Warm Parchment Footer */}
      <footer className="bg-[#F3EEE5] text-[#5C554C] border-t border-[#E4D9C7] py-6">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#7A7062]">
          <span>&copy; {new Date().getFullYear()} VeddicVibe · Free Live Astrology Webinar by Jyoti Sahu</span>
          <a href="mailto:hello@veddicvibe.org" className="hover:text-[#8B1E24] transition-colors">
            hello@veddicvibe.org
          </a>
        </div>
      </footer>
    </div>
  );
}
