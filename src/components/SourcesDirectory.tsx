import { ExternalLink, Landmark, MapPin } from 'lucide-react';
import type { Milestone } from '../data/milestones';

interface SourcesDirectoryProps {
  milestones: Milestone[];
}

export function SourcesDirectory({ milestones }: SourcesDirectoryProps) {
  return (
    <section
      id="sources"
      aria-labelledby="sources-heading"
      className="bg-[#FFFFFF] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#1E3A8A]">Further Reading</p>
          <h1
            id="sources-heading"
            className="mt-1 font-display text-2xl font-semibold text-[#1C1917] sm:text-3xl"
          >
            Authoritative Source Directory
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#524C44]">
            All dates, legal protections, and implementation notes on this site are grounded in official federal agencies, U.S. Supreme Court records, and the Texas Education Agency. Links open in a new tab.
          </p>
        </div>

        <div className="mt-8 divide-y divide-[#D9D3C7] border-y border-[#D9D3C7]">
          {milestones.map((milestone) => {
            const isTexas = milestone.jurisdiction === 'texas';
            return (
              <div
                key={milestone.id}
                className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 text-xs text-[#524C44]">
                    <span
                      className={`font-mono font-medium tabular-nums ${
                        isTexas ? 'text-[#166534]' : 'text-[#1E3A8A]'
                      }`}
                    >
                      {milestone.railLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      {isTexas ? (
                        <MapPin className="h-3.5 w-3.5 text-[#166534]" aria-hidden="true" />
                      ) : (
                        <Landmark className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                      )}
                      {isTexas ? 'Texas Policy' : 'Federal'}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-lg font-semibold text-[#1C1917]">
                    {milestone.fullTitle}
                  </h2>
                  <p className="mt-0.5 font-mono text-xs text-[#524C44]">
                    {milestone.legalCitation}
                  </p>
                </div>

                <ul className="space-y-3 lg:col-span-8">
                  {milestone.sources.map((source) => (
                    <li
                      key={`${milestone.id}-${source.title}`}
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
                      <p className="mt-0.5 text-xs font-medium text-[#524C44]">
                        {source.agency}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#1C1917]">
                        {source.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
