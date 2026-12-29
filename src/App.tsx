import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Calendar, Clock, Globe, Sparkles } from 'lucide-react';
import { ResilientImage } from './components/ResilientImage';
import { ThankYouPage } from './components/ThankYouPage';
import { getCountdownParts, getNextSaturdayAtFivePM } from './lib/webinar';

const EMBED_FORM_ID = 'JIlJx3SHGkYZ7dbXF6ZO';
const EMBED_FORM_URL = `https://links.gonnagrow.in/widget/form/${EMBED_FORM_ID}`;
const EMBED_SCRIPT_URL = 'https://links.gonnagrow.in/js/form_embed.js';

const LOGO_URL = '/assets/aistudio/WhatsApp_Image_2026-12-28_at_12.52.59_7a5d0dfd.jpeg';
const HOST_PHOTO_URL = '/assets/aistudio/WhatsApp_Image_2026-12-28_at_13.00.21_3407b57c.jpeg';
const IVORY_COSMOS_BG_URL = '/src/assets/images/hero_light_vedic_ivory_1798445557788.jpg';
const CHART_STILL_URL = '/src/assets/images/vedic_chart_still_life_1798445369701.jpg';

const SOCIAL_LINKS = {
  instagram:
    'https://www.instagram.com/astrologybyjyoti?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==',
  whatsapp: 'https://chat.whatsapp.com/CdZ8deaKtD91XnRvEVivqo',
  youtube: 'https://www.youtube.com/@jyotijainsahu',
} as const;

const WEBINAR_DETAILS = [
  { label: 'Session Type', value: 'Free Live Astrology Webinar', icon: Sparkles },
  { label: 'Date', value: 'Jan 2 Saturday', icon: Calendar },
  { label: 'Time', value: '05:00 pm', icon: Clock },
  { label: 'Format', value: 'Online Session', icon: Globe },
] as const;

const LEARNING_TOPICS = [
  {
    number: '01',
    title: 'Understanding the 9 Planets',
    note: 'Learn the core archetypes, strengths, and karmic roles of the Navagrahas in everyday life.',
  },
  {
    number: '02',
    title: 'Basics of Birth Chart Analysis',
    note: 'Read houses, zodiac placements, and key combinations with clear, step-by-step structure.',
  },
  {
    number: '03',
    title: 'Planetary Influences on Life',
    note: 'See how major planetary periods illuminate career shifts, relationships, and growth.',
  },
  {
    number: '04',
    title: 'Practical Astrology Insights',
    note: 'Apply timeless Vedic principles directly to your own decisions with balanced perspective.',
  },
  {
    number: '05',
    title: 'Live Q&A Session',
    note: 'Bring your questions and receive direct answers from Jyoti Sahu during the closing segment.',
  },
] as const;

