import { useState } from 'react';
import { CURRICULUM_CHAPTERS } from '../lib/webinar';
import { ResilientImage } from './ResilientImage';

type ViewMode = 'overview' | 'frameworks' | 'prepare';

const VIEW_TABS: Array<{ key: ViewMode; label: string }> = [
  { key: 'overview', label: 'Session Overview' },
  { key: 'frameworks', label: 'Key Frameworks' },
  { key: 'prepare', label: 'How to Prepare' },
];

export function CurriculumSection() {
  const [viewMode, setViewMode] = useState<ViewMode>('overview');

  const first = CURRICULUM_CHAPTERS[0];
  const second = CURRICULUM_CHAPTERS[1];
  const third = CURRICULUM_CHAPTERS[2];
  const fourth = CURRICULUM_CHAPTERS[3];

  return (
    <section
      id="curriculum"
      aria-labelledby="curriculum-heading"
      className="py-20 sm:py-28 border-t border-[#E2DED6]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section header and interactive view selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-[13px] text-[#A35212] font-medium mb-3">
              Saturday Agenda · 5:00 PM – 6:30 PM
            </p>
            <h2
              id="curriculum-heading"
              className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#171614]"
            >
              Ninety structured minutes, from daily rhythm to quiet stillness.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Curriculum detail view"
            className="inline-flex items-center p-1 bg-[#EFECE6] rounded-sm self-start lg:self-auto shrink-0"
          >
            {VIEW_TABS.map((tab) => {
              const active = viewMode === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setViewMode(tab.key)}
                  className={`whitespace-nowrap shrink-0 min-h-[38px] px-3.5 sm:px-4 py-1.5 text-[13px] font-medium rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A35212] ${
                    active
                      ? 'bg-[#FFFFFF] text-[#171614] shadow-xs'
                      : 'text-[#56524B] hover:text-[#171614]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial grid (2 + 1 rhythm, no cloned icon triad) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Chapter 01 — Featured wide editorial block */}
          <article className="lg:col-span-7 bg-[#FFFFFF] border border-[#E2DED6] rounded-sm overflow-hidden flex flex-col">
            {first.image && (
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAE5DC]">
                <ResilientImage
                  src={first.image.src}
                  alt={first.image.alt}
                  fallbackLabel={first.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            )}
            <div className="p-6 sm:p-8 flex-1 flex flex-col">
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#757067] tabular-nums mb-3">
                <span className="font-medium text-[#A35212]">{first.number}.</span>
                <span aria-hidden="true">·</span>
                <span>{first.timeRange}</span>
              </div>
              <h3 className="font-display text-[1.75rem] font-medium leading-[1.15] text-[#171614] mb-3">
                {first.title}
              </h3>

              {viewMode === 'overview' && (
                <>
                  <p className="text-[15px] leading-[1.68] text-[#56524B] mb-6 max-w-[60ch]">
                    {first.summary}
                  </p>
                  <p className="mt-auto pt-4 border-t border-[#E2DED6] text-[14px] text-[#171614]">
                    <span className="text-[#757067]">Key takeaway: </span>
                    {first.takeaway}
                  </p>
                </>
              )}

              {viewMode === 'frameworks' && (
                <ul className="space-y-2.5 text-[15px] leading-[1.6] text-[#56524B] mt-1">
                  {first.frameworks.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="font-mono text-[12px] text-[#A35212] mt-1 shrink-0"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {viewMode === 'prepare' && (
                <div className="mt-1 space-y-4">
                  <p className="text-[15px] leading-[1.68] text-[#56524B]">
                    {first.preparation}
                  </p>
                  <p className="pt-4 border-t border-[#E2DED6] text-[14px] text-[#757067]">
                    {first.image?.caption}
                  </p>
                </div>
              )}
            </div>
          </article>

          {/* Chapter 02 — Vertical typographic block */}
          <article className="lg:col-span-5 bg-[#151518] text-[#F4F2EE] border border-[#151518] rounded-sm p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#B8B3AA] tabular-nums mb-4">
                <span className="font-medium text-[#E39A59]">{second.number}.</span>
                <span aria-hidden="true">·</span>
                <span>{second.timeRange}</span>
              </div>
              <h3 className="font-display text-[1.9rem] font-medium leading-[1.12] tracking-[-0.01em] text-[#FFFFFF] mb-4">
                {second.title}
              </h3>

              {viewMode === 'overview' && (
                <p className="text-[15px] leading-[1.7] text-[#C9C4BC] tracking-[0.005em]">
                  {second.summary}
                </p>
              )}

              {viewMode === 'frameworks' && (
                <ul className="space-y-3 text-[15px] leading-[1.6] text-[#D7D2CA] tracking-[0.005em]">
                  {second.frameworks.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span aria-hidden="true" className="font-mono text-[12px] text-[#E39A59] mt-1 shrink-0">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {viewMode === 'prepare' && (
                <p className="text-[15px] leading-[1.7] text-[#D7D2CA] tracking-[0.005em]">
                  {second.preparation}
                </p>
              )}
            </div>

            <div className="mt-10 pt-6 border-t border-white/15">
              <p className="text-[13px] text-[#B8B3AA] mb-2">Guided breathing ratio preview</p>
              <div className="grid grid-cols-3 gap-4 tabular-nums">
                <div>
                  <p className="font-display text-[2rem] leading-none text-[#FFFFFF]">4s</p>
                  <p className="text-[12px] text-[#B8B3AA] mt-1">Inhale</p>
                </div>
                <div>
                  <p className="font-display text-[2rem] leading-none text-[#FFFFFF]">2s</p>
                  <p className="text-[12px] text-[#B8B3AA] mt-1">Pause</p>
                </div>
                <div>
                  <p className="font-display text-[2rem] leading-none text-[#E39A59]">6s</p>
                  <p className="text-[12px] text-[#B8B3AA] mt-1">Exhale</p>
                </div>
              </div>
              <p className="text-[14px] text-[#D7D2CA] mt-5 leading-[1.55]">
                {second.takeaway}
              </p>
            </div>
          </article>

          {/* Chapter 04 — Clean typographic card left (asymmetric flip) */}
          <article className="lg:col-span-5 bg-[#EFECE6] border border-[#E2DED6] rounded-sm p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#56524B] tabular-nums mb-4">
                <span className="font-medium text-[#A35212]">{fourth.number}.</span>
                <span aria-hidden="true">·</span>
                <span>{fourth.timeRange}</span>
              </div>
              <h3 className="font-display text-[1.75rem] font-medium leading-[1.15] text-[#171614] mb-4">
                {fourth.title}
              </h3>

              {viewMode === 'overview' && (
                <p className="text-[15px] leading-[1.68] text-[#56524B]">
                  {fourth.summary}
                </p>
              )}

              {viewMode === 'frameworks' && (
                <ul className="space-y-2.5 text-[15px] leading-[1.6] text-[#56524B]">
                  {fourth.frameworks.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span aria-hidden="true" className="font-mono text-[12px] text-[#A35212] mt-1 shrink-0">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {viewMode === 'prepare' && (
                <p className="text-[15px] leading-[1.68] text-[#56524B]">
                  {fourth.preparation}
                </p>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-[#D8D3C9]">
              <p className="text-[14px] text-[#171614]">
                <span className="text-[#56524B]">Included free: </span>
                {fourth.takeaway}
              </p>
            </div>
          </article>

          {/* Chapter 03 — Wide editorial card with singing bowl photograph */}
          <article className="lg:col-span-7 bg-[#FFFFFF] border border-[#E2DED6] rounded-sm overflow-hidden flex flex-col">
            {third.image && (
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAE5DC]">
                <ResilientImage
                  src={third.image.src}
                  alt={third.image.alt}
                  fallbackLabel={third.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            )}
            <div className="p-6 sm:p-8 flex-1 flex flex-col">
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#757067] tabular-nums mb-3">
                <span className="font-medium text-[#A35212]">{third.number}.</span>
                <span aria-hidden="true">·</span>
                <span>{third.timeRange}</span>
              </div>
              <h3 className="font-display text-[1.75rem] font-medium leading-[1.15] text-[#171614] mb-3">
                {third.title}
              </h3>

              {viewMode === 'overview' && (
                <>
                  <p className="text-[15px] leading-[1.68] text-[#56524B] mb-6 max-w-[60ch]">
                    {third.summary}
                  </p>
                  <p className="mt-auto pt-4 border-t border-[#E2DED6] text-[14px] text-[#171614]">
                    <span className="text-[#757067]">Key takeaway: </span>
                    {third.takeaway}
                  </p>
                </>
              )}

              {viewMode === 'frameworks' && (
                <ul className="space-y-2.5 text-[15px] leading-[1.6] text-[#56524B] mt-1">
                  {third.frameworks.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span aria-hidden="true" className="font-mono text-[12px] text-[#A35212] mt-1 shrink-0">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {viewMode === 'prepare' && (
                <div className="mt-1 space-y-4">
                  <p className="text-[15px] leading-[1.68] text-[#56524B]">
                    {third.preparation}
                  </p>
                  <p className="pt-4 border-t border-[#E2DED6] text-[14px] text-[#757067]">
                    {third.image?.caption}
                  </p>
                </div>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
