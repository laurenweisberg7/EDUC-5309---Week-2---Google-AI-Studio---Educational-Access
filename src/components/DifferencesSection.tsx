import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Landmark,
  Layers,
  MapPin,
} from 'lucide-react';
import {
  COMMON_MIX_UPS,
  CONCEPT_CARDS,
  OVERLAP_EXAMPLES,
} from '../data/learningSections';
import { ComparisonSection } from './ComparisonSection';

interface DifferencesSectionProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onJumpToMilestone: (milestoneId: string) => void;
  onBackToTimeline: () => void;
  onContinueToScenarios: () => void;
}

export function DifferencesSection({
  isCompleted,
  onToggleComplete,
  onJumpToMilestone,
  onBackToTimeline,
  onContinueToScenarios,
}: DifferencesSectionProps) {
  const [openMixUpId, setOpenMixUpId] = useState<string>(COMMON_MIX_UPS[0].id);

  return (
    <section
      id="differences"
      aria-labelledby="differences-heading"
      className="bg-[#FFFFFF] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Step Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1E3A8A]">
              Step 2 of 3 · Understand the Differences
            </p>
            <h1
              id="differences-heading"
              className="mt-1 font-display text-2xl font-semibold text-[#1C1917] sm:text-4xl"
            >
              Sorting Out Key Support Frameworks
            </h1>
            <p className="mt-2.5 text-base leading-relaxed text-[#524C44]">
              Now that you’ve walked through the timeline, let’s untangle four ideas teachers hear every week: Special Education, Section 504 (and the ADA), Language Access, and Gifted/Talented designation. Each answers a different question about a learner.
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleComplete}
            aria-pressed={isCompleted}
            className={`inline-flex min-h-[44px] items-center gap-2 self-start rounded-md border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer md:self-auto ${
              isCompleted
                ? 'border-[#166534] bg-[#ECFDF5] text-[#166534]'
                : 'border-[#D9D3C7] bg-[#F8F6F1] text-[#1C1917] hover:bg-[#EFECE4]'
            }`}
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>{isCompleted ? 'Step 2 reviewed' : 'Mark step 2 reviewed'}</span>
          </button>
        </div>

        {/* 4 Core Concept Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CONCEPT_CARDS.map((card) => {
            const isTexas = card.scope === 'texas';
            const isBoth = card.scope === 'both';

            return (
              <article
                key={card.id}
                className="flex flex-col justify-between rounded-lg border border-[#D9D3C7] bg-[#F8F6F1] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isTexas ? 'text-[#166534]' : 'text-[#1E3A8A]'
                      }`}
                    >
                      {isTexas ? (
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {isTexas
                        ? 'Texas Policy'
                        : isBoth
                          ? 'Federal & Texas'
                          : 'Federal Law'}
                    </span>
                    <span className="text-[#524C44]">{card.shortTag}</span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#1C1917]">
                    {card.label}
                  </h2>

                  <p className="mt-3 rounded-md border border-[#D9D3C7] bg-[#FFFFFF] px-4 py-3 text-sm font-medium leading-relaxed text-[#1C1917]">
                    <span className="text-[#524C44]">Core question: </span>
                    {card.coreQuestion}
                  </p>

                  <p className="mt-3.5 text-[15px] leading-relaxed text-[#524C44]">
                    {card.inPlainWords}
                  </p>

                  <div className="mt-4">
                    <p className="text-xs font-semibold text-[#1C1917]">
                      What this typically provides:
                    </p>
                    <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#1C1917]">
                      {card.whatItProvides.map((item, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              isTexas ? 'bg-[#166534]' : 'bg-[#1E3A8A]'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-4 border-t border-[#D9D3C7] pt-3 text-xs leading-relaxed text-[#524C44]">
                    <strong className="font-semibold text-[#1C1917]">Common myth: </strong>
                    {card.whatItDoesNotMean}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D9D3C7] pt-4 text-xs">
                  <div>
                    <p className="text-[#524C44]">Plan or record you’ll see</p>
                    <p className="mt-0.5 font-semibold text-[#1C1917]">{card.documentLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToMilestone(card.relatedMilestoneId)}
                    className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-[#1E3A8A] underline-offset-4 hover:underline cursor-pointer"
                  >
                    <span>Review {card.relatedMilestoneLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Common Mix-Ups Accordion */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-xl font-semibold text-[#1C1917] sm:text-2xl">
              Common Mix-Ups, Clarified
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#524C44]">
              These four questions trip up even experienced educators. Open any question for a quick, plain-English answer.
            </p>

            <div className="mt-5 divide-y divide-[#D9D3C7] rounded-lg border border-[#D9D3C7] bg-[#F8F6F1]">
              {COMMON_MIX_UPS.map((item) => {
                const isOpen = openMixUpId === item.id;
                return (
                  <div key={item.id}>
                    <h3 className="m-0">
                      <button
                        id={`mixup-button-${item.id}`}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`mixup-panel-${item.id}`}
                        onClick={() => setOpenMixUpId(isOpen ? '' : item.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#EFECE4]/60 transition-colors cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-[#1C1917]">
                          {item.question}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 shrink-0 text-[#524C44]" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 shrink-0 text-[#524C44]" aria-hidden="true" />
                        )}
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={`mixup-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`mixup-button-${item.id}`}
                        className="border-t border-[#D9D3C7] bg-[#FFFFFF] px-5 py-4 text-sm"
                      >
                        <p className="font-semibold text-[#1E3A8A]">{item.shortAnswer}</p>
                        <ul className="mt-2.5 space-y-2 leading-relaxed text-[#524C44]">
                          {item.details.map((detail, idx) => (
                            <li key={idx}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Real Students Fit More Than One Category */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#166534]">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Real Classrooms Are Complex</span>
            </div>
            <h2 className="mt-1 font-display text-xl font-semibold text-[#1C1917] sm:text-2xl">
              Can a Student Fit More Than One?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#524C44]">
              Yes! These frameworks aren’t silos—receiving one kind of support never disqualifies a student from another.
            </p>

            <div className="mt-5 space-y-3">
              {OVERLAP_EXAMPLES.map((example) => (
                <div
                  key={example.id}
                  className="rounded-md border border-[#D9D3C7] bg-[#F8F6F1] p-4"
                >
                  <p className="text-xs font-medium text-[#166534]">{example.combines}</p>
                  <h3 className="mt-0.5 font-display text-base font-semibold text-[#1C1917]">
                    {example.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#524C44]">
                    {example.description}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#1C1917]">
                    <strong className="font-semibold">Teacher move: </strong>
                    {example.teacherMove}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side-by-Side Comparison Table inside Step 2 */}
        <ComparisonSection onJumpToMilestone={onJumpToMilestone} />

        {/* Clear Page Navigation: Back to Step 1 / Continue to Step 3 */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#D9D3C7] bg-[#F8F6F1] px-6 py-5">
          <button
            type="button"
            onClick={onBackToTimeline}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D9D3C7] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#1C1917] hover:bg-[#EFECE4] transition-colors whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Step 1: Timeline</span>
          </button>

          <button
            type="button"
            onClick={onContinueToScenarios}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#172554] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Continue to Step 3: Classroom Scenarios</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
