import { ArrowRight, Check } from 'lucide-react';
import type { PageId } from './SiteHeader';

export interface LearningStepInfo {
  number: 1 | 2 | 3;
  page: PageId;
  title: string;
  subtitle: string;
  statusLabel: string;
  completed: boolean;
  inProgress: boolean;
}

interface LearningPathBarProps {
  steps: LearningStepInfo[];
  onNavigate: (page: PageId) => void;
}

export function LearningPathBar({ steps, onNavigate }: LearningPathBarProps) {
  return (
    <nav
      aria-label="Recommended learning order"
      className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8"
    >
      <div className="mb-2.5 flex items-center justify-between text-xs text-[#524C44]">
        <span className="font-medium text-[#1C1917]">Recommended learning path</span>
        <span className="hidden sm:inline">Select a step to open its dedicated page</span>
      </div>

      <ol className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-5">
        {steps.map((step, idx) => (
          <li key={step.page} className="relative flex items-stretch">
            <button
              type="button"
              onClick={() => onNavigate(step.page)}
              className={`group flex w-full items-start gap-3.5 rounded-lg border p-5 text-left transition-colors cursor-pointer ${
                step.completed
                  ? 'border-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7]/60'
                  : step.inProgress
                    ? 'border-[#1E3A8A] bg-[#FFFFFF] hover:bg-[#EFF6FF]/60'
                    : 'border-[#D9D3C7] bg-[#FFFFFF] hover:border-[#1E3A8A]/50 hover:bg-[#EFECE4]/60'
              }`}
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold tabular-nums ${
                  step.completed
                    ? 'bg-[#166534] text-white'
                    : step.inProgress
                      ? 'bg-[#1E3A8A] text-white'
                      : 'bg-[#EFECE4] text-[#1C1917]'
                }`}
              >
                {step.completed ? <Check className="h-4 w-4" strokeWidth={2.5} /> : step.number}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#524C44]">
                    Step {step.number} of 3
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      step.completed
                        ? 'text-[#166534]'
                        : step.inProgress
                          ? 'text-[#1E3A8A]'
                          : 'text-[#524C44]'
                    }`}
                  >
                    {step.statusLabel}
                  </span>
                </div>
                <p className="mt-1 font-display text-lg font-semibold text-[#1C1917] group-hover:text-[#1E3A8A] transition-colors">
                  {step.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#524C44]">
                  {step.subtitle}
                </p>
              </div>
            </button>

            {idx < steps.length - 1 && (
              <ArrowRight
                aria-hidden="true"
                className="pointer-events-none hidden md:block absolute -right-[20px] top-1/2 z-10 h-5 w-5 -translate-y-1/2 rounded-full border border-[#D9D3C7] bg-[#F8F6F1] p-0.5 text-[#524C44]"
              />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
