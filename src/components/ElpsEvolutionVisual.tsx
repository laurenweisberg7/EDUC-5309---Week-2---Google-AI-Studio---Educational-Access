import { useState } from 'react';

interface LevelInfo {
  name: string;
  stage: string;
  classroomLook: {
    'K-3': string;
    '4-12': string;
  };
  teacherMove: string;
  barWidth: number;
}

const NEW_LEVELS: LevelInfo[] = [
  {
    name: 'Pre-Production',
    stage: 'Level 1 · New in 2026',
    classroomLook: {
      'K-3': 'Listens carefully, points to pictures, uses gestures or single words to show understanding.',
      '4-12': 'Absorbs key ideas through visuals, diagrams, and modeling while building early confidence to speak.',
    },
    teacherMove: 'Pair speech with gestures, pictures, and home-language cognates. Let students show learning without forcing long speeches.',
    barWidth: 20,
  },
  {
    name: 'Beginning',
    stage: 'Level 2',
    classroomLook: {
      'K-3': 'Uses familiar everyday words and short memorized phrases with visual support.',
      '4-12': 'Shares basic ideas in short phrases or simple sentences using word banks and anchors.',
    },
    teacherMove: 'Offer simple sentence starters, labeled diagrams, and extra wait time before calling on students.',
    barWidth: 40,
  },
  {
    name: 'Intermediate',
    stage: 'Level 3',
    classroomLook: {
      'K-3': 'Participates in simple classroom conversations and writes short connected thoughts.',
      '4-12': 'Handles everyday topics well, though unfamiliar academic vocabulary in math or science takes support.',
    },
    teacherMove: 'Pre-teach subject words before reading and encourage structured partner talk before writing.',
    barWidth: 60,
  },
  {
    name: 'High Intermediate',
    stage: 'Level 4 · New in 2026',
    classroomLook: {
      'K-3': 'Explains stories and class tasks clearly with occasional grammar or word-choice slips.',
      '4-12': 'Reasons through grade-level readings and discussions, polishing tone and complex academic phrasing.',
    },
    teacherMove: 'Push deeper academic reasoning—like comparing evidence or explaining “why”—while giving gentle language feedback.',
    barWidth: 80,
  },
  {
    name: 'Advanced',
    stage: 'Level 5',
    classroomLook: {
      'K-3': 'Communicates confidently across grade-level listening, speaking, reading, and writing tasks.',
      '4-12': 'Uses grade-level academic English flexibly across ELAR, Math, Science, and Social Studies.',
    },
    teacherMove: 'Keep celebrating bilingual strengths while inviting nuanced debate, research, and varied writing styles.',
    barWidth: 100,
  },
];

const LEGACY_LEVELS = ['Beginning', 'Intermediate', 'Advanced', 'Advanced High'];
const SUBJECTS = ['General', 'ELAR', 'Mathematics', 'Science', 'Social Studies'];

export function ElpsEvolutionVisual() {
  const [gradeBand, setGradeBand] = useState<'K-3' | '4-12'>('4-12');
  const [selectedLevelIdx, setSelectedLevelIdx] = useState<number>(0);
  const current = NEW_LEVELS[selectedLevelIdx];

  return (
    <div className="flex h-full flex-col justify-between rounded-md border border-[#D9D3C7] bg-[#F8F6F1] p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D9D3C7] pb-4">
          <div>
            <p className="text-xs font-medium text-[#166534]">
              Texas Administrative Code Update
            </p>
            <h3 className="font-display text-lg font-semibold text-[#1C1917]">
              From 4 Legacy Levels to 5 Clearer Levels
            </h3>
          </div>

          <div
            role="group"
            aria-label="Choose ELPS grade band"
            className="inline-flex rounded-md border border-[#D9D3C7] bg-[#FFFFFF] p-0.5"
          >
            {(['K-3', '4-12'] as const).map((band) => (
              <button
                key={band}
                type="button"
                onClick={() => setGradeBand(band)}
                aria-pressed={gradeBand === band}
                className={`min-h-[36px] rounded px-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  gradeBand === band
                    ? 'bg-[#166534] text-white'
                    : 'text-[#524C44] hover:text-[#1C1917]'
                }`}
              >
                {band === 'K-3' ? 'Grades K–3 (§120.20)' : 'Grades 4–12 (§120.21)'}
              </button>
            ))}
          </div>
        </div>

        {/* Legacy row for quick side-by-side comparison */}
        <div className="mt-4">
          <p className="mb-1.5 text-xs text-[#524C44]">
            Legacy ELPS (19 TAC §74.4 · K–12 combined · 4 levels)
          </p>
          <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
            {LEGACY_LEVELS.map((label) => (
              <div
                key={label}
                className="rounded border border-[#D9D3C7] bg-[#EFECE4] px-2 py-1.5 text-center text-[11px] font-medium text-[#524C44]"
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Revised 5 Levels */}
        <div className="mt-5">
          <p className="mb-2 text-xs font-medium text-[#1C1917]">
            Revised ELPS (2026–27 implementation · select a level to see what it looks like):
          </p>
          <ul className="space-y-2" aria-label="Five revised Texas ELPS proficiency levels">
            {NEW_LEVELS.map((level, idx) => {
              const isSelected = idx === selectedLevelIdx;
              const isNew = idx === 0 || idx === 3;
              return (
                <li key={level.name}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedLevelIdx(idx)}
                    className={`flex w-full items-center gap-3 rounded-md border px-3 py-2 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#166534] bg-[#FFFFFF]'
                        : 'border-[#D9D3C7]/80 bg-[#FFFFFF]/60 hover:bg-[#FFFFFF]'
                    }`}
                  >
                    <span className="w-28 shrink-0 text-xs font-semibold text-[#1C1917] sm:w-36">
                      {level.name}
                    </span>
                    <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#EFECE4]" aria-hidden="true">
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${
                          isSelected ? 'bg-[#166534]' : isNew ? 'bg-[#1E3A8A]/70' : 'bg-[#64748B]/55'
                        }`}
                        style={{ width: `${level.barWidth}%` }}
                      />
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-[#524C44] tabular-nums">
                      L{idx + 1}
                      {isNew ? ' *' : ''}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-1.5 text-[11px] text-[#524C44]">
            * Newly added stage in the revised Chapter 120 descriptors.
          </p>
        </div>
      </div>

      {/* Selected Level Explanation */}
      <div
        aria-live="polite"
        className="mt-5 rounded-md border border-[#D9D3C7] bg-[#FFFFFF] p-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-semibold text-[#166534]">
            {current.name} — {gradeBand === 'K-3' ? 'Grades K–3' : 'Grades 4–12'}
          </p>
          <span className="text-xs text-[#524C44]">{current.stage}</span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[#1C1917]">
          {current.classroomLook[gradeBand]}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-[#524C44]">
          <strong className="font-semibold text-[#1C1917]">Teacher move: </strong>
          {current.teacherMove}
        </p>
        <p className="mt-3 border-t border-[#EFECE4] pt-2.5 text-[11px] text-[#524C44]">
          Subject-specific PLDs: {SUBJECTS.join(' · ')}
        </p>
      </div>
    </div>
  );
}
