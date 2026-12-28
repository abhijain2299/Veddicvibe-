import { FormEvent, useEffect, useState } from 'react';
import { CalendarPlus, Check, Copy, Edit3 } from 'lucide-react';
import {
  downloadCalendarInvite,
  formatSessionDate,
  generatePassId,
  INTENTION_OPTIONS,
  type IntentionKey,
  type RegistrationRecord,
} from '../lib/webinar';

interface RegistrationSectionProps {
  sessionDate: Date;
  timezoneLabel: string;
  registration: RegistrationRecord | null;
  onSaveRegistration: (record: RegistrationRecord) => void;
  onClearRegistration: () => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export function RegistrationSection({
  sessionDate,
  timezoneLabel,
  registration,
  onSaveRegistration,
  onClearRegistration,
}: RegistrationSectionProps) {
  const [fullName, setFullName] = useState(registration?.fullName ?? '');
  const [email, setEmail] = useState(registration?.email ?? '');
  const [phone, setPhone] = useState(registration?.phone ?? '');
  const [intention, setIntention] = useState<IntentionKey>(registration?.intention ?? 'complete');
  const [question, setQuestion] = useState(registration?.question ?? '');
  const [errors, setErrors] = useState<FormErrors>({});
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [icsDownloaded, setIcsDownloaded] = useState(false);

  useEffect(() => {
    if (registration && editing) {
      setFullName(registration.fullName);
      setEmail(registration.email);
      setPhone(registration.phone);
      setIntention(registration.intention);
      setQuestion(registration.question);
    }
  }, [registration, editing]);

  const activeRegistration = editing ? null : registration;
  const formattedDate = formatSessionDate(sessionDate);

  const selectedIntention =
    INTENTION_OPTIONS.find((item) => item.key === (activeRegistration?.intention ?? intention)) ??
    INTENTION_OPTIONS[3];

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address for your session link.';
    }
    const digits = phone.replace(/\D/g, '');
    if (phone.trim() && digits.length < 8) {
      next.phone = 'Enter at least 8 digits, or leave this field blank.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const record: RegistrationRecord = {
      passId: registration?.passId ?? generatePassId(fullName),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      intention,
      question: question.trim(),
      registeredAt: new Date().toISOString(),
      sessionDateIso: sessionDate.toISOString(),
    };

