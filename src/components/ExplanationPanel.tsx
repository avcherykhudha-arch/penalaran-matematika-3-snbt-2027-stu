import { BookOpen, ChevronDown, ChevronUp, KeyRound, Lightbulb, Zap, CheckCircle2, XCircle } from 'lucide-react';
import type { StimulusGroup } from '../types/quiz';
import { NarratorBar } from './NarratorBar';

interface ExplanationPanelProps {
  group: StimulusGroup;
  isOpen: boolean;
  onToggle: () => void;
}

export function ExplanationPanel({ group, isOpen, onToggle }: ExplanationPanelProps) {
  return (
    <section
      aria-label={`Pembahasan ${group.code}`}
      className="mt-8 rounded-2xl border border-teal-200/90 bg-white shadow-sm overflow-hidden"
    >
      {/* Prominent Toggle Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 bg-gradient-to-r from-sky-900 via-blue-800 to-teal-700 hover:from-sky-950 hover:to-teal-800 text-white transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3 text-left">
          <BookOpen className="w-5 h-5 text-teal-200 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-display font-bold text-sm sm:text-base tracking-wide">
              {isOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}
            </p>
            <p className="text-xs text-sky-100">
              {group.code} ({group.questionRangeLabel}) — Kunci, langkah formal, analisis distraktor, trik cepat & tips gacor
            </p>
          </div>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 shrink-0 text-teal-200" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-5 h-5 shrink-0 text-teal-200" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div className="p-5 sm:p-6 space-y-7 bg-[#FAFCFF]">
          {group.questions.map((q) => {
            const exp = q.explanation;
            return (
              <div
                key={`exp-${q.number}`}
                className="pb-7 border-b border-sky-100 last:border-b-0 last:pb-0 space-y-4"
              >
                {/* Header & Key Answer */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-extrabold text-sky-950 tabular-nums">
                    Pembahasan Soal {q.number}
                  </h3>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-bold">
                    <KeyRound className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                    <span>
                      Kunci: {exp.correctKey} (
                      {q.options.find((o) => o.key === exp.correctKey)?.label})
                    </span>
                  </div>
                </div>

                {/* Explanation Narrator */}
                <NarratorBar
                  text={exp.narrationText}
                  language={q.language}
                  label={`Narator Pembahasan Soal ${q.number}`}
                  resetSignal={`exp-${q.number}-${isOpen}`}
                  compact
                />

                {/* 2. Identifikasi informasi penting dalam stimulus */}
                <div className="rounded-xl bg-white border border-sky-100 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-800 mb-2">
                    1. Identifikasi Informasi Penting
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-slate-700 leading-relaxed">
                    {exp.stimulusHighlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* 3. Konsep Matematika */}
                <div className="rounded-xl bg-sky-50/70 border border-sky-100 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-800 mb-1.5">
                    2. Konsep Matematika
                  </h4>
                  <p className="text-sm text-slate-800 leading-relaxed font-medium">
                    {exp.conceptSummary}
                  </p>
                </div>

                {/* 4. Penyelesaian Formal */}
                <div className="rounded-xl bg-white border border-slate-200 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
                    3. Penyelesaian Formal Bertahap
                  </h4>
                  <ol className="space-y-2 text-sm text-slate-800 leading-relaxed">
                    {exp.formalSteps.map((step, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="shrink-0 w-5 h-5 rounded-md bg-sky-100 text-sky-800 font-mono text-xs font-bold flex items-center justify-center mt-0.5 tabular-nums">
                          {i + 1}
                        </span>
                        <span className="tabular-nums">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* 5. Mengapa Jawaban Benar */}
                <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/80 p-4 flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1">
                      4. Mengapa Jawaban {exp.correctKey} Benar?
                    </h4>
                    <p className="text-sm text-emerald-950 leading-relaxed">{exp.whyCorrect}</p>
                  </div>
                </div>

                {/* 6. Analisis Distraktor */}
                <div className="rounded-xl bg-white border border-rose-100 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 mb-2.5">
                    5. Analisis Kelemahan Pilihan Lain
                  </h4>
                  <div className="space-y-2">
                    {exp.distractorAnalysis.map((d) => (
                      <div key={d.key} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <span className="shrink-0 inline-flex items-center gap-1 font-mono font-bold text-rose-700 mt-0.5">
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          {d.key}:
                        </span>
                        <span className="leading-relaxed">{d.reason}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 7. Trik Cepat & 8. Tips Gacor */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-200 p-4">
                    <h4 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-800 mb-1.5">
                      <Zap className="w-4 h-4 text-blue-600" aria-hidden="true" />
                      TRIK CEPAT
                    </h4>
                    <p className="text-sm text-slate-800 leading-relaxed tabular-nums">
                      {exp.fastTrick}
                    </p>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-200 p-4">
                    <h4 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800 mb-1.5">
                      <Lightbulb className="w-4 h-4 text-teal-600" aria-hidden="true" />
                      TIPS GACOR
                    </h4>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {exp.gacorTips}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
