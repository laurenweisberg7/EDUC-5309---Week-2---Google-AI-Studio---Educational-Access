import { useRef, type KeyboardEvent } from 'react';
import { Check, Landmark, MapPin } from 'lucide-react';
import type { Milestone } from '../data/milestones';

interface TimelineRailProps {
  milestones: Milestone[];
  activeId: string;
  exploredIds: string[];
  onSelect: (id: string) => void;
}

export function TimelineRail({
  milestones,
  activeId,
  exploredIds,
  onSelect,
}: TimelineRailProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % milestones.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + milestones.length) % milestones.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = milestones.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const target = milestones[nextIndex];
      onSelect(target.id);
      const nextBtn = buttonRefs.current[nextIndex];
      nextBtn?.focus();
      nextBtn?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
  };

  return (
    <div className="border-b border-[#D9D3C7] bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#524C44]">
          <p className="font-medium text-[#1C1917]">
            Choose a milestone to explore{' '}
            <span className="font-normal text-[#524C44]">
              (use Left and Right arrow keys to move along the timeline)
            </span>
          </p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Landmark className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
              <span>Federal</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#166534]" aria-hidden="true" />
              <span>Texas</span>
            </span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Chronological milestones in educational access"
          className="timeline-scroll relative flex gap-2 overflow-x-auto pb-2 lg:grid lg:grid-cols-7 lg:overflow-visible lg:pb-0"
        >
          {/* Subtle connecting horizontal spine on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute left-8 right-8 top-[26px] h-px bg-[#D9D3C7]"
          />

          {milestones.map((milestone, index) => {
            const isActive = milestone.id === activeId;
            const isExplored = exploredIds.includes(milestone.id);
            const isTexas = milestone.jurisdiction === 'texas';

            return (
              <button
                key={milestone.id}
                ref={(el) => {
                  buttonRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`tab-milestone-${milestone.id}`}
                aria-selected={isActive}
                aria-controls={`panel-milestone-${milestone.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelect(milestone.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`group relative flex min-w-[140px] flex-col items-start rounded-md border p-3 text-left transition-colors cursor-pointer lg:min-w-0 ${
                  isActive
                    ? isTexas
                      ? 'border-[#166534] bg-[#F0FDF4]'
                      : 'border-[#1E3A8A] bg-[#EFF6FF]'
                    : 'border-transparent bg-[#F8F6F1] hover:border-[#D9D3C7] hover:bg-[#EFECE4]'
                }`}
              >
                <div className="mb-1.5 flex w-full items-center justify-between gap-2">
                  <span
                    className={`font-mono text-sm font-medium tabular-nums ${
                      isActive
                        ? isTexas
                          ? 'text-[#166534]'
                          : 'text-[#1E3A8A]'
                        : 'text-[#1C1917]'
                    }`}
                  >
                    {milestone.railLabel}
                  </span>

                  <span className="inline-flex items-center gap-1">
                    {isTexas ? (
                      <MapPin
                        className="h-3.5 w-3.5 text-[#166534]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Landmark
                        className="h-3.5 w-3.5 text-[#1E3A8A]"
                        aria-hidden="true"
                      />
                    )}
                    {isExplored && (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#166534]"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="sr-only">Explored</span>
                      </>
                    )}
                  </span>
                </div>

                <span
                  className={`text-xs leading-snug font-medium ${
                    isActive ? 'text-[#1C1917]' : 'text-[#524C44] group-hover:text-[#1C1917]'
                  }`}
                >
                  {milestone.shortTitle}
                </span>

                <span className="mt-1.5 text-[11px] text-[#524C44]">
                  {isTexas ? 'Texas policy' : 'Federal'}
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums">{milestone.stepNumber}/7</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
