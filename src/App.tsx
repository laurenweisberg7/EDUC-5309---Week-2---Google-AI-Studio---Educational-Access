import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, ExternalLink, RotateCcw, Type } from 'lucide-react';
import { MILESTONES } from './data/milestones';
import { CLASSROOM_SCENARIOS } from './data/learningSections';
import { SiteHeader, type PageId } from './components/SiteHeader';
import { LearningPathBar, type LearningStepInfo } from './components/LearningPathBar';
import { TimelineRail } from './components/TimelineRail';
import { MilestoneStage } from './components/MilestoneStage';
import { DifferencesSection } from './components/DifferencesSection';
import { ScenarioCheckSection } from './components/ScenarioCheckSection';
import { GlossarySection } from './components/GlossarySection';
import { SourcesDirectory } from './components/SourcesDirectory';

const STORAGE_EXPLORED_KEY = 'access-to-learn-explored-v1';
const STORAGE_TEXT_SIZE_KEY = 'access-to-learn-text-size-v1';
const STORAGE_STEP2_KEY = 'access-to-learn-step2-reviewed-v1';
const STORAGE_SCENARIOS_KEY = 'access-to-learn-scenarios-v2';

const VALID_PAGES: PageId[] = [
  'home',
  'timeline',
  'differences',
  'scenarios',
  'glossary',
  'sources',
];

const SITE_NAME = 'Educational Access Through Time';

