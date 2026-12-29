import { useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Info,
  RotateCcw,
  School,
} from 'lucide-react';
import { CLASSROOM_SCENARIOS } from '../data/learningSections';

interface ScenarioCheckSectionProps {
  answers: Record<string, string>;
  onSelectAnswer: (scenarioId: string, choiceId: string) => void;
  onResetScenarios: () => void;
  onJumpToMilestone: (milestoneId: string) => void;
  onBackToDifferences: () => void;
  onGoToGlossary: () => void;
}

export function ScenarioCheckSection({
  answers,
  onSelectAnswer,
  onResetScenarios,
  onJumpToMilestone,
  onBackToDifferences,
  onGoToGlossary,
}: ScenarioCheckSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pendingChoiceId, setPendingChoiceId] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const firstRadioRef = useRef<HTMLInputElement | null>(null);

  const scenario = CLASSROOM_SCENARIOS[activeIndex];
  const submittedChoiceId = answers[scenario.id];
  const isSubmitted = Boolean(submittedChoiceId);
  const selectedChoiceId = submittedChoiceId ?? pendingChoiceId;
  const submittedChoice = scenario.choices.find((c) => c.id === submittedChoiceId);
  const bestChoice = scenario.choices.find((c) => c.isBest);

  const answeredCount = Object.keys(answers).length;
  const correctCount = CLASSROOM_SCENARIOS.filter((item) => {
    const picked = answers[item.id];
    return item.choices.find((c) => c.id === picked)?.isBest;
  }).length;

  const goToScenario = (index: number, focusTab = false) => {
    const target = CLASSROOM_SCENARIOS[index];
    setActiveIndex(index);
    setPendingChoiceId(null);
    setShowSummary(false);
    setLiveMessage(`Opened Case ${target.number} of ${CLASSROOM_SCENARIOS.length}: ${target.title}.`);
    if (focusTab) {
      requestAnimationFrame(() => {
        const nextTab = tabRefs.current[index];
        nextTab?.focus();
        nextTab?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      });
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = CLASSROOM_SCENARIOS.length;
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    } else {
      return;
    }
    event.preventDefault();
    goToScenario(nextIndex, true);
  };

  const handleSubmit = () => {
    if (!pendingChoiceId) return;
    const picked = scenario.choices.find((c) => c.id === pendingChoiceId);
    onSelectAnswer(scenario.id, pendingChoiceId);
    setLiveMessage(
      picked?.isBest
        ? 'Answer checked: you chose the strongest response. Feedback is now shown below.'
        : `Answer checked: compare your pick with option ${bestChoice?.id.toUpperCase()}. Feedback is now shown below.`
    );
  };

  const handleTryAgain = () => {
    setPendingChoiceId(null);
    onSelectAnswer(scenario.id, '');
    setLiveMessage('Answer cleared. Choose another option for this scenario.');
    requestAnimationFrame(() => {
      firstRadioRef.current?.focus();
    });
  };

  const handleResetAll = () => {
    onResetScenarios();
    setActiveIndex(0);
    setPendingChoiceId(null);
    setShowSummary(false);
    setLiveMessage('All classroom scenarios have been reset. Returned to Case 1.');
  };

  return (
    <section
      id="scenarios"
      aria-labelledby="scenarios-heading"
      className="bg-[#F8F6F1] py-10 sm:py-14"
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Step Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1E3A8A]">
              Step 3 of 3 · Check Your Learning
            </p>
            <h1
              id="scenarios-heading"
              className="mt-1 font-display text-2xl font-semibold text-[#1C1917] sm:text-4xl"
            >
              Classroom Decision Scenarios
            </h1>
            <p className="mt-2.5 text-base leading-relaxed text-[#524C44]">
              Every option below is something a real, well-meaning teacher might consider. Read each classroom situation and choose the response that best reflects the law and supports the learner.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#524C44]">
            <span className="font-medium text-[#1C1917]">
              <span className="font-mono tabular-nums">{answeredCount}</span> of{' '}
              <span className="font-mono tabular-nums">{CLASSROOM_SCENARIOS.length}</span> answered
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex min-h-[36px] items-center gap-1 font-medium text-[#524C44] underline-offset-4 hover:text-[#1C1917] hover:underline cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Start over</span>
              </button>
            )}
          </div>
        </div>

        {/* Scenario Selector Rail */}
        <div
          role="tablist"
          aria-label="Choose a classroom scenario"
          className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
        >
          {CLASSROOM_SCENARIOS.map((item, idx) => {
            const picked = answers[item.id];
            const isCorrect = Boolean(
              picked && item.choices.find((c) => c.id === picked)?.isBest
            );
            const isAnswered = Boolean(picked);
            const isCurrent = !showSummary && idx === activeIndex;

            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`scenario-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-controls={isCurrent ? `scenario-tabpanel-${item.id}` : undefined}
                tabIndex={showSummary ? (idx === 0 ? 0 : -1) : isCurrent ? 0 : -1}
                onClick={() => goToScenario(idx)}
                onKeyDown={(event) => handleTabKeyDown(event, idx)}
                className={`flex min-h-[56px] flex-col items-start justify-between rounded-md border p-3 text-left transition-colors cursor-pointer ${
                  isCurrent
                    ? 'border-[#1E3A8A] bg-[#EFF6FF]'
                    : isAnswered
                      ? isCorrect
                        ? 'border-[#166534]/50 bg-[#F0FDF4]'
                        : 'border-[#B45309]/50 bg-[#FFFBEB]'
                      : 'border-[#D9D3C7] bg-[#FFFFFF] hover:bg-[#EFECE4]/60'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1 text-xs">
                  <span className="font-mono font-medium text-[#1C1917] tabular-nums">
                    Case {item.number}
                  </span>
                  {isAnswered && (
                    <span
                      className={`text-[11px] font-semibold ${
                        isCorrect ? 'text-[#166534]' : 'text-[#92400E]'
                      }`}
                    >
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-0.5">
                          <Check className="h-3 w-3" aria-hidden="true" />
                          <span className="sr-only">Best answer chosen</span>
                        </span>
                      ) : (
                        'Reviewed'
                      )}
                    </span>
                  )}
                </div>
                <span className="mt-1 line-clamp-1 text-xs text-[#524C44]">
                  {item.gradeAndSubject.split('·')[0].trim()}
                </span>
              </button>
            );
          })}
        </div>

        {/* Summary View after completing scenarios */}
        {showSummary ? (
          <div className="mt-6 rounded-lg border border-[#D9D3C7] bg-[#FFFFFF] p-6 sm:p-8">
            <p className="text-xs font-semibold text-[#166534]">Check Complete</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1917] sm:text-3xl">
              You completed all {CLASSROOM_SCENARIOS.length} classroom scenarios
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#524C44]">
              On your saved responses, you selected the strongest legal and instructional choice on{' '}
              <strong className="font-semibold text-[#1C1917]">
                {correctCount} of {CLASSROOM_SCENARIOS.length}
              </strong>{' '}
              scenarios. Feel free to revisit any case below to compare the options or review its connected milestone.
            </p>

            <ul className="mt-6 divide-y divide-[#D9D3C7] rounded-md border border-[#D9D3C7]">
              {CLASSROOM_SCENARIOS.map((item, idx) => {
                const picked = answers[item.id];
                const isBest = Boolean(
                  picked && item.choices.find((c) => c.id === picked)?.isBest
                );
                return (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#1C1917]">
                        Case {item.number}: {item.title}
                      </p>
                      <p className="text-xs text-[#524C44]">
                        {item.focusArea}
                        <span aria-hidden="true"> · </span>
                        <span
                          className={
                            isBest
                              ? 'font-medium text-[#166534]'
                              : 'font-medium text-[#92400E]'
                          }
                        >
                          {isBest ? 'Strongest response selected' : 'Revisit feedback'}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => goToScenario(idx)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[#D9D3C7] bg-[#F8F6F1] px-3 text-xs font-semibold text-[#1C1917] hover:bg-[#EFECE4] cursor-pointer"
                    >
                      <span>Open case</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D9D3C7] bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#1C1917] hover:bg-[#EFECE4] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Retry all scenarios</span>
              </button>
              <button
                type="button"
                onClick={onGoToGlossary}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1E3A8A] px-5 py-2 text-sm font-semibold text-white hover:bg-[#172554] cursor-pointer"
              >
                <span>Open Key Terms Glossary</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          /* Active Scenario Card */
          <div
            role="tabpanel"
            id={`scenario-tabpanel-${scenario.id}`}
            aria-labelledby={`scenario-tab-${scenario.id}`}
            className="mt-6 overflow-hidden rounded-lg border border-[#D9D3C7] bg-[#FFFFFF]"
          >
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#524C44]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E3A8A]">
                  <School className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Case {scenario.number} of {CLASSROOM_SCENARIOS.length} ·{' '}
                    {scenario.gradeAndSubject}
                  </span>
                </span>
                <span>{scenario.focusArea}</span>
              </div>

              <h2 className="mt-2 font-display text-2xl font-semibold text-[#1C1917]">
                {scenario.title}
              </h2>

              <div className="mt-4 rounded-md border border-[#D9D3C7] bg-[#F8F6F1] p-5">
                <p className="text-[15px] leading-relaxed text-[#1C1917]">
                  {scenario.situation}
                </p>
              </div>

              <fieldset className="mt-6">
                <legend className="text-base font-semibold text-[#1C1917]">
                  {scenario.question}
                </legend>

                <div className="mt-4 space-y-3">
                  {scenario.choices.map((choice, choiceIdx) => {
                    const isPicked = selectedChoiceId === choice.id;
                    const showOutcome = isSubmitted;
                    const isThisCorrect = choice.isBest;

                    let cardStyle =
                      'border-[#D9D3C7] bg-[#FFFFFF] hover:bg-[#F8F6F1]';
                    if (showOutcome) {
                      if (isThisCorrect) {
                        cardStyle = 'border-[#166534] bg-[#F0FDF4]';
                      } else if (isPicked && !isThisCorrect) {
                        cardStyle = 'border-[#B45309] bg-[#FFFBEB]';
                      } else {
                        cardStyle = 'border-[#D9D3C7]/70 bg-[#F8F6F1]/50';
                      }
                    } else if (isPicked) {
                      cardStyle = 'border-[#1E3A8A] bg-[#EFF6FF]';
                    }

                    return (
                      <div key={choice.id} className={`rounded-md border p-4 transition-colors ${cardStyle}`}>
                        <label
                          className={`flex items-start gap-3 ${
                            isSubmitted ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          <input
                            ref={choiceIdx === 0 ? firstRadioRef : undefined}
                            type="radio"
                            name={`scenario-${scenario.id}`}
                            value={choice.id}
                            checked={isPicked}
                            disabled={isSubmitted}
                            onChange={() => setPendingChoiceId(choice.id)}
                            className="mt-1 h-4 w-4 shrink-0 accent-[#1E3A8A]"
                          />
                          <div className="flex-1">
                            <span className="text-sm font-medium leading-relaxed text-[#1C1917]">
                              <span className="mr-1.5 font-mono text-xs uppercase text-[#524C44]">
                                {choice.id}.
                              </span>
                              {choice.text}
                            </span>

                            {showOutcome && (isPicked || isThisCorrect) && (
                              <div className="mt-2.5 border-t border-[#D9D3C7]/80 pt-2.5 text-xs leading-relaxed text-[#1C1917]">
                                <p
                                  className={`mb-1 font-semibold ${
                                    isThisCorrect ? 'text-[#166534]' : 'text-[#92400E]'
                                  }`}
                                >
                                  {isThisCorrect
                                    ? 'Strongest choice'
                                    : 'Why another option works better'}
                                </p>
                                <p>{choice.feedback}</p>
                              </div>
                            )}
                          </div>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </fieldset>

              {/* Action / Feedback Row */}
              {!isSubmitted ? (
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    disabled={!pendingChoiceId}
                    onClick={handleSubmit}
                    className={`inline-flex min-h-[44px] items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition-colors ${
                      pendingChoiceId
                        ? 'bg-[#1E3A8A] text-white hover:bg-[#172554] cursor-pointer'
                        : 'bg-[#D9D3C7] text-[#524C44] cursor-not-allowed'
                    }`}
                  >
                    Check my decision
                  </button>
                  <p className="text-xs text-[#524C44]">
                    Pick an answer above to see teacher-friendly feedback.
                  </p>
                </div>
              ) : (
                <div className="mt-6 rounded-md border border-[#D9D3C7] bg-[#F8F6F1] p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <Info
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          submittedChoice?.isBest ? 'text-[#166534]' : 'text-[#1E3A8A]'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#1C1917]">
                          {submittedChoice?.isBest
                            ? 'Great instinct—you aligned your decision with the law and the learner.'
                            : `Good thinking—compare your pick with option ${bestChoice?.id.toUpperCase()} above.`}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#524C44]">
                          <strong className="font-semibold text-[#1C1917]">Key takeaway: </strong>
                          {scenario.bigTakeaway}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleTryAgain}
                        className="inline-flex min-h-[36px] items-center text-xs font-medium text-[#524C44] underline-offset-4 hover:text-[#1C1917] hover:underline cursor-pointer"
                      >
                        Change answer
                      </button>
                      <button
                        type="button"
                        onClick={() => onJumpToMilestone(scenario.relatedMilestoneId)}
                        className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#1E3A8A] underline-offset-4 hover:underline cursor-pointer"
                      >
                        <span>Review {scenario.relatedMilestoneLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Scenario Footer Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D9D3C7] bg-[#F8F6F1] px-6 py-3.5">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => goToScenario(activeIndex - 1)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition-colors ${
                  activeIndex === 0
                    ? 'cursor-not-allowed border-[#D9D3C7] bg-[#EFECE4]/60 text-[#524C44]/75'
                    : 'cursor-pointer border-[#D9D3C7] bg-[#FFFFFF] text-[#1C1917] hover:bg-[#EFECE4]'
                }`}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous case</span>
              </button>

              {answeredCount === CLASSROOM_SCENARIOS.length ? (
                <button
                  type="button"
                  onClick={() => {
                    setShowSummary(true);
                    setLiveMessage(`Showing summary: ${correctCount} of ${CLASSROOM_SCENARIOS.length} strongest responses selected.`);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#166534] px-5 py-2 text-sm font-semibold text-white hover:bg-[#14532D] cursor-pointer"
                >
                  <span>View summary</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={activeIndex === CLASSROOM_SCENARIOS.length - 1}
                  onClick={() => goToScenario(activeIndex + 1)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-md px-5 py-2 text-sm font-semibold transition-colors ${
                    activeIndex === CLASSROOM_SCENARIOS.length - 1
                      ? 'cursor-not-allowed bg-[#D9D3C7] text-[#524C44]'
                      : 'cursor-pointer bg-[#1E3A8A] text-white hover:bg-[#172554]'
                  }`}
                >
                  <span>Next case</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
        {/* Clear Page Navigation: Back to Step 2 / Optional Reference */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D9D3C7] pt-6">
          <button
            type="button"
            onClick={onBackToDifferences}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D9D3C7] bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#1C1917] hover:bg-[#EFECE4] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Step 2: Differences</span>
          </button>

          <button
            type="button"
            onClick={onGoToGlossary}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#1E3A8A] underline-offset-4 hover:underline cursor-pointer"
          >
            <span>Optional: Open Glossary</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
