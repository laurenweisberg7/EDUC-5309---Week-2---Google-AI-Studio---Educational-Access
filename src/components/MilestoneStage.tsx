import { useState, useEffect, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ExternalLink,
  ImageOff,
  Landmark,
  Lightbulb,
  MapPin,
  School,
} from 'lucide-react';
import { KEY_TERMS_MAP, type Milestone } from '../data/milestones';
import { ElpsEvolutionVisual } from './ElpsEvolutionVisual';

type StageTab = 'why' | 'classroom' | 'terms' | 'sources';

const TABS: { id: StageTab; label: string }[] = [
  { id: 'why', label: 'Why It Matters' },
  { id: 'classroom', label: 'In Your Classroom' },
  { id: 'terms', label: 'Key Terms' },
  { id: 'sources', label: 'Sources' },
];

interface MilestoneStageProps {
  milestone: Milestone;
  totalCount: number;
  isFirst: boolean;
  isLast: boolean;
  isExplored: boolean;
  onToggleExplored: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onContinueToDifferences: () => void;
  onJumpToGlossary: () => void;
}

export function MilestoneStage({
  milestone,
  totalCount,
  isFirst,
  isLast,
  isExplored,
  onToggleExplored,
  onPrevious,
  onNext,
  onContinueToDifferences,
  onJumpToGlossary,
}: MilestoneStageProps) {
  const [activeTab, setActiveTab] = useState<StageTab>('why');
  const [imageError, setImageError] = useState(false);

  // Reset image fallback state when switching milestones
  useEffect(() => {
    setImageError(false);
    setActiveTab('why');
  }, [milestone.id]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') nextIdx = (index + 1) % TABS.length;
    if (event.key === 'ArrowLeft') nextIdx = (index - 1 + TABS.length) % TABS.length;
    if (event.key === 'Home') nextIdx = 0;
    if (event.key === 'End') nextIdx = TABS.length - 1;
    if (nextIdx !== null) {
      event.preventDefault();
      setActiveTab(TABS[nextIdx].id);
      const nextBtn = document.getElementById(`stage-tab-${TABS[nextIdx].id}`);
      nextBtn?.focus();
    }
  };

  const isTexas = milestone.jurisdiction === 'texas';
  const accentText = isTexas ? 'text-[#166534]' : 'text-[#1E3A8A]';
  const accentBorder = isTexas ? 'border-[#166534]' : 'border-[#1E3A8A]';
  const accentBg = isTexas ? 'bg-[#166534] hover:bg-[#14532D]' : 'bg-[#1E3A8A] hover:bg-[#172554]';

  const terms = milestone.keyTermIds
    .map((id) => KEY_TERMS_MAP[id])
    .filter(Boolean);

  return (
    <article
      id={`panel-milestone-${milestone.id}`}
      role="tabpanel"
      aria-labelledby={`tab-milestone-${milestone.id}`}
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="overflow-hidden rounded-lg border border-[#D9D3C7] bg-[#FFFFFF]">
        {/* Main two-column balanced exhibition layout */}
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left Column: Editorial Illustration OR Interactive ELPS Graphic */}
          <div className="flex flex-col border-b border-[#D9D3C7] bg-[#F8F6F1] p-4 sm:p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
            <figure className="flex flex-1 flex-col">
              {milestone.isInteractiveGraphic ? (
                <ElpsEvolutionVisual />
              ) : (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-[#D9D3C7] bg-[#EFECE4]">
                  {!imageError && milestone.imageUrl ? (
                    <img
                      src={milestone.imageUrl}
                      alt={milestone.imageAlt || milestone.fullTitle}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className={`h-full w-full object-cover ${milestone.imageClassName || ''}`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#524C44]">
                      <ImageOff className="mb-2 h-8 w-8" aria-hidden="true" />
                      <p className="font-display text-lg font-semibold text-[#1C1917]">
                        {milestone.year} · {milestone.shortTitle}
                      </p>
                      <p className="mt-1 text-xs">Editorial illustration preview unavailable.</p>
                    </div>
                  )}
                </div>
              )}

              <figcaption className="mt-3 text-xs leading-relaxed text-[#524C44]">
                {milestone.figureCaption}
              </figcaption>
            </figure>

            {/* Quiet citation block anchored under the visual */}
            <dl className="mt-5 grid grid-cols-1 gap-2 border-t border-[#D9D3C7] pt-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-[#524C44]">Issued by</dt>
                <dd className="mt-0.5 font-medium text-[#1C1917]">{milestone.authority}</dd>
              </div>
              <div>
                <dt className="text-[#524C44]">Legal reference</dt>
                <dd className="mt-0.5 font-mono text-[#1C1917]">{milestone.legalCitation}</dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Narrative & Interactive Explorer */}
          <div className="flex flex-col p-5 sm:p-8 lg:col-span-7">
            {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#524C44]">
              <span className={`font-mono text-sm font-medium tabular-nums ${accentText}`}>
                {milestone.year}
              </span>
              <span aria-hidden="true">·</span>
              <span className={`inline-flex items-center gap-1 ${accentText}`}>
                {isTexas ? (
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {milestone.jurisdictionLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Milestone {milestone.stepNumber} of {totalCount}
              </span>
            </div>

            {/* Title & Plain-Language Hook */}
            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-[#1C1917] sm:text-3xl">
              {milestone.fullTitle}
            </h2>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#1C1917]">
              {milestone.oneLineHook}
            </p>

            {/* Conversational Summary */}
            <div className="mt-4 max-w-prose space-y-2.5 text-[15px] leading-relaxed text-[#524C44]">
              {milestone.plainSummary.map((sentence, idx) => (
                <p key={idx}>{sentence}</p>
              ))}
            </div>

            {/* Optional 1987 vs 1990 (or Adoption vs Implementation) Clarity Callout */}
            {milestone.historicalDistinction && (
              <div className="mt-6 rounded-md border border-[#D9D3C7] bg-[#F8F6F1] p-4 sm:p-5">
                <h3 className="font-display text-base font-semibold text-[#1C1917]">
                  {milestone.historicalDistinction.heading}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#524C44]">
                  {milestone.historicalDistinction.intro}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {milestone.historicalDistinction.items.map((item) => (
                    <div
                      key={item.year}
                      className="rounded border border-[#D9D3C7] bg-[#FFFFFF] p-3.5"
                    >
                      <p className="font-mono text-xs font-medium text-[#166534] tabular-nums">
                        {item.year}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#1C1917]">{item.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#524C44]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Inner Exploration Tabs */}
            <div className="mt-6 border-b border-[#D9D3C7]">
              <div
                role="tablist"
                aria-label={`Explore details for ${milestone.shortTitle}`}
                className="-mb-px flex gap-1 overflow-x-auto"
              >
                {TABS.map((tab, idx) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`stage-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`stage-panel-${tab.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`min-h-[44px] border-b-2 px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? `${accentBorder} ${accentText}`
                          : 'border-transparent text-[#524C44] hover:border-[#D9D3C7] hover:text-[#1C1917]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Panel Content */}
            <div className="mt-5 flex-1">
              {activeTab === 'why' && (
                <div
                  id="stage-panel-why"
                  role="tabpanel"
                  aria-labelledby="stage-tab-why"
                  className="space-y-5"
                >
                  {/* Before & After Comparison */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-md border border-[#D9D3C7] bg-[#F8F6F1] p-4">
                      <p className="text-xs font-semibold text-[#524C44]">Before</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#1C1917]">
                        {milestone.beforeAndAfter.before}
                      </p>
                    </div>
                    <div className="rounded-md border border-[#D9D3C7] bg-[#FFFFFF] p-4">
                      <p className={`text-xs font-semibold ${accentText}`}>What Changed</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#1C1917]">
                        {milestone.beforeAndAfter.after}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#1C1917]">
                    {milestone.whyItMatters.map((point, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            isTexas ? 'bg-[#166534]' : 'bg-[#1E3A8A]'
                          }`}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'classroom' && (
                <div
                  id="stage-panel-classroom"
                  role="tabpanel"
                  aria-labelledby="stage-tab-classroom"
                  className="space-y-4"
                >
                  <div className="rounded-md border border-[#D9D3C7] bg-[#F8F6F1] p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#524C44]">
                      <School className="h-4 w-4 text-[#1E3A8A]" aria-hidden="true" />
                      <span>Picture This · {milestone.classroom.setting}</span>
                    </div>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#1C1917]">
                      {milestone.classroom.situation}
                    </p>
                    <p className="mt-3 border-t border-[#D9D3C7] pt-3 text-sm leading-relaxed text-[#524C44]">
                      <strong className="font-semibold text-[#1C1917]">How this milestone helps: </strong>
                      {milestone.classroom.howLawHelps}
                    </p>
                  </div>

                  <div className="rounded-md border border-[#D9D3C7] bg-[#FFFFFF] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#166534]">
                      <Lightbulb className="h-4 w-4" aria-hidden="true" />
                      <span>Practical Takeaway for Teachers</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#1C1917]">
                      {milestone.classroom.teacherTakeaway}
                    </p>
                  </div>

                  <div className="pt-1 text-xs leading-relaxed text-[#524C44]">
                    <strong className="font-semibold text-[#1C1917]">Pause and reflect: </strong>
                    {milestone.reflectionPrompt}
                  </div>
                </div>
              )}

              {activeTab === 'terms' && (
                <div
                  id="stage-panel-terms"
                  role="tabpanel"
                  aria-labelledby="stage-tab-terms"
                  className="space-y-3"
                >
                  {terms.map((term) => (
                    <div
                      key={term.id}
                      className="rounded-md border border-[#D9D3C7] bg-[#F8F6F1] p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#1C1917]">{term.term}</h3>
                        <span className="font-mono text-xs text-[#524C44] tabular-nums">
                          Introduced {term.introducedYear}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#1C1917]">
                        {term.plainDefinition}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#524C44]">
                        <strong className="font-semibold text-[#1C1917]">In practice: </strong>
                        {term.whyTeachersCare}
                      </p>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={onJumpToGlossary}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#1E3A8A] underline-offset-4 hover:underline cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open full Key Terms glossary</span>
                  </button>
                </div>
              )}

              {activeTab === 'sources' && (
                <div
                  id="stage-panel-sources"
                  role="tabpanel"
                  aria-labelledby="stage-tab-sources"
                  className="space-y-3"
                >
                  <p className="text-xs leading-relaxed text-[#524C44]">
                    Want to read further? Every historical fact in this milestone was checked against the authoritative sources below. Links open in a new tab.
                  </p>
                  <ul className="space-y-3">
                    {milestone.sources.map((source) => (
                      <li
                        key={source.title}
                        className="rounded-md border border-[#D9D3C7] bg-[#F8F6F1] p-4"
                      >
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${source.title} from ${source.agency} (opens in a new tab)`}
                          className="group inline-flex items-start gap-2 text-sm font-semibold text-[#1E3A8A] hover:underline"
                        >
                          <span>{source.title}</span>
                          <ExternalLink
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                        <p className="mt-0.5 text-xs font-medium text-[#524C44]">{source.agency}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#1C1917]">
                          {source.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Guided Chronological Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D9D3C7] bg-[#F8F6F1] px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onPrevious}
            disabled={isFirst}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
              isFirst
                ? 'cursor-not-allowed border-[#D9D3C7] bg-[#EFECE4]/60 text-[#524C44]/75'
                : 'cursor-pointer border-[#D9D3C7] bg-[#FFFFFF] text-[#1C1917] hover:bg-[#EFECE4]'
            }`}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={onToggleExplored}
            aria-pressed={isExplored}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              isExplored
                ? 'border-[#166534] bg-[#ECFDF5] text-[#166534]'
                : 'border-[#D9D3C7] bg-[#FFFFFF] text-[#1C1917] hover:bg-[#EFECE4]'
            }`}
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>{isExplored ? 'Explored' : 'Mark as explored'}</span>
          </button>

          <button
            type="button"
            onClick={isLast ? onContinueToDifferences : onNext}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer text-white ${accentBg}`}
          >
            <span>{isLast ? 'Continue to Step 2: Differences' : 'Next Milestone'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