const PAGE_TITLES: Record<PageId, string> = {
  home: `Overview — ${SITE_NAME}`,
  timeline: `Step 1: Historical Timeline — ${SITE_NAME}`,
  differences: `Step 2: Understand Key Differences — ${SITE_NAME}`,
  scenarios: `Step 3: Classroom Scenarios — ${SITE_NAME}`,
  glossary: `Key Terms Glossary — ${SITE_NAME}`,
  sources: `Authoritative Sources — ${SITE_NAME}`,
};

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'terms') return 'glossary';
  if (hash === 'compare') return 'differences';
  return VALID_PAGES.includes(hash as PageId) ? (hash as PageId) : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [activeId, setActiveId] = useState<string>(MILESTONES[0].id);
  const [exploredIds, setExploredIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_EXPLORED_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors in restricted iframes
    }
    return [];
  });
  const [step2Reviewed, setStep2Reviewed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_STEP2_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [scenarioAnswers, setScenarioAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_SCENARIOS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return {};
  });
  const [largeText, setLargeText] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_TEXT_SIZE_KEY) === 'large';
    } catch {
      return false;
    }
  });
  const [announcement, setAnnouncement] = useState<string>('');
  const mainRef = useRef<HTMLElement | null>(null);

  const activeIndex = MILESTONES.findIndex((m) => m.id === activeId);
  const activeMilestone = MILESTONES[activeIndex] ?? MILESTONES[0];

  // Sync browser Back/Forward hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const next = getPageFromHash();
      setActivePage(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
      setAnnouncement(`Opened ${PAGE_TITLES[next].replace(` — ${SITE_NAME}`, '')} page.`);
      requestAnimationFrame(() => {
        mainRef.current?.focus({ preventScroll: true });
      });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update document title on page change
  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    document.documentElement.setAttribute('data-text-size', largeText ? 'large' : 'standard');
    try {
      window.localStorage.setItem(STORAGE_TEXT_SIZE_KEY, largeText ? 'large' : 'standard');
    } catch {
      // Ignore storage errors
    }
  }, [largeText]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_EXPLORED_KEY, JSON.stringify(exploredIds));
    } catch {
      // Ignore storage errors
    }
  }, [exploredIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_STEP2_KEY, String(step2Reviewed));
    } catch {
      // Ignore storage errors
    }
  }, [step2Reviewed]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SCENARIOS_KEY, JSON.stringify(scenarioAnswers));
    } catch {
      // Ignore storage errors
    }
  }, [scenarioAnswers]);

  const navigateToPage = (page: PageId, customAnnouncement?: string) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setAnnouncement(customAnnouncement ?? `Opened ${PAGE_TITLES[page].replace(` — ${SITE_NAME}`, '')} page.`);
    // Move keyboard/screen-reader focus smoothly to main content of new page
    requestAnimationFrame(() => {
      mainRef.current?.focus({ preventScroll: true });
    });
  };

  const markExplored = (id: string) => {
    setExploredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const selectMilestone = (id: string, openTimelinePage = false) => {
    const found = MILESTONES.find((m) => m.id === id);
    if (!found) return;
    setActiveId(id);
    const message = `Now viewing ${found.year}: ${found.fullTitle}, milestone ${found.stepNumber} of ${MILESTONES.length}.`;
    if (openTimelinePage) {
      navigateToPage('timeline', message);
    } else {
      setAnnouncement(message);
    }
  };

  const handleToggleExplored = () => {
    setExploredIds((prev) => {
      const exists = prev.includes(activeMilestone.id);
      setAnnouncement(
        exists
          ? `Unmarked ${activeMilestone.year} ${activeMilestone.shortTitle} as explored.`
          : `Marked ${activeMilestone.year} ${activeMilestone.shortTitle} as explored.`
      );
      return exists ? prev.filter((id) => id !== activeMilestone.id) : [...prev, activeMilestone.id];
    });
  };

  const handlePreviousMilestone = () => {
    if (activeIndex > 0) {
      selectMilestone(MILESTONES[activeIndex - 1].id, false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextMilestone = () => {
    markExplored(activeMilestone.id);
    if (activeIndex < MILESTONES.length - 1) {
      selectMilestone(MILESTONES[activeIndex + 1].id, false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleContinueToDifferences = () => {
    markExplored(activeMilestone.id);
    navigateToPage('differences', 'Completed timeline step. Opened Step 2: Understand Key Differences.');
  };

  const handleContinueToScenarios = () => {
    setStep2Reviewed(true);
    navigateToPage('scenarios', 'Step 2 marked complete. Opened Step 3: Classroom Decision Scenarios.');
  };

  const handleSelectScenarioAnswer = (scenarioId: string, choiceId: string) => {
    setScenarioAnswers((prev) => {
      const next = { ...prev };
      if (!choiceId) {
        delete next[scenarioId];
      } else {
        next[scenarioId] = choiceId;
      }
      return next;
    });
  };

  const handleResetScenarios = () => {
    setScenarioAnswers({});
    setAnnouncement('Classroom scenarios have been reset.');
  };

  const handleStartWalkthrough = () => {
    selectMilestone(MILESTONES[0].id, true);
  };

  const handleResetProgress = () => {
    setExploredIds([]);
    setStep2Reviewed(false);
    setScenarioAnswers({});
    setAnnouncement('All module progress has been reset.');
  };

  const exploredCount = exploredIds.length;
  const step1Done = exploredCount === MILESTONES.length;
  const scenariosDoneCount = Object.keys(scenarioAnswers).length;
  const step3Done = scenariosDoneCount === CLASSROOM_SCENARIOS.length;

  const overallDoneSteps =
    (step1Done ? 1 : 0) + (step2Reviewed ? 1 : 0) + (step3Done ? 1 : 0);

  const learningSteps: LearningStepInfo[] = [
    {
      number: 1,
      page: 'timeline',
      title: 'Explore the Timeline',
      subtitle: '7 U.S. & Texas milestones from 1964 to 2026',
      statusLabel: step1Done
        ? 'Completed'
        : exploredCount > 0
          ? `${exploredCount}/${MILESTONES.length} read`
          : 'Start here',
      completed: step1Done,
      inProgress: !step1Done,
    },
    {
      number: 2,
      page: 'differences',
      title: 'Understand Key Differences',
      subtitle: 'Special ed, Section 504, language & Texas G/T',
      statusLabel: step2Reviewed ? 'Completed' : step1Done ? 'Up next' : 'Step 2',
      completed: step2Reviewed,
      inProgress: step1Done && !step2Reviewed,
    },
    {
      number: 3,
      page: 'scenarios',
      title: 'Try Classroom Scenarios',
      subtitle: '6 real-world multiple-choice teaching decisions',
      statusLabel: step3Done
        ? 'Completed'
        : scenariosDoneCount > 0
          ? `${scenariosDoneCount}/${CLASSROOM_SCENARIOS.length} done`
          : step1Done && step2Reviewed
            ? 'Up next'
            : 'Step 3',
      completed: step3Done,
      inProgress: step1Done && step2Reviewed && !step3Done,
    },
  ];

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[#F8F6F1] text-[#1C1917]">
      {/* Accessible Skip Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Screen-reader polite announcement region */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <SiteHeader
        activePage={activePage}
        onNavigate={(page) => navigateToPage(page)}
        onStartWalkthrough={handleStartWalkthrough}
      />

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        {/* HOME / OVERVIEW PAGE */}
        {activePage === 'home' && (
          <div className="py-10 sm:py-14">
            <section
              aria-labelledby="hero-heading"
              className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-[#524C44]">
                    Module 2 · Learner Variability · U.S. &amp; Texas Context
                  </p>
                  <h1
                    id="hero-heading"
                    className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl"
                  >
                    Milestones in Educational Access
                  </h1>
                  <p className="mt-4 text-base leading-relaxed text-[#524C44]">
                    Follow a simple three-page journey to explore how U.S. and Texas classrooms became places meant for <em>every</em> learner—then compare key support frameworks and test your instincts with six realistic classroom decisions.
                  </p>
                </div>

                {/* Reading Comfort & Overall Progress Card */}
                <div className="flex flex-col gap-3 rounded-lg border border-[#D9D3C7] bg-[#FFFFFF] p-4 sm:min-w-[290px]">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-[#524C44]">Reading comfort</span>
                    <button
                      type="button"
                      onClick={() => setLargeText((prev) => !prev)}
                      aria-pressed={largeText}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        largeText
                          ? 'border-[#1E3A8A] bg-[#EFF6FF] text-[#1E3A8A]'
                          : 'border-[#D9D3C7] bg-[#F8F6F1] text-[#1C1917] hover:bg-[#EFECE4]'
                      }`}
                    >
                      <Type className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{largeText ? 'Larger text: On' : 'Larger text'}</span>
                    </button>
                  </div>

                  <div className="border-t border-[#EFECE4] pt-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#1C1917]">
                        Module progress:{' '}
                        <span className="font-mono tabular-nums">{overallDoneSteps}</span> of{' '}
                        <span className="font-mono tabular-nums">3</span> steps
                      </span>
                      {(exploredCount > 0 || step2Reviewed || scenariosDoneCount > 0) && (
                        <button
                          type="button"
                          onClick={handleResetProgress}
                          aria-label="Reset all module progress"
                          className="inline-flex items-center gap-1 text-[#524C44] underline-offset-4 hover:text-[#1C1917] hover:underline cursor-pointer"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={overallDoneSteps}
                      aria-valuemin={0}
                      aria-valuemax={3}
                      aria-label="Learning path steps completed"
                      className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EFECE4]"
                    >
                      <div
                        className="h-full rounded-full bg-[#166534] transition-all duration-300"
                        style={{ width: `${Math.round((overallDoneSteps / 3) * 100)}%` }}
                      />
                    </div>
                    {overallDoneSteps === 3 && (
                      <p className="mt-2 text-xs font-medium text-[#166534]">
                        All 3 steps complete. Revisit any page anytime.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleStartWalkthrough}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#172554] transition-colors cursor-pointer"
                >
                  <span>Start Step 1: Historical Timeline</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </section>

            <LearningPathBar steps={learningSteps} onNavigate={(page) => navigateToPage(page)} />

            {/* Optional Reference Pages */}
            <section
              aria-labelledby="reference-pages-heading"
              className="mx-auto mt-2 max-w-6xl px-4 sm:px-6 lg:px-8"
            >
              <div className="border-t border-[#D9D3C7] pt-8">
                <h2
                  id="reference-pages-heading"
                  className="text-xs font-semibold text-[#524C44]"
                >
                  Optional Reference Pages
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => navigateToPage('glossary')}
                    className="group flex items-start gap-3.5 rounded-lg border border-[#D9D3C7] bg-[#FFFFFF] p-5 text-left transition-colors hover:border-[#1E3A8A]/50 hover:bg-[#EFECE4]/50 cursor-pointer"
                  >
                    <BookOpen
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A8A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-lg font-semibold text-[#1C1917] group-hover:text-[#1E3A8A]">
                        Key Terms Glossary
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#524C44]">
                        Search plain-language definitions for IDEA, IEP, Section 504, FAPE, EEOA, ELPS, and more.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToPage('sources')}
                    className="group flex items-start gap-3.5 rounded-lg border border-[#D9D3C7] bg-[#FFFFFF] p-5 text-left transition-colors hover:border-[#1E3A8A]/50 hover:bg-[#EFECE4]/50 cursor-pointer"
                  >
                    <ExternalLink
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A8A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-lg font-semibold text-[#1C1917] group-hover:text-[#1E3A8A]">
                        Authoritative Sources
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#524C44]">
                        Verified federal agency guides, U.S. Supreme Court records, and Texas Education Agency resources.
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* PAGE 1: HISTORICAL TIMELINE */}
        {activePage === 'timeline' && (
          <section id="timeline" aria-labelledby="timeline-step-heading">
            <div className="bg-[#FFFFFF] pt-8 pb-3">
              <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-2 px-4 sm:px-6 lg:px-8">
                <div>
                  <p className="text-xs font-semibold text-[#1E3A8A]">
                    Step 1 of 3 · Historical Timeline
                  </p>
                  <h1
                    id="timeline-step-heading"
                    className="mt-1 font-display text-2xl font-semibold text-[#1C1917] sm:text-3xl"
                  >
                    Seven Milestones That Shaped Access
                  </h1>
                </div>
                <p className="text-xs text-[#524C44]">
                  <span className="font-mono tabular-nums">{exploredCount}</span> of{' '}
                  <span className="font-mono tabular-nums">{MILESTONES.length}</span> explored
                </p>
              </div>
            </div>

            <TimelineRail
              milestones={MILESTONES}
              activeId={activeMilestone.id}
              exploredIds={exploredIds}
              onSelect={(id) => selectMilestone(id, false)}
            />

            <MilestoneStage
              milestone={activeMilestone}
              totalCount={MILESTONES.length}
              isFirst={activeIndex === 0}
              isLast={activeIndex === MILESTONES.length - 1}
              isExplored={exploredIds.includes(activeMilestone.id)}
              onToggleExplored={handleToggleExplored}
              onPrevious={handlePreviousMilestone}
              onNext={handleNextMilestone}
              onContinueToDifferences={handleContinueToDifferences}
              onJumpToGlossary={() => navigateToPage('glossary')}
            />
          </section>
        )}

        {/* PAGE 2: UNDERSTAND KEY DIFFERENCES */}
        {activePage === 'differences' && (
          <DifferencesSection
            isCompleted={step2Reviewed}
            onToggleComplete={() => {
              setStep2Reviewed((prev) => {
                setAnnouncement(
                  prev ? 'Step 2 unmarked as reviewed.' : 'Step 2 marked as reviewed.'
                );
                return !prev;
              });
            }}
            onJumpToMilestone={(id) => selectMilestone(id, true)}
            onBackToTimeline={() => navigateToPage('timeline')}
            onContinueToScenarios={handleContinueToScenarios}
          />
        )}

        {/* PAGE 3: CLASSROOM SCENARIOS */}
        {activePage === 'scenarios' && (
          <ScenarioCheckSection
            answers={scenarioAnswers}
            onSelectAnswer={handleSelectScenarioAnswer}
            onResetScenarios={handleResetScenarios}
            onJumpToMilestone={(id) => selectMilestone(id, true)}
            onBackToDifferences={() => navigateToPage('differences')}
            onGoToGlossary={() => navigateToPage('glossary')}
          />
        )}

        {/* REFERENCE PAGE: GLOSSARY */}
        {activePage === 'glossary' && (
          <GlossarySection onJumpToMilestone={(id) => selectMilestone(id, true)} />
        )}

        {/* REFERENCE PAGE: AUTHORITATIVE SOURCES */}
        {activePage === 'sources' && <SourcesDirectory milestones={MILESTONES} />}
      </main>

      <footer className="border-t border-[#D9D3C7] bg-[#F8F6F1] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-[#524C44] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-sm font-semibold text-[#1C1917]">Educational Access Through Time</p>
            <p className="mt-0.5">
              Module 2: Learner Variability · Built for graduate education students and K–12 teachers.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigateToPage('home')}
              className="font-medium text-[#1E3A8A] underline-offset-4 hover:underline cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => navigateToPage('glossary')}
              className="font-medium text-[#1E3A8A] underline-offset-4 hover:underline cursor-pointer"
            >
              Glossary
            </button>
            <button
              type="button"
              onClick={() => navigateToPage('sources')}
              className="font-medium text-[#1E3A8A] underline-offset-4 hover:underline cursor-pointer"
            >
              Sources
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