function SocialIcons({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const baseClass =
    variant === 'dark'
      ? 'border-white/20 bg-white/5 text-[#F4EFE7] hover:border-[#E2BD78] hover:bg-[#C8923A]/15 hover:text-[#E2BD78]'
      : 'border-[#E4DDD2] bg-[#FFFFFF] text-[#171412] hover:border-[#8B1E24] hover:bg-[#8B1E24] hover:text-[#FFFFFF]';

  return (
    <div className="flex items-center gap-2.5">
      <a
        href={SOCIAL_LINKS.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        title="Instagram — @astrologybyjyoti"
        className={`inline-flex items-center justify-center w-10 h-10 rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8923A] ${baseClass}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-[18px] h-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </a>

      <a
        href={SOCIAL_LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        title="Join WhatsApp Group"
        className={`inline-flex items-center justify-center w-10 h-10 rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8923A] ${baseClass}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-[18px] h-[18px]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.7 1.45h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.89-9.9 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
        </svg>
      </a>

      <a
        href={SOCIAL_LINKS.youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        title="YouTube — @jyotijainsahu"
        className={`inline-flex items-center justify-center w-10 h-10 rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8923A] ${baseClass}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-[19px] h-[19px]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
        </svg>
      </a>
    </div>
  );
}

function isThankYouPath(pathname: string): boolean {
  return pathname.replace(/\/+$/, '').toLowerCase() === '/thankyou';
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [now, setNow] = useState(() => new Date());
  const sessionDate = useMemo(() => getNextSaturdayAtFivePM(new Date()), []);
  const showThankYou = isThankYouPath(pathname);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (showThankYou) {
      document.title = 'Thank You — VeddicVibe Live Astrology Webinar';
      return;
    }
    document.title = 'VeddicVibe — Free Live Vedic Astrology Webinar by Jyoti Sahu';
  }, [showThankYou]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (showThankYou) return;
    const existing = document.querySelector(`script[src="${EMBED_SCRIPT_URL}"]`);
    if (existing) return;

    const script = document.createElement('script');
    script.src = EMBED_SCRIPT_URL;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, [showThankYou]);

  const navigateHome = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      setPathname('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (showThankYou) {
    return <ThankYouPage onNavigateHome={navigateHome} />;
  }

  const countdown = getCountdownParts(sessionDate, now);
  const pad = (val: number) => String(val).padStart(2, '0');

  const scrollToForm = () => {
    document.getElementById('register-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8F5F0] text-[#171412]">
      {/* Refined ivory header so the VeddicVibe gold & crimson logo blends seamlessly */}
      <header className="sticky top-0 z-40 bg-[#FBF9F6]/95 backdrop-blur-md border-b border-[#E4DDD2]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-2 flex items-center justify-between gap-8">
          <a
            href="#top"
            aria-label="VeddicVibe — Home"
            className="block w-[124px] sm:w-[146px] aspect-[16/10] overflow-hidden shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8923A] rounded-sm"
          >
            <img
              src={LOGO_URL}
              alt="VeddicVibe — Learn. Predict. Build Your Legacy."
              className="w-full h-full object-cover object-[50%_55%] mix-blend-multiply"
            />
          </a>

          <button
            type="button"
            onClick={scrollToForm}
            className="whitespace-nowrap shrink-0 min-h-[42px] px-5 py-2 text-[14px] font-medium bg-[#8B1E24] text-[#FFFFFF] rounded-sm hover:bg-[#70161B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8923A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F6]"
          >
            Reserve Free Seat
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Luminous Warm Ivory & Gold Celestial Hero with Live Registration Card */}
        <section className="relative overflow-hidden bg-[#FCF9F4] text-[#241F1B] border-b border-[#E8DFD1]">
          {/* Whisper-faint champagne gold astronomical rings artwork + live celestial animation */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <ResilientImage
              src={IVORY_COSMOS_BG_URL}
              alt=""
              className="w-full h-full object-cover scale-[1.08] opacity-80"
            />

            {/* Soft sunlit golden aura breathing behind the hero */}
            <div className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(200,146,58,0.14)_0%,rgba(200,146,58,0)_70%)] animate-halo-breathe" />
            <div
              className="absolute -bottom-32 right-[10%] w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(139,30,36,0.06)_0%,rgba(139,30,36,0)_70%)] animate-halo-breathe"
              style={{ animationDelay: '-3.2s' }}
            />

            {/* Animated Vedic celestial orbital wheel */}
            <svg
              viewBox="0 0 1000 1000"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[920px] h-[920px] sm:w-[1140px] sm:h-[1140px] max-w-none"
              fill="none"
            >
              {/* Outer zodiacal degree ring */}
              <g className="animate-orbit-slow">
                <circle
                  cx="500"
                  cy="500"
                  r="440"
                  stroke="#B58438"
                  strokeOpacity="0.32"
                  strokeWidth="1.25"
                  strokeDasharray="6 10"
                />
                <circle
                  cx="500"
                  cy="500"
                  r="395"
                  stroke="#B58438"
                  strokeOpacity="0.24"
                  strokeWidth="1.1"
                />
                {/* 12 refined zodiac tick marks */}
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 * Math.PI) / 180;
                  const x1 = 500 + Math.cos(angle) * 386;
                  const y1 = 500 + Math.sin(angle) * 386;
                  const x2 = 500 + Math.cos(angle) * 406;
                  const y2 = 500 + Math.sin(angle) * 406;
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#B58438"
                      strokeOpacity="0.38"
                      strokeWidth="1.35"
                    />
                  );
                })}
                {/* Orbiting gold and crimson planetary nodes */}
                <circle cx="940" cy="500" r="5" fill="#B58438" fillOpacity="0.58" />
                <circle cx="940" cy="500" r="11" stroke="#B58438" strokeOpacity="0.28" strokeWidth="1.1" />
                <circle cx="105" cy="500" r="4" fill="#8B1E24" fillOpacity="0.45" />
                <circle cx="105" cy="500" r="9" stroke="#8B1E24" strokeOpacity="0.20" strokeWidth="1" />
              </g>

              {/* Middle planetary arc ring (counter-rotating) */}
              <g className="animate-orbit-medium">
                <circle
                  cx="500"
                  cy="500"
                  r="305"
                  stroke="#B58438"
                  strokeOpacity="0.30"
                  strokeWidth="1.2"
                />
                <circle
                  cx="500"
                  cy="500"
                  r="265"
                  stroke="#8B1E24"
                  strokeOpacity="0.18"
                  strokeWidth="1.1"
                  strokeDasharray="4 12"
                />
                <circle cx="500" cy="195" r="4.8" fill="#B58438" fillOpacity="0.62" />
                <circle cx="500" cy="195" r="10" stroke="#B58438" strokeOpacity="0.26" strokeWidth="1" />
                <circle cx="284" cy="716" r="4" fill="#8B1E24" fillOpacity="0.48" />
              </g>

              {/* Inner orbital ring */}
              <g className="animate-orbit-inner">
                <circle
                  cx="500"
                  cy="500"
                  r="175"
                  stroke="#B58438"
                  strokeOpacity="0.26"
                  strokeWidth="1.1"
                  strokeDasharray="8 9"
                />
                <circle cx="675" cy="500" r="4" fill="#B58438" fillOpacity="0.58" />
                <circle cx="325" cy="500" r="3" fill="#8B1E24" fillOpacity="0.42" />
              </g>

              {/* Softly twinkling four-point celestial stars */}
              <g className="animate-star-glint">
                <path
                  d="M210 214 L213.5 227 L226 230 L213.5 233 L210 246 L206.5 233 L194 230 L206.5 227 Z"
                  fill="#B58438"
                  fillOpacity="0.56"
                />
              </g>
              <g className="animate-star-glint" style={{ animationDelay: '-1.3s' }}>
                <path
                  d="M790 248 L793 259 L804 261.5 L793 264 L790 275 L787 264 L776 261.5 L787 259 Z"
                  fill="#B58438"
                  fillOpacity="0.52"
                />
              </g>
              <g className="animate-star-glint" style={{ animationDelay: '-2.2s' }}>
                <path
                  d="M170 694 L172.5 702.5 L181 705 L172.5 707.5 L170 716 L167.5 707.5 L159 705 L167.5 702.5 Z"
                  fill="#8B1E24"
                  fillOpacity="0.40"
                />
              </g>
              <g className="animate-star-glint" style={{ animationDelay: '-0.7s' }}>
                <path
                  d="M845 734 L848 745 L859 747.5 L848 750 L845 761 L842 750 L831 747.5 L842 745 Z"
                  fill="#B58438"
                  fillOpacity="0.50"
                />
              </g>
            </svg>

            <div className="absolute inset-0 bg-gradient-to-b from-[#FCF9F4]/25 via-transparent to-[#FCF9F4]/50" />
          </div>

          <div className="relative max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Hero Left Copy */}
            <div className="lg:col-span-6 space-y-7">
              <div>
                <p className="text-[13px] font-medium tracking-[0.02em] text-[#8B1E24] mb-4">
                  Free Live Astrology Webinar · Jan 2 Saturday · 05:00 pm
                </p>

                <h1 className="font-display text-[clamp(2.65rem,4.9vw,4.35rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#241F1B] mb-5">
                  Discover the Secrets of Vedic Astrology
                </h1>

                <p className="text-[16px] leading-[1.72] text-[#5C554C] max-w-[50ch]">
                  Join our exclusive Free Live Astrology Webinar by Jyoti Sahu and learn how to understand planetary influences, decode your birth chart and gain deeper insights into life&apos;s important decisions.
                </p>
              </div>

              {/* Crisp 4-column schedule strip */}
              <div className="border-y border-[#E4D9C7] py-5 grid grid-cols-2 sm:grid-cols-4 gap-5 tabular-nums">
                <div>
                  <p className="text-[11px] text-[#7A7062] mb-1">Date</p>
                  <p className="font-display text-[1.25rem] font-semibold text-[#241F1B] leading-tight">
                    Jan 2 Sat
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#7A7062] mb-1">Time</p>
                  <p className="font-display text-[1.25rem] font-semibold text-[#241F1B] leading-tight">
                    05:00 pm
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#7A7062] mb-1">Session</p>
                  <p className="font-display text-[1.25rem] font-semibold text-[#241F1B] leading-tight">
                    Online Live
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#7A7062] mb-1">Entry</p>
                  <p className="font-display text-[1.25rem] font-semibold text-[#8B1E24] leading-tight">
                    Free
                  </p>
                </div>
              </div>

              {/* Live countdown + Social connect */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-1">
                <div>
                  <p className="text-[12px] text-[#7A7062] mb-2">Live session begins in</p>
                  <div className="flex items-center gap-3 font-mono tabular-nums text-[#A67322]">
                    <div>
                      <span className="text-[1.45rem] font-medium leading-none block">
                        {pad(countdown.days)}
                      </span>
                      <span className="text-[11px] text-[#7A7062]">days</span>
                    </div>
                    <span className="text-[#C8923A]/60 -mt-3">:</span>
                    <div>
                      <span className="text-[1.45rem] font-medium leading-none block">
                        {pad(countdown.hours)}
                      </span>
                      <span className="text-[11px] text-[#7A7062]">hrs</span>
                    </div>
                    <span className="text-[#C8923A]/60 -mt-3">:</span>
                    <div>
                      <span className="text-[1.45rem] font-medium leading-none block">
                        {pad(countdown.minutes)}
                      </span>
                      <span className="text-[11px] text-[#7A7062]">min</span>
                    </div>
                    <span className="text-[#C8923A]/60 -mt-3">:</span>
                    <div>
                      <span className="text-[1.45rem] font-medium leading-none block">
                        {pad(countdown.seconds)}
                      </span>
                      <span className="text-[11px] text-[#7A7062]">sec</span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-[12px] text-[#7A7062] mb-2">Connect with Jyoti Sahu</p>
                  <SocialIcons variant="light" />
                </div>
              </div>
            </div>

            {/* Hero Right Focal Registration Card */}
            <div id="register-card" className="lg:col-span-6">
              <div className="bg-[#FFFFFF] text-[#241F1B] rounded-sm overflow-hidden border border-[#E6DAC8] border-t-[3px] border-t-[#C8923A] shadow-[0_18px_48px_rgba(166,115,34,0.10)]">
                <div className="px-6 pt-6 pb-4 border-b border-[#EFE7DA] bg-[#FDFBF7]">
                  <h2 className="font-display text-[1.9rem] font-semibold leading-tight text-[#241F1B]">
                    Reserve Your Free Seat
                  </h2>
                  <p className="text-[13px] text-[#696054] mt-1 tabular-nums">
                    Free Live Astrology Webinar · Jan 2 Saturday · 05:00 pm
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
                  className="w-full min-h-[540px] border-0 block bg-[#FFFFFF]"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Warm Ivory Editorial Band: Host Profile, Webinar Details & Curriculum */}
        <section id="details" className="py-20 sm:py-24 border-b border-[#E4DDD2]">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Host Card */}
            <div id="host" className="lg:col-span-5 space-y-6">
              <div className="rounded-sm overflow-hidden border border-[#E4DDD2] bg-[#EAE3D8] aspect-[4/3]">
                <ResilientImage
                  src={HOST_PHOTO_URL}
                  alt="Jyoti Sahu, Vedic astrology educator and host of VeddicVibe, offering a warm namaste greeting"
                  fallbackLabel="Jyoti Sahu — VeddicVibe"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="space-y-3">
                <p className="text-[12px] font-medium text-[#8B1E24]">
                  Hosted by
                </p>
                <h2 className="font-display text-[2.2rem] font-medium leading-[1.08] text-[#171412]">
                  Jyoti Sahu
                </h2>
                <p className="text-[15px] leading-[1.68] text-[#5C554C]">
                  Guiding seekers to understand planetary influences, decode their birth chart clearly, and make confident decisions grounded in classical Vedic wisdom.
                </p>
                <div className="pt-2">
                  <SocialIcons variant="light" />
                </div>
              </div>
            </div>

            {/* Webinar Details + What we will learn on Webinar? */}
            <div className="lg:col-span-7 space-y-12">
              <div>
                <p className="text-[12px] font-medium text-[#C8923A] mb-2">
                  Session Overview
                </p>
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#171412] mb-6">
                  Webinar Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {WEBINAR_DETAILS.map((detail) => {
                    const Icon = detail.icon;
                    return (
                      <div
                        key={detail.label}
                        className="bg-[#FFFFFF] border border-[#E4DDD2] rounded-sm px-5 py-4 flex items-center gap-4"
                      >
                        <div className="w-10 h-10 rounded-sm bg-[#F8F5F0] border border-[#E4DDD2] flex items-center justify-center text-[#8B1E24] shrink-0">
                          <Icon className="w-[18px] h-[18px] stroke-[1.75]" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[12px] text-[#7A7268]">{detail.label}</p>
                          <p className="text-[15px] font-medium text-[#171412] tabular-nums truncate">
                            {detail.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div id="learn" className="scroll-mt-24">
                <h2 className="font-display text-[clamp(1.9rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#171412] mb-6">
                  What we will learn on Webinar?
                </h2>

                <div className="border-t border-[#E4DDD2]">
                  {LEARNING_TOPICS.map((topic) => (
                    <div
                      key={topic.number}
                      className="py-5 border-b border-[#E4DDD2] flex items-start gap-5"
                    >
                      <span className="font-display text-[1.5rem] font-semibold text-[#C8923A] leading-none pt-0.5 tabular-nums w-8 shrink-0">
                        {topic.number}
                      </span>
                      <div>
                        <h3 className="font-display text-[1.45rem] font-medium leading-[1.18] text-[#171412] mb-1">
                          {topic.title}
                        </h3>
                        <p className="text-[14px] leading-[1.6] text-[#5C554C]">
                          {topic.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Visual Callout Band */}
        <section className="py-16 sm:py-20 bg-[#FBF9F6]">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-5">
              <div className="aspect-[4/3] rounded-sm overflow-hidden border border-[#E4DDD2] bg-[#EAE3D8]">
                <ResilientImage
                  src={CHART_STILL_URL}
                  alt="Hand-drawn Vedic birth chart grid on cotton cloth beside an antique brass sundial compass and glowing diya"
                  fallbackLabel="Vedic Birth Chart Analysis"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-7 space-y-5">
              <p className="text-[13px] font-medium text-[#8B1E24]">
                Jan 2 Saturday · 05:00 pm · Free Online Session
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#171412] max-w-[18ch]">
                Ready to decode your birth chart with clarity?
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#5C554C] max-w-[52ch]">
                Seats for this live interactive session are complimentary. Complete the quick registration form above to secure your spot and join us live on Saturday at 05:00 pm.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center gap-2 min-h-[46px] px-7 py-2.5 text-[15px] font-medium bg-[#8B1E24] text-[#FFFFFF] rounded-sm hover:bg-[#70161B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8923A] focus-visible:ring-offset-2"
                >
                  Reserve Your Free Seat
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] px-2 text-[14px] font-medium text-[#171412] underline underline-offset-4 decoration-[#C8923A] hover:text-[#8B1E24] transition-colors"
                >
                  Join WhatsApp Community
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Light Warm Parchment Footer */}
      <footer className="bg-[#F3EEE5] text-[#5C554C] border-t border-[#E4D9C7] py-10">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <a
              href="#top"
              aria-label="VeddicVibe — Home"
              className="block w-[140px] sm:w-[162px] aspect-[16/10] overflow-hidden shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8923A] rounded-sm"
            >
              <img
                src={LOGO_URL}
                alt="VeddicVibe — Learn. Predict. Build Your Legacy."
                className="w-full h-full object-cover object-[50%_55%] mix-blend-multiply"
              />
            </a>
            <p className="text-[12px] tracking-[0.12em] uppercase text-[#8B1E24] mt-1">
              Learn. Predict. Build Your Legacy.
            </p>
          </div>

          <SocialIcons variant="light" />
        </div>

        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 mt-8 pt-6 border-t border-[#E4D9C7] flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#7A7062]">
          <span>&copy; {new Date().getFullYear()} VeddicVibe · Free Live Astrology Webinar by Jyoti Sahu</span>
          <a href="mailto:hello@veddicvibe.org" className="hover:text-[#8B1E24] transition-colors">
            hello@veddicvibe.org
          </a>
        </div>
      </footer>
    </div>
  );
}
