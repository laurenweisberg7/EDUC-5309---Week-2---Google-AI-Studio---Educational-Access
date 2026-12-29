import { useState, useMemo } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { KEY_TERMS, type Jurisdiction } from '../data/milestones';

interface GlossarySectionProps {
  onJumpToMilestone: (milestoneId: string) => void;
}

export function GlossarySection({ onJumpToMilestone }: GlossarySectionProps) {
  const [query, setQuery] = useState('');
  const [scopeFilter, setScopeFilter] = useState<'all' | Jurisdiction>('all');

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KEY_TERMS.filter((item) => {
      if (scopeFilter !== 'all' && item.scope !== scopeFilter) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.plainDefinition.toLowerCase().includes(q) ||
        item.whyTeachersCare.toLowerCase().includes(q)
      );
    });
  }, [query, scopeFilter]);

  return (
    <section
      id="glossary"
      aria-labelledby="glossary-heading"
      className="bg-[#FFFFFF] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1E3A8A]">Quick Reference</p>
            <h1
              id="glossary-heading"
              className="mt-1 font-display text-2xl font-semibold text-[#1C1917] sm:text-3xl"
            >
              Key Terms in Plain Language
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#524C44]">
              Education law is full of acronyms. Here is every major term introduced on this timeline—translated into everyday classroom language.
            </p>
          </div>

          {/* Search & Scope Filter Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <label htmlFor="glossary-search" className="sr-only">
                Search key terms
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#524C44]"
                aria-hidden="true"
              />
              <input
                id="glossary-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search terms (e.g., IEP, ELPS)..."
                className="min-h-[42px] w-full rounded-md border border-[#D9D3C7] bg-[#F8F6F1] pl-9 pr-9 text-sm text-[#1C1917] placeholder:text-[#5F584D] sm:w-64"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-[#524C44] hover:bg-[#EFECE4] hover:text-[#1C1917] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter terms by federal or Texas policy"
              className="inline-flex rounded-md border border-[#D9D3C7] bg-[#F8F6F1] p-0.5"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'federal', label: 'Federal' },
                  { id: 'texas', label: 'Texas' },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={scopeFilter === option.id}
                  onClick={() => setScopeFilter(option.id)}
                  className={`min-h-[38px] rounded px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    scopeFilter === option.id
                      ? 'bg-[#FFFFFF] text-[#1C1917] shadow-xs'
                      : 'text-[#524C44] hover:text-[#1C1917]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Result Count */}
        <p className="mt-5 text-xs text-[#524C44]" aria-live="polite" aria-atomic="true">
          Showing <span className="font-mono font-medium tabular-nums text-[#1C1917]">{filteredTerms.length}</span> of{' '}
          <span className="font-mono font-medium tabular-nums text-[#1C1917]">{KEY_TERMS.length}</span> terms
          {scopeFilter !== 'all' ? ` (${scopeFilter === 'texas' ? 'Texas' : 'Federal'} only)` : ''}
          {query.trim() ? ` matching “${query.trim()}”` : ''}.
        </p>

        {/* Terms Grid */}
        {filteredTerms.length === 0 ? (
          <div className="mt-8 rounded-md border border-[#D9D3C7] bg-[#F8F6F1] p-8 text-center">
            <p className="text-sm font-medium text-[#1C1917]">
              No terms matched “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setScopeFilter('all');
              }}
              className="mt-3 inline-flex min-h-[40px] items-center rounded-md border border-[#D9D3C7] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#1E3A8A] hover:bg-[#EFECE4] cursor-pointer"
            >
              Reset search
            </button>
          </div>
        ) : (
          <dl className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTerms.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-md border border-[#D9D3C7] bg-[#F8F6F1] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#524C44]">
                    <span className={item.scope === 'texas' ? 'font-medium text-[#166534]' : 'font-medium text-[#1E3A8A]'}>
                      {item.scope === 'texas' ? 'Texas' : 'Federal'}
                    </span>
                    <span className="font-mono tabular-nums">{item.introducedYear}</span>
                  </div>
                  <dt className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#1C1917]">
                    {item.term}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-[#1C1917]">
                    {item.plainDefinition}
                  </dd>
                  <dd className="mt-2.5 text-xs leading-relaxed text-[#524C44]">
                    <strong className="font-semibold text-[#1C1917]">Why teachers care: </strong>
                    {item.whyTeachersCare}
                  </dd>
                </div>

                <div className="mt-4 border-t border-[#D9D3C7] pt-3">
                  <button
                    type="button"
                    onClick={() => onJumpToMilestone(item.introducedInId)}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#1E3A8A] underline-offset-4 hover:underline cursor-pointer"
                  >
                    <span>See in {item.introducedYear} milestone</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
