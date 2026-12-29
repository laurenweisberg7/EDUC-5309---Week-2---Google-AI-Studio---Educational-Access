import { ArrowUpRight } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/milestones';

interface ComparisonSectionProps {
  onJumpToMilestone: (milestoneId: string) => void;
}

export function ComparisonSection({ onJumpToMilestone }: ComparisonSectionProps) {
  return (
    <div className="mt-12 border-t border-[#D9D3C7] pt-10">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#1E3A8A]">Quick Comparison Table</p>
        <h2 className="mt-1 font-display text-xl font-semibold text-[#1C1917] sm:text-2xl">
          How These Supports Fit Together Side by Side
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#524C44]">
          Scan all five frameworks in one view to compare who each supports, what record you see at school, and what it means in your daily classroom.
        </p>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-[#D9D3C7] bg-[#FFFFFF]">
        <table className="w-full min-w-[740px] border-collapse text-left text-sm">
          <caption className="sr-only">
            Comparison of Section 504, IDEA, ADA Title II and III, Texas G/T State Plan, and Revised Texas ELPS by scope, eligibility, common school plan, and everyday classroom focus.
          </caption>
          <thead>
            <tr className="border-b border-[#D9D3C7] bg-[#EFECE4]/70">
              <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-[#1C1917]">
                Law or Framework
              </th>
              <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-[#1C1917]">
                Who It Supports
              </th>
              <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-[#1C1917]">
                What You See at School
              </th>
              <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-[#1C1917]">
                Everyday Classroom Focus
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D9D3C7]">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.framework} className="align-top hover:bg-[#F8F6F1]/70 transition-colors">
                <th scope="row" className="px-5 py-4 font-normal">
                  <div className="font-display text-base font-semibold text-[#1C1917]">
                    {row.framework}
                  </div>
                  <div className="mt-0.5 text-xs text-[#524C44]">{row.scope}</div>
                  <button
                    type="button"
                    onClick={() => onJumpToMilestone(row.milestoneId)}
                    className="mt-2 inline-flex min-h-[32px] items-center gap-1 text-xs font-semibold text-[#1E3A8A] underline-offset-4 hover:underline cursor-pointer"
                  >
                    <span>Open in Timeline</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </th>
                <td className="px-5 py-4 text-sm leading-relaxed text-[#524C44]">
                  {row.whoItCovers}
                </td>
                <td className="px-5 py-4 text-sm font-medium text-[#1C1917]">
                  {row.documentYouSee}
                </td>
                <td className="px-5 py-4 text-sm leading-relaxed text-[#1C1917]">
                  {row.everydayClassroomFocus}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
