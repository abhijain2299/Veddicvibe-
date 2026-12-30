export type IntentionKey =
  | 'calm'
  | 'philosophy'
  | 'breath'
  | 'complete';

export interface RegistrationRecord {
  passId: string;
  fullName: string;
  email: string;
  phone: string;
  intention: IntentionKey;
  question: string;
  registeredAt: string;
  sessionDateIso: string;
}

export interface CurriculumChapter {
  id: string;
  number: string;
  timeRange: string;
  title: string;
  summary: string;
  takeaway: string;
  frameworks: string[];
  preparation: string;
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  city: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const IMAGES = {
  heroSanctuary: '/src/assets/images/hero_vedic_sanctuary_1798442135503.jpg',
  breathRitual: '/src/assets/images/curriculum_breath_ritual_1798442133589.jpg',
  manuscriptSound: '/src/assets/images/curriculum_manuscript_sound_1798442135240.jpg',
  hostPortrait: '/src/assets/images/host_acharya_portrait_1798442135059.jpg',
} as const;

export const INTENTION_OPTIONS: Array<{
  key: IntentionKey;
  label: string;
  shortNote: string;
  briefingTitle: string;
  briefingBody: string;
  practiceTip: string;
}> = [
  {
    key: 'calm',
    label: 'Daily Calm & Focus',
    shortNote: 'Practical routines for busy mornings and quieter evenings.',
    briefingTitle: 'Your focus before Saturday: evening downshift',
    briefingBody:
      'In the first twenty minutes, we map how the three Dosha windows shape attention. Notice this week what time your mind feels sharpest versus scattered—bring that observation into the session.',
    practiceTip:
      'Try stepping away from backlit screens for fifteen minutes before sleep two evenings in a row before we meet.',
  },
  {
    key: 'philosophy',
    label: 'Vedic Philosophy',
    shortNote: 'Clear, modern readings of Upanishadic ideas and Dharma.',
    briefingTitle: 'Your focus before Saturday: witness awareness',
    briefingBody:
      'We examine the classical distinction between the restless intellect (Manas) and quiet discernment (Buddhi), translated into clear everyday decision-making without abstract jargon.',
    practiceTip:
      'Write down one recurring decision that creates mental friction; we will walk through a structured reflection lens during Chapter 3.',
  },
  {
    key: 'breath',
    label: 'Breath & Energy',
    shortNote: 'Nadi Shodhana mechanics and steady afternoon vitality.',
    briefingTitle: 'Your focus before Saturday: cadence and exhale',
    briefingBody:
      'Ancient Pranayama texts emphasize lengthening the exhale before adding breath retention. During the guided segment, you will practice a safe, measurable 4-2-6 cadence you can repeat anywhere.',
    practiceTip:
      'Sit near an open window with a supportive chair or folded cushion ready for the live twelve-minute practice at 6:05 PM.',
  },
  {
    key: 'complete',
    label: 'All of the Above',
    shortNote: 'The full balance of routine, philosophy, breath, and sound.',
    briefingTitle: 'Your focus before Saturday: full 90-minute arc',
    briefingBody:
      'You will experience the complete arc as it is traditionally sequenced: grounding body rhythm first, calming breath second, clarifying thought third, and resting in acoustic resonance last.',
    practiceTip:
      'Keep a small notebook and pen nearby—we pause briefly between chapters so you can record your personal weekly rhythm.',
  },
];

export const CURRICULUM_CHAPTERS: CurriculumChapter[] = [
  {
    id: 'dinacharya',
    number: '01',
    timeRange: '5:00 PM – 5:25 PM',
    title: 'Dinacharya and Circadian Clarity',
    summary:
      'Understand the classical Vedic daily clock and how aligning three simple anchors—waking light, midday digestion, and dusk stillness—restores steady energy without rigid schedules.',
    takeaway: 'Leave with a realistic 20-minute morning blueprint built around your actual workday.',
    frameworks: [
      'Kapha, Pitta, and Vata energy windows mapped to modern clock hours',
      'The first 15 minutes after waking: hydration, posture, and sensory calm',
      'Transitioning cleanly out of work at dusk (Sandhya kala)',
    ],
    preparation: 'Note your usual wake time, lunch hour, and peak distraction window on paper.',
    image: {
      src: IMAGES.breathRitual,
      alt: 'Antique brass water vessel, natural linen cloth, rudraksha prayer beads, and gentle incense smoke on pale limestone',
      caption: 'Morning rhythm anchors: hydration, tactile pause, and quiet breath.',
    },
  },
  {
    id: 'pranayama',
    number: '02',
    timeRange: '5:25 PM – 5:45 PM',
    title: 'Pranayama for Nervous System Steadiness',
    summary:
      'Move past vague instructions to "take a deep breath." Learn how nasal alternation and measured exhale ratios settle cognitive noise within three minutes.',
    takeaway: 'Master a desk-friendly breathing ratio you can use before high-stakes conversations.',
    frameworks: [
      'Why nasal airflow directly moderates sympathetic stress response',
      'Guided Sama Vritti (equal rhythm) and gentle Nadi Shodhana sequence',
      'Common posture and strain mistakes to avoid when starting out',
    ],
    preparation: 'Avoid a heavy meal for at least 90 minutes before the 5:00 PM start.',
  },
  {
    id: 'sound-philosophy',
    number: '03',
    timeRange: '5:45 PM – 6:10 PM',
    title: 'Mantra Acoustics and Upanishadic Thinking',
    summary:
      'Discover how traditional Sanskrit chanting works through breath resonance and focused attention, alongside two foundational verses from the Upanishads applied to modern overwhelm.',
    takeaway: 'Learn the exact phonetic placement of three calming seed sounds and their practical meaning.',
    frameworks: [
      'Vibrational clarity: vowel elongation and diaphragmatic steadiness',
      'Distinguishing reactive thought (Manas) from steady discernment (Buddhi)',
      'Translating ancient non-dual awareness into calm workplace judgment',
    ],
    preparation: 'Headphones are recommended for the acoustic resonance demonstration.',
    image: {
      src: IMAGES.manuscriptSound,
      alt: 'Hand-hammered bronze singing bowl with wooden mallet beside traditional stacked palm-leaf manuscripts on dark teak table',
      caption: 'Traditional acoustic study pairing bronze resonance with classical Sanskrit verse.',
    },
  },
  {
    id: 'guided-qa',
    number: '04',
    timeRange: '6:10 PM – 6:30 PM',
    title: 'Live Guided Stillness and Open Q&A',
    summary:
      'Close the afternoon with a quiet twelve-minute guided sit integrating breath and sound, followed by direct answers to attendee questions submitted during registration.',
    takeaway: 'Receive the concise PDF study sheet and a seven-day starter sequence to follow from Sunday morning.',
    frameworks: [
      'Twelve-minute seated practice suitable for chairs or floor cushions',
      'Live answers on building consistency without turning stillness into a chore',
      'Next steps for continued weekly study circles',
    ],
    preparation: 'Have your preferred question ready when you fill out the registration form.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'meera',
    quote:
      'I expected lofty theory, but within two days of using the dusk transition routine from Saturday’s session, my evening screen spiral stopped and my sleep felt steadier.',
    name: 'Meera Kulkarni',
    role: 'Product Director',
    city: 'Bengaluru',
    outcome: 'Adopted a 15-minute evening routine across 6 consecutive weeks',
  },
  {
    id: 'rohan',
    quote:
      'Acharya Nair explains Sanskrit phonetics and breath cadence with rare precision. It felt like attending a university seminar inside a very peaceful room.',
    name: 'Rohan Deshmukh',
    role: 'Architect',
    city: 'Mumbai',
    outcome: 'Uses the 4-2-6 breath reset daily before client presentations',
  },
  {
    id: 'claire',
    quote:
      'Zero mysticism and zero pressure. Walking through the three energy windows helped me reorganize my deep creative work into the right hours of the morning.',
    name: 'Claire Henderson',
    role: 'Editorial Consultant',
    city: 'London',
    outcome: 'Shifted focused writing blocks to morning hours within one week',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'timing',
    question: 'When exactly is the webinar and how long does it run?',
    answer:
      'The live session begins this Saturday at 5:00 PM in your local schedule and runs for 90 minutes, ending promptly at 6:30 PM. We recommend joining five minutes early so you can settle in quietly before the opening reflection.',
  },
  {
    id: 'beginners',
    question: 'Do I need prior knowledge of Vedic texts or meditation?',
    answer:
      'Not at all. Every Sanskrit term and philosophical framework is introduced in plain English with everyday context. Both newcomers and long-time practitioners will find concrete details to apply immediately.',
  },
  {
    id: 'recording',
    question: 'Will a recording or study notes be shared afterward?',
    answer:
      'Yes. Everyone who completes the registration form receives the summary study guide with the morning rhythm blueprint and breathing cadence chart. A replay link remains available for seven days following Saturday’s live broadcast.',
  },
  {
    id: 'cost',
    question: 'Is this Saturday webinar genuinely complimentary?',
    answer:
      'Yes, there is no charge to attend the live 90-minute session or download the starter study notes. Optional deeper cohort programs are mentioned briefly at the very end for anyone wishing to continue.',
  },
  {
    id: 'preparation',
    question: 'What should I keep beside me during the session?',
    answer:
      'Bring a quiet corner, a glass of warm water, a notebook with a pen, and headphones if you want clearer acoustic detail during the sound and mantra segment. A regular dining or desk chair is completely fine for the guided practice.',
  },
];

export function getNextSaturdayAtFivePM(now: Date = new Date()): Date {
  const target = new Date(now.getTime());
  const currentDay = target.getDay(); // 0 Sun .. 6 Sat
  let daysUntilSaturday = (6 - currentDay + 7) % 7;

  target.setHours(17, 0, 0, 0);

  if (daysUntilSaturday === 0 && target.getTime() <= now.getTime()) {
    daysUntilSaturday = 7;
  }

  target.setDate(target.getDate() + daysUntilSaturday);
  return target;
}

export function getUpcomingWebinarDate(now: Date = new Date()): Date {
  const scheduled = new Date(2027, 0, 9, 17, 0, 0, 0); // Jan 9, 2027 (Saturday) 5:00 PM local time
  const sessionEndMs = scheduled.getTime() + 90 * 60 * 1000;
  if (now.getTime() <= sessionEndMs) {
    return scheduled;
  }
  return getNextSaturdayAtFivePM(now);
}

export function formatSessionDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortSessionDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function getTimezoneLabel(): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' }).formatToParts(
      new Date(),
    );
    return parts.find((part) => part.type === 'timeZoneName')?.value ?? 'Local Time';
  } catch {
    return 'Local Time';
  }
}