    onSaveRegistration(record);
    setEditing(false);
    setIcsDownloaded(false);
  };

  const handleDownloadCalendar = () => {
    if (!activeRegistration) return;
    downloadCalendarInvite(activeRegistration, sessionDate);
    setIcsDownloaded(true);
  };

  const handleCopySummary = async () => {
    if (!activeRegistration) return;
    const summary = [
      `Veddic Vibe Live Webinar — Seat Confirmed (${activeRegistration.passId})`,
      `Name: ${activeRegistration.fullName}`,
      `Date: ${formattedDate}`,
      `Time: 5:00 PM – 6:30 PM (${timezoneLabel})`,
      `Focus: ${selectedIntention.label}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleNewGuest = () => {
    onClearRegistration();
    setFullName('');
    setEmail('');
    setPhone('');
    setIntention('complete');
    setQuestion('');
    setErrors({});
    setEditing(false);
    setIcsDownloaded(false);
  };

  return (
    <section
      id="register"
      aria-labelledby="register-heading"
      className="py-20 sm:py-28 bg-[#151518] text-[#F4F2EE]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left column — Value context & pre-webinar briefing preview */}
        <div className="lg:col-span-5">
          <p className="text-[13px] text-[#E39A59] font-medium mb-3">
            Saturday · 5:00 PM – 6:30 PM ({timezoneLabel})
          </p>
          <h2
            id="register-heading"
            className="font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#FFFFFF] mb-5"
          >
            Reserve your seat and unlock the study briefing.
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#C9C4BC] tracking-[0.005em] mb-10 max-w-[44ch]">
            Complete the short form to secure your complimentary spot for {formattedDate}. Immediately after submitting, you receive your seat reference, calendar invite file, and focused preparation notes.
          </p>

          <div className="border-t border-white/15 pt-7 space-y-6">
            <div>
              <h3 className="text-[14px] font-medium text-[#FFFFFF] mb-1">
                01. Live 90-Minute Session
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#B8B3AA]">
                Direct teaching on Dinacharya rhythms, breath cadence, and acoustic resonance—starting promptly at 5:00 PM.
              </p>
            </div>
            <div>
              <h3 className="text-[14px] font-medium text-[#FFFFFF] mb-1">
                02. Instant Pre-Webinar Knowledge Guide
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#B8B3AA]">
                Tailored preparation notes appear right here the moment you register so you arrive ready to absorb every chapter.
              </p>
            </div>
            <div>
              <h3 className="text-[14px] font-medium text-[#FFFFFF] mb-1">
                03. Seven-Day Replay & Worksheet
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#B8B3AA]">
                Revisit the guided 4-2-6 breathing practice and morning anchor template anytime during the following week.
              </p>
            </div>
          </div>
        </div>

        {/* Right column — Lead Form OR Confirmed Seat Pass */}
        <div className="lg:col-span-7">
          {!activeRegistration ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#FFFFFF] text-[#171614] rounded-sm p-6 sm:p-10 space-y-6"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-[#E2DED6] pb-4">
                <h3 className="font-display text-[1.75rem] font-medium leading-none text-[#171614]">
                  {editing ? 'Update your registration' : 'Registration details'}
                </h3>
                <span className="text-[13px] text-[#757067] tabular-nums whitespace-nowrap shrink-0">
                  Complimentary entry
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="lead-name"
                    className="block text-[13px] font-medium text-[#171614] mb-1.5"
                  >
                    Full name <span className="text-[#A35212]">*</span>
                  </label>
                  <input
                    id="lead-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Ananya Sharma"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 text-[15px] bg-[#F7F6F3] border rounded-sm text-[#171614] placeholder:text-[#8E8980] transition-colors focus:outline-none focus:ring-2 focus:ring-[#A35212] focus:border-[#A35212] ${
                      errors.fullName ? 'border-[#B42318]' : 'border-[#D8D3C9]'
                    }`}
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-[13px] text-[#B42318]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lead-email"
                    className="block text-[13px] font-medium text-[#171614] mb-1.5"
                  >
                    Email address <span className="text-[#A35212]">*</span>
                  </label>
                  <input
                    id="lead-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 text-[15px] bg-[#F7F6F3] border rounded-sm text-[#171614] placeholder:text-[#8E8980] transition-colors focus:outline-none focus:ring-2 focus:ring-[#A35212] focus:border-[#A35212] ${
                      errors.email ? 'border-[#B42318]' : 'border-[#D8D3C9]'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-[13px] text-[#B42318]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="lead-phone"
                  className="block text-[13px] font-medium text-[#171614] mb-1.5"
                >
                  WhatsApp or phone number{' '}
                  <span className="font-normal text-[#757067]">(optional reminder)</span>
                </label>
                <input
                  id="lead-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="+91 98200 12345"
                  className={`w-full min-h-[44px] px-3.5 py-2.5 text-[15px] bg-[#F7F6F3] border rounded-sm text-[#171614] placeholder:text-[#8E8980] transition-colors focus:outline-none focus:ring-2 focus:ring-[#A35212] focus:border-[#A35212] ${
                    errors.phone ? 'border-[#B42318]' : 'border-[#D8D3C9]'
                  }`}
                />
                {errors.phone && (
                  <p role="alert" className="mt-1.5 text-[13px] text-[#B42318]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <fieldset>
                <legend className="block text-[13px] font-medium text-[#171614] mb-2.5">
                  What draws you most to this Saturday session?
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {INTENTION_OPTIONS.map((option) => {
                    const selected = intention === option.key;
                    return (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => setIntention(option.key)}
                        aria-pressed={selected}
                        className={`text-left px-3.5 py-3 rounded-sm border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A35212] ${
                          selected
                            ? 'bg-[#EFECE6] border-[#A35212] text-[#171614]'
                            : 'bg-[#FFFFFF] border-[#E2DED6] text-[#56524B] hover:border-[#BDB6AA] hover:text-[#171614]'
                        }`}
                      >
                        <span className="block text-[14px] font-medium text-[#171614]">
                          {option.label}
                        </span>
                        <span className="block text-[12px] text-[#56524B] mt-0.5 leading-snug">
                          {option.shortNote}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="lead-question"
                  className="block text-[13px] font-medium text-[#171614] mb-1.5"
                >
                  Question for the live 6:10 PM Q&amp;A{' '}
                  <span className="font-normal text-[#757067]">(optional)</span>
                </label>
                <textarea
                  id="lead-question"
                  name="question"
                  rows={2}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="For example: How do I keep a morning routine consistent on travel days?"
                  className="w-full px-3.5 py-2.5 text-[15px] bg-[#F7F6F3] border border-[#D8D3C9] rounded-sm text-[#171614] placeholder:text-[#8E8980] resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-[#A35212] focus:border-[#A35212]"
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[46px] px-7 py-2.5 text-[15px] font-medium bg-[#A35212] text-[#FFFFFF] rounded-sm hover:bg-[#87410B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171614] focus-visible:ring-offset-2"
                >
                  {editing ? 'Save Updated Details' : 'Reserve My Saturday Seat'}
                </button>
                {editing && (
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="w-full sm:w-auto min-h-[46px] px-5 py-2.5 text-[14px] font-medium text-[#56524B] hover:text-[#171614] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <p className="text-[12px] text-[#757067] leading-relaxed">
                No spam or third-party sharing. Your seat pass is saved privately on this device so you can revisit your briefing and download the calendar reminder anytime.
              </p>
            </form>
          ) : (
            <div className="bg-[#FFFFFF] text-[#171614] rounded-sm p-6 sm:p-10 space-y-7">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2DED6] pb-5">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#A35212] mb-2">
                    <Check className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
                    Seat confirmed for Saturday
                  </p>
                  <h3 className="font-display text-[2rem] font-medium leading-[1.1] text-[#171614]">
                    Namaste, {activeRegistration.fullName}.
                  </h3>
                </div>
                <div className="text-left sm:text-right tabular-nums">
                  <p className="text-[12px] text-[#757067]">Seat reference</p>
                  <p className="font-mono text-[15px] font-medium text-[#171614]">
                    {activeRegistration.passId}
                  </p>
                </div>
              </div>

              {/* Confirmed session details strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px] border-b border-[#E2DED6] pb-6">
                <div>
                  <p className="text-[#757067] text-[12px] mb-0.5">Date &amp; time</p>
                  <p className="font-medium text-[#171614]">{formattedDate}</p>
                  <p className="text-[#56524B] tabular-nums">
                    5:00 PM – 6:30 PM ({timezoneLabel})
                  </p>
                </div>
                <div>
                  <p className="text-[#757067] text-[12px] mb-0.5">Selected track</p>
                  <p className="font-medium text-[#171614]">{selectedIntention.label}</p>
                  <p className="text-[#56524B] truncate">{activeRegistration.email}</p>
                </div>
              </div>

              {/* Unlocked pre-webinar briefing */}
              <div className="bg-[#F7F6F3] border border-[#E2DED6] rounded-sm p-5 space-y-2.5">
                <p className="text-[12px] font-medium text-[#A35212]">
                  Unlocked pre-webinar briefing
                </p>
                <h4 className="font-display text-[1.4rem] font-medium leading-snug text-[#171614]">
                  {selectedIntention.briefingTitle}
                </h4>
                <p className="text-[14px] leading-[1.65] text-[#56524B]">
                  {selectedIntention.briefingBody}
                </p>
                <p className="text-[14px] leading-[1.6] text-[#171614] pt-2 border-t border-[#E2DED6]">
                  <span className="text-[#757067]">Before Saturday: </span>
                  {selectedIntention.practiceTip}
                </p>
              </div>

              {activeRegistration.question && (
                <div className="text-[14px] text-[#56524B]">
                  <span className="text-[#757067]">Your submitted Q&amp;A prompt: </span>
                  <span className="text-[#171614]">&ldquo;{activeRegistration.question}&rdquo;</span>
                </div>
              )}

              {/* Primary actions on confirmation pass */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleDownloadCalendar}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-[14px] font-medium bg-[#171614] text-[#FFFFFF] rounded-sm hover:bg-[#A35212] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A35212]"
                >
                  <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                  {icsDownloaded ? 'Calendar Invite Saved' : 'Add to Calendar (.ics)'}
                </button>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-[14px] font-medium border border-[#D8D3C9] text-[#171614] rounded-sm hover:bg-[#F7F6F3] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A35212]"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#A35212]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  {copied ? 'Details Copied' : 'Copy Summary'}
                </button>

                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2.5 text-[14px] font-medium text-[#56524B] hover:text-[#171614] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" aria-hidden="true" />
                  Edit details
                </button>
              </div>

              <div className="pt-3 border-t border-[#E2DED6] flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#757067]">
                <span>Joining links are sent 24 hours and 30 minutes before Saturday 5:00 PM.</span>
                <button
                  type="button"
                  onClick={handleNewGuest}
                  className="text-[#171614] underline underline-offset-4 decoration-[#D8D3C9] hover:decoration-[#A35212] cursor-pointer"
                >
                  Register another guest
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
