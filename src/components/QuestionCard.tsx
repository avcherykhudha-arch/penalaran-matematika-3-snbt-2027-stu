import { Flag, CheckCircle2, XCircle, Circle } from 'lucide-react';
import type { OptionKey, QuizQuestion } from '../types/quiz';
import { NarratorBar } from './NarratorBar';

interface QuestionCardProps {
  question: QuizQuestion;
  selectedKey: OptionKey | undefined;
  tableSelection: [boolean | null, boolean | null, boolean | null] | undefined;
  isFlagged: boolean;
  isReviewMode: boolean;
  onSelectOption: (questionNumber: number, key: OptionKey) => void;
  onSelectTableRow: (questionNumber: number, rowIndex: 0 | 1 | 2, value: boolean) => void;
  onToggleFlag: (questionNumber: number) => void;
}

export function QuestionCard({
  question,
  selectedKey,
  tableSelection,
  isFlagged,
  isReviewMode,
  onSelectOption,
  onSelectTableRow,
  onToggleFlag,
}: QuestionCardProps) {
  const isAnswered = selectedKey !== undefined;
  const isCorrectInReview = isReviewMode && selectedKey === question.correctKey;
  const isWrongInReview = isReviewMode && isAnswered && selectedKey !== question.correctKey;

  const boxModifier = isFlagged
    ? 'question-glow-box-flagged'
    : isAnswered
    ? 'question-glow-box-answered'
    : '';

  const currentRows: [boolean | null, boolean | null, boolean | null] =
    tableSelection ??
    (selectedKey && question.statementComboMap
      ? question.statementComboMap[selectedKey]
      : [null, null, null]);

  return (
    <article
      id={`soal-${question.number}`}
      aria-label={`Soal nomor ${question.number}`}
      className={`question-glow-box ${boxModifier}`}
    >
      <div className="question-glow-inner p-5 sm:p-6 lg:p-7">
        {/* Top Row: Question number + metadata + flag toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-sky-100">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm">
            <span className="font-display text-base sm:text-lg font-extrabold text-sky-900 tabular-nums">
              Soal {question.number}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-medium text-slate-600">{question.topic}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-semibold text-teal-700">{question.difficultyLabel}</span>
            {isReviewMode && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                {isCorrectInReview ? (
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Benar
                  </span>
                ) : isWrongInReview ? (
                  <span className="inline-flex items-center gap-1 font-bold text-rose-700">
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    Salah (Kunci: {question.correctKey})
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                    <Circle className="w-3.5 h-3.5" aria-hidden="true" />
                    Tidak Dijawab (Kunci: {question.correctKey})
                  </span>
                )}
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleFlag(question.number)}
            aria-pressed={isFlagged}
            aria-label={
              isFlagged
                ? `Hapus tanda tinjau soal ${question.number}`
                : `Tandai soal ${question.number} untuk ditinjau`
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              isFlagged
                ? 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`} aria-hidden="true" />
            <span>{isFlagged ? 'Ditandai Tinjau' : 'Tandai Tinjau'}</span>
          </button>
        </div>

        {/* Question Narrator */}
        <div className="mt-4">
          <NarratorBar
            text={question.narrationText}
            language={question.language}
            label={`Narator Soal ${question.number}`}
            resetSignal={question.number}
            compact
          />
        </div>

        {/* Question Prompt */}
        <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.7] font-medium text-slate-900">
          {question.prompt}
        </p>

        {/* Complex Statement Table (Ya/Tidak) — exact match for Q6 and Q14 from PDF */}
        {question.format === 'complex_table_choice' && question.statements && (
          <div className="mt-5 overflow-x-auto rounded-xl border border-sky-200">
            <table className="w-full table-fixed text-left border-collapse text-sm sm:text-[15px]">
              <thead>
                <tr className="bg-sky-900 text-white">
                  <th className="py-2.5 sm:py-3 px-3 sm:px-4 font-semibold">Pernyataan</th>
                  <th className="py-2.5 sm:py-3 px-1.5 sm:px-4 font-semibold text-center w-14 sm:w-24">Ya</th>
                  <th className="py-2.5 sm:py-3 px-1.5 sm:px-4 font-semibold text-center w-16 sm:w-24">Tidak</th>
                </tr>
              </thead>
              <tbody>
                {question.statements.map((stmt, rowIdx) => {
                  const rIdx = rowIdx as 0 | 1 | 2;
                  const val = currentRows[rIdx];
                  return (
                    <tr
                      key={stmt.id}
                      className="border-t border-sky-100 odd:bg-white even:bg-sky-50/40"
                    >
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-[13.5px] sm:text-[15px] text-slate-800 leading-relaxed">
                        <span className="font-semibold text-sky-900 mr-1.5 tabular-nums">
                          {stmt.id}.
                        </span>
                        {stmt.text}
                      </td>
                      <td className="py-2.5 px-1 sm:py-3 sm:px-3 text-center align-middle">
                        <button
                          type="button"
                          onClick={() => onSelectTableRow(question.number, rIdx, true)}
                          aria-pressed={val === true}
                          aria-label={`Pernyataan ${stmt.id} soal ${question.number}: Ya`}
                          className={`w-full min-h-[38px] px-1.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                            val === true
                              ? 'bg-teal-600 border-teal-700 text-white'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-teal-400 hover:bg-teal-50'
                          }`}
                        >
                          Ya
                        </button>
                      </td>
                      <td className="py-2.5 px-1 sm:py-3 sm:px-3 text-center align-middle">
                        <button
                          type="button"
                          onClick={() => onSelectTableRow(question.number, rIdx, false)}
                          aria-pressed={val === false}
                          aria-label={`Pernyataan ${stmt.id} soal ${question.number}: Tidak`}
                          className={`w-full min-h-[38px] px-1.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                            val === false
                              ? 'bg-sky-700 border-sky-800 text-white'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-sky-400 hover:bg-sky-50'
                          }`}
                        >
                          Tidak
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="px-4 py-2 bg-sky-50/70 border-t border-sky-100 text-[11.5px] text-slate-600">
              Memilih Ya/Tidak pada tabel akan otomatis mencocokkan opsi A–E di bawah ini (atau sebaliknya).
            </div>
          </div>
        )}

        {/* Answer Options A - E */}
        <div
          role="radiogroup"
          aria-label={`Pilihan jawaban soal ${question.number}`}
          className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {question.options.map((opt) => {
            const isSelected = selectedKey === opt.key;
            const isCorrectOpt = isReviewMode && opt.key === question.correctKey;
            const isWrongSelectedOpt =
              isReviewMode && isSelected && opt.key !== question.correctKey;

            let optionClasses =
              'bg-white border-slate-200 text-slate-800 hover:border-sky-400 hover:bg-sky-50/60';
            let badgeClasses = 'bg-slate-100 text-slate-700';

            if (isCorrectOpt) {
              optionClasses = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-400';
              badgeClasses = 'bg-emerald-600 text-white';
            } else if (isWrongSelectedOpt) {
              optionClasses = 'bg-rose-50 border-rose-500 text-rose-950 ring-1 ring-rose-400';
              badgeClasses = 'bg-rose-600 text-white';
            } else if (isSelected) {
              optionClasses = 'bg-gradient-to-r from-sky-50 to-teal-50 border-sky-600 text-sky-950 ring-1 ring-sky-500';
              badgeClasses = 'bg-gradient-to-br from-blue-700 to-teal-600 text-white';
            }

            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectOption(question.number, opt.key)}
                className={`group flex items-start gap-3.5 w-full min-h-[52px] text-left px-4 py-3 rounded-xl border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${optionClasses}`}
              >
                <span
                  className={`shrink-0 mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center font-display text-sm font-bold transition-colors ${badgeClasses}`}
                >
                  {opt.key}
                </span>
                <span className="text-[15px] sm:text-[16px] font-medium leading-snug tabular-nums pt-0.5">
                  {opt.label}
                </span>
                {isCorrectOpt && (
                  <CheckCircle2 className="ml-auto w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                {isWrongSelectedOpt && (
                  <XCircle className="ml-auto w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