export function getCountdownParts(targetDate: Date, now: Date = new Date()) {
  const diff = Math.max(0, targetDate.getTime() - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isLive: diff === 0 };
}

export function generatePassId(seedName: string): string {
  const prefix = seedName
    .trim()
    .replace(/[^a-zA-Z]/g, '')
    .slice(0, 2)
    .toUpperCase()
    .padEnd(2, 'V');
  const num = Math.floor(1000 + Math.random() * 9000);
  return `VV-${prefix}${num}`;
}

function toIcsTimestamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}` +
    `${pad(date.getUTCSeconds())}Z`
  );
}

export function downloadCalendarInvite(registration: RegistrationRecord, sessionDate: Date) {
  const endDate = new Date(sessionDate.getTime() + 90 * 60 * 1000);
  const intentionObj = INTENTION_OPTIONS.find((item) => item.key === registration.intention);
  const descriptionLines = [
    `Welcome ${registration.fullName},`,
    '',
    'Your seat is reserved for the Veddic Vibe Live Webinar.',
    `Seat Reference: ${registration.passId}`,
    `Selected Focus: ${intentionObj?.label ?? 'Complete Session'}`,
    '',
    'Schedule (90 minutes):',
    '5:00 PM - Dinacharya & Circadian Clarity',
    '5:25 PM - Pranayama & Nervous System Steadiness',
    '5:45 PM - Mantra Acoustics & Upanishadic Thinking',
    '6:10 PM - Live Guided Stillness & Open Q&A',
    '',
    'Please join 5 minutes early with water, a notebook, and optional headphones.',
  ].join('\\n');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Veddic Vibe//Live Webinar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${registration.passId}@veddicvibe.org`,
    `DTSTAMP:${toIcsTimestamp(new Date())}`,
    `DTSTART:${toIcsTimestamp(sessionDate)}`,
    `DTEND:${toIcsTimestamp(endDate)}`,
    'SUMMARY:Veddic Vibe — Live Saturday Vedic Wisdom Webinar',
    `DESCRIPTION:${descriptionLines}`,
    'LOCATION:Live Online Stream (link sent to registered email)',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `veddic-vibe-saturday-webinar-${registration.passId.toLowerCase()}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
