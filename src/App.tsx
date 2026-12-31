import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Home,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { ALL_QUESTIONS, STIMULUS_GROUPS } from './data/questions';
import type { OptionKey, PersistedQuizState } from './types/quiz';
import {
  clearQuizState,
  createInitialQuizState,
  loadQuizState,
  saveQuizState,
} from './utils/storage';
import { evaluateTryOut } from './utils/irt';
import { CoverPage } from './components/CoverPage';
import { ShadowDiagramSvg } from './components/ShadowDiagramSvg';
import { DualLineChartSvg } from './components/DualLineChartSvg';
import { NarratorBar } from './components/NarratorBar';
import { QuestionCard } from './components/QuestionCard';
import { ExplanationPanel } from './components/ExplanationPanel';
import { ConfirmModal } from './components/ConfirmModal';
import { ResultPage } from './components/ResultPage';

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function App() {
  const [state, setState] = useState<PersistedQuizState>(() => {
    const loaded = loadQuizState();
    // Allow direct deep-link ?autostart=1 to open the quiz screen smoothly
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1' && loaded.view === 'cover') {
        return { ...loaded, view: 'quiz' };
      }
    }
    return loaded;
  });

  const [openExplanations, setOpenExplanations] = useState<Record<string, boolean>>({});
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Save state automatically to localStorage on every update
  useEffect(() => {
    saveQuizState(state);
  }, [state]);

  // Track elapsed time only during active quiz (not after submit or on cover)
  useEffect(() => {
    if (state.view !== 'quiz' || state.submittedAt !== null) return;
    const id = window.setInterval(() => {
      setState((prev) => ({
        ...prev,
        elapsedSeconds: prev.elapsedSeconds + 1,
      }));
    }, 1000);
    return () => window.clearInterval(id);
  }, [state.view, state.submittedAt]);

  // Sync Fullscreen API state
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Some sandboxed iframes restrict fullscreen silently
    }
  }, []);

  // Cancel any active speech when changing slides or views
  const cancelSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const currentGroup = STIMULUS_GROUPS[state.currentSlideIndex] ?? STIMULUS_GROUPS[0];
  const isReviewMode = state.submittedAt !== null;

  const answeredCount = useMemo(
    () => ALL_QUESTIONS.filter((q) => state.answers[q.number] !== undefined).length,
    [state.answers]
  );

  const unansweredCount = ALL_QUESTIONS.length - answeredCount;
  const flaggedCount = useMemo(
    () => ALL_QUESTIONS.filter((q) => Boolean(state.flagged[q.number])).length,
    [state.flagged]
  );

  const hasSavedProgress = answeredCount > 0 || flaggedCount > 0 || state.submittedAt !== null;

  const irtResult = useMemo(
    () => evaluateTryOut(STIMULUS_GROUPS, state.answers),
    [state.answers]
  );

  const handleStart = () => {
    cancelSpeech();
    setState((prev) => ({
      ...prev,
      view: prev.submittedAt ? 'result' : 'quiz',
    }));
  };

  const handleGoToSlide = (idx: number) => {
    cancelSpeech();
    const clamped = Math.max(0, Math.min(STIMULUS_GROUPS.length - 1, idx));
    setState((prev) => ({ ...prev, view: 'quiz', currentSlideIndex: clamped }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToQuestion = (qNumber: number) => {
    const targetSlide = Math.floor((qNumber - 1) / 4);
    if (targetSlide !== state.currentSlideIndex) {
      cancelSpeech();
      setState((prev) => ({ ...prev, currentSlideIndex: targetSlide }));
      window.setTimeout(() => {
        document.getElementById(`soal-${qNumber}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      document.getElementById(`soal-${qNumber}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectOption = (questionNumber: number, key: OptionKey) => {
    const question = ALL_QUESTIONS.find((q) => q.number === questionNumber);
    setState((prev) => {
      const nextTableSelections = { ...prev.tableSelections };
      if (question?.statementComboMap?.[key]) {
        nextTableSelections[questionNumber] = [...question.statementComboMap[key]] as [
          boolean,
          boolean,
          boolean,
        ];
      }
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionNumber]: key,
        },
        tableSelections: nextTableSelections,
      };
    });
  };

  const handleSelectTableRow = (questionNumber: number, rowIndex: 0 | 1 | 2, value: boolean) => {
    const question = ALL_QUESTIONS.find((q) => q.number === questionNumber);
    setState((prev) => {
      const existing: [boolean | null, boolean | null, boolean | null] = prev.tableSelections[
        questionNumber
      ]
        ? ([...prev.tableSelections[questionNumber]] as [boolean | null, boolean | null, boolean | null])
        : prev.answers[questionNumber] && question?.statementComboMap
        ? ([...question.statementComboMap[prev.answers[questionNumber]]] as [
            boolean | null,
            boolean | null,
            boolean | null,
          ])
        : [null, null, null];

      existing[rowIndex] = value;

      const nextAnswers = { ...prev.answers };
      if (question?.statementComboMap && existing.every((v) => v !== null)) {
        const matched = (Object.entries(question.statementComboMap) as Array<
          [OptionKey, [boolean, boolean, boolean]]
        >).find(
          ([, combo]) =>
            combo[0] === existing[0] && combo[1] === existing[1] && combo[2] === existing[2]
        );
        if (matched) {
          nextAnswers[questionNumber] = matched[0];
        } else {
          delete nextAnswers[questionNumber];
        }
      }

      return {
        ...prev,
        tableSelections: {
          ...prev.tableSelections,
          [questionNumber]: existing,
        },
        answers: nextAnswers,
      };
    });
  };

  const handleToggleFlag = (questionNumber: number) => {
    setState((prev) => ({
      ...prev,
      flagged: {
        ...prev.flagged,
        [questionNumber]: !prev.flagged[questionNumber],
      },
    }));
  };

  const handleToggleExplanation = (groupId: string) => {
    setOpenExplanations((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const handleConfirmSubmit = () => {
    cancelSpeech();
    setShowSubmitModal(false);
    setState((prev) => ({
      ...prev,
      submittedAt: new Date().toISOString(),
      view: 'result',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmReset = () => {
    cancelSpeech();
    clearQuizState();
    setOpenExplanations({});
    setShowResetModal(false);
    setShowSubmitModal(false);
    setState({
      ...createInitialQuizState(),
      view: state.view === 'cover' ? 'cover' : 'quiz',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReviewFromResult = (slideIndex = 0) => {
    cancelSpeech();
    const targetGroup = STIMULUS_GROUPS[slideIndex] ?? STIMULUS_GROUPS[0];
    setOpenExplanations((prev) => ({ ...prev, [targetGroup.id]: true }));
    setState((prev) => ({ ...prev, view: 'quiz', currentSlideIndex: slideIndex }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (state.view === 'cover') {
    return (
      <>
        <CoverPage
          onStart={handleStart}
          onReset={() => setShowResetModal(true)}
          hasSavedProgress={hasSavedProgress}
          answeredCount={answeredCount}
          totalQuestions={ALL_QUESTIONS.length}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />
        <ConfirmModal
          open={showResetModal}
          variant="danger"
          title="Konfirmasi Reset Progres"
          description="Apakah Anda yakin ingin menghapus seluruh progres dan mengulang try out dari awal?"
          confirmLabel="Ya, Reset Progres"
          cancelLabel="Batal"
          onConfirm={handleConfirmReset}
          onCancel={() => setShowResetModal(false)}
        />
      </>
    );
  }

  if (state.view === 'result') {
    return (
      <>
        <ResultPage
          result={irtResult}
          onReview={handleReviewFromResult}
          onReset={() => setShowResetModal(true)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          elapsedSeconds={state.elapsedSeconds}
        />
        <ConfirmModal
          open={showResetModal}
          variant="danger"
          title="Konfirmasi Reset Progres"
          description="Apakah Anda yakin ingin menghapus seluruh progres dan mengulang try out dari awal?"
          confirmLabel="Ya, Reset Progres"
          cancelLabel="Batal"
          onConfirm={handleConfirmReset}
          onCancel={() => setShowResetModal(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FD] bg-math-grid overflow-x-hidden">
      {/* Top Motivational & Control Header */}
      <header className="sticky top-0 z-30 border-b border-sky-200/80 bg-white/95 backdrop-blur-md">
        {/* Unique Motivational Ribbon per Slide */}
        <div className="bg-gradient-to-r from-blue-800 via-sky-700 to-teal-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 text-center text-[11.5px] sm:text-xs font-medium tracking-wide">
            {currentGroup.headerMotivation}
          </div>
        </div>

        {/* Main CBT Toolbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                cancelSpeech();
                setState((prev) => ({ ...prev, view: 'cover' }));
              }}
              aria-label="Kembali ke halaman cover"
              className="shrink-0 p-2 rounded-lg text-sky-900 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="min-w-0">
              <p className="font-display font-bold text-xs sm:text-sm text-sky-950 truncate">
                PENALARAN MATEMATIKA GACOR MISTER JONAS 3
              </p>
              <p className="text-[11px] text-slate-500 tabular-nums truncate">
                {currentGroup.code} · {currentGroup.questionRangeLabel} · Dijawab {answeredCount}/
                {ALL_QUESTIONS.length}
                {isReviewMode ? ' · Mode Tinjau' : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              aria-label={`Waktu berjalan ${formatTimer(state.elapsedSeconds)}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono font-semibold text-slate-700 tabular-nums"
            >
              <Clock className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
              <span>{formatTimer(state.elapsedSeconds)}</span>
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
              className="p-2 sm:px-3 sm:py-1.5 rounded-lg text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden md:inline">{isFullscreen ? 'Normal' : 'Fullscreen'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              aria-label="Reset progres try out"
              className="p-2 sm:px-3 sm:py-1.5 rounded-lg text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Reset</span>
            </button>

            {isReviewMode ? (
              <button
                type="button"
                onClick={() => {
                  cancelSpeech();
                  setState((prev) => ({ ...prev, view: 'result' }));
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-blue-700 to-teal-600 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Lihat Skor</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-blue-700 to-teal-600 hover:from-blue-800 hover:to-teal-700 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Selesai</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Top Question Navigation Sidebar */}
        <aside className="lg:col-span-3 lg:sticky lg:top-28 order-2 lg:order-1 space-y-4">
          <div className="rounded-2xl bg-white border border-sky-200/80 p-4 shadow-sm">
            <h2 className="font-display text-sm font-bold text-sky-950 mb-3">
              Navigasi Stimulus & Soal
            </h2>

            {/* Group slide tabs */}
            <div className="grid grid-cols-5 lg:grid-cols-1 gap-1.5 mb-4">
              {STIMULUS_GROUPS.map((g, idx) => {
                const isActive = idx === state.currentSlideIndex;
                const gAnswered = g.questions.filter((q) => state.answers[q.number] !== undefined).length;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => handleGoToSlide(idx)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer flex items-center justify-center lg:justify-between gap-2 whitespace-nowrap ${
                      isActive
                        ? 'bg-sky-900 border-sky-900 text-white'
                        : 'bg-sky-50/60 border-sky-100 text-sky-900 hover:bg-sky-100'
                    }`}
                  >
                    <span>{g.code}</span>
                    <span className={`hidden lg:inline font-mono text-[11px] tabular-nums ${isActive ? 'text-teal-300' : 'text-slate-500'}`}>
                      {gAnswered}/{g.questions.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Individual question numbers 1-20 */}
            <div className="grid grid-cols-5 gap-2">
              {ALL_QUESTIONS.map((q) => {
                const answered = state.answers[q.number] !== undefined;
                const flagged = Boolean(state.flagged[q.number]);
                const inCurrentSlide = q.groupId === currentGroup.id;

                let btnClass = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-sky-50';
                if (isReviewMode) {
                  if (state.answers[q.number] === q.correctKey) {
                    btnClass = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                  } else if (answered) {
                    btnClass = 'bg-rose-50 border-rose-400 text-rose-900';
                  } else {
                    btnClass = 'bg-amber-50 border-amber-300 text-amber-900';
                  }
                } else if (flagged) {
                  btnClass = 'bg-amber-100 border-amber-400 text-amber-950';
                } else if (answered) {
                  btnClass = 'bg-teal-600 border-teal-700 text-white';
                }

                return (
                  <button
                    key={q.number}
                    type="button"
                    onClick={() => handleJumpToQuestion(q.number)}
                    aria-label={`Lompat ke soal ${q.number}${answered ? ', sudah dijawab' : ', belum dijawab'}${flagged ? ', ditandai tinjau' : ''}`}
                    className={`relative h-10 rounded-lg border text-xs font-mono font-bold tabular-nums transition-all cursor-pointer ${btnClass} ${
                      inCurrentSlide ? 'ring-2 ring-sky-500 ring-offset-1' : ''
                    }`}
                  >
                    {q.number}
                    {flagged && !isReviewMode && (
                      <Flag className="w-2.5 h-2.5 fill-amber-600 text-amber-700 absolute top-0.5 right-0.5" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Clean unboxed legend */}
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-600">
              <div className="flex items-center justify-between tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-teal-600 inline-block" />
                  Sudah dijawab
                </span>
                <strong className="text-slate-900">{answeredCount}</strong>
              </div>
              <div className="flex items-center justify-between tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-slate-200 inline-block" />
                  Belum dijawab
                </span>
                <strong className="text-slate-900">{unansweredCount}</strong>
              </div>
              <div className="flex items-center justify-between tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 inline-block" />
                  Ditandai tinjau
                </span>
                <strong className="text-slate-900">{flaggedCount}</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() => (isReviewMode ? setState((p) => ({ ...p, view: 'result' })) : setShowSubmitModal(true))}
              className="mt-4 w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-700 to-teal-600 hover:from-blue-800 hover:to-teal-700 text-white font-display text-xs font-bold tracking-wide transition-colors cursor-pointer"
            >
              {isReviewMode ? 'KEMBALI KE HASIL IRT' : 'AKHIRI TRY OUT'}
            </button>
          </div>
        </aside>

        {/* Right/Main Stimulus + Grouped Questions Area */}
        <main className="lg:col-span-9 order-1 lg:order-2 space-y-6">
          {/* Shared Stimulus Panel */}
          <section
            aria-label={`Stimulus ${currentGroup.code}`}
            className="rounded-2xl bg-white border border-sky-200/90 shadow-sm overflow-hidden"
          >
            <div className="px-5 sm:px-7 py-4 bg-gradient-to-r from-sky-50 via-white to-teal-50/70 border-b border-sky-100 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                  {currentGroup.code} · {currentGroup.questionRangeLabel}
                </p>
                <h1 className="font-display text-xl sm:text-2xl font-extrabold text-sky-950 mt-0.5">
                  {currentGroup.title}
                </h1>
              </div>
              <p className="text-xs font-semibold text-sky-800">
                {currentGroup.topic}
              </p>
            </div>

            <div className="p-5 sm:p-7 space-y-4">
              {/* Stimulus Narrator */}
              <NarratorBar
                text={currentGroup.narrationText}
                language={currentGroup.language}
                label={`Narator Stimulus ${currentGroup.code}`}
                resetSignal={currentGroup.id}
              />

              {/* Stimulus Narrative Paragraphs */}
              <div className="space-y-3 text-[15.5px] sm:text-[16.5px] leading-[1.75] text-slate-800">
                {currentGroup.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Preserved Visual Stimulus: TEKS 3 Geometry Diagram */}
              {currentGroup.visualType === 'geometry_shadow' && (
                <figure className="pt-2 space-y-2">
                  <ShadowDiagramSvg />
                  {currentGroup.visualCaption && (
                    <figcaption className="text-xs text-slate-500 text-center">
                      {currentGroup.visualCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              {/* Preserved Visual Stimulus: TEKS 4 Dual Line Chart */}
              {currentGroup.visualType === 'dual_line_chart' && currentGroup.chartData && (
                <figure className="pt-2 space-y-2">
                  <DualLineChartSvg data={currentGroup.chartData} />
                  {currentGroup.visualCaption && (
                    <figcaption className="text-xs text-slate-500 text-center">
                      {currentGroup.visualCaption}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>
          </section>

          {/* All Questions Belonging to This Stimulus Group */}
          <div className="space-y-6">
            {currentGroup.questions.map((question) => (
              <QuestionCard
                key={question.number}
                question={question}
                selectedKey={state.answers[question.number]}
                tableSelection={state.tableSelections[question.number]}
                isFlagged={Boolean(state.flagged[question.number])}
                isReviewMode={isReviewMode}
                onSelectOption={handleSelectOption}
                onSelectTableRow={handleSelectTableRow}
                onToggleFlag={handleToggleFlag}
              />
            ))}
          </div>

          {/* Slide Prev / Next Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleGoToSlide(state.currentSlideIndex - 1)}
              disabled={state.currentSlideIndex === 0}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold border transition-colors whitespace-nowrap ${
                state.currentSlideIndex === 0
                  ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-white border-sky-200 text-sky-900 hover:bg-sky-50 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            <p className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
              Slide {state.currentSlideIndex + 1} / {STIMULUS_GROUPS.length}
            </p>

            {state.currentSlideIndex < STIMULUS_GROUPS.length - 1 ? (
              <button
                type="button"
                onClick={() => handleGoToSlide(state.currentSlideIndex + 1)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-900 hover:bg-sky-950 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  isReviewMode ? setState((p) => ({ ...p, view: 'result' })) : setShowSubmitModal(true)
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-700 to-teal-600 hover:from-blue-800 hover:to-teal-700 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{isReviewMode ? 'Lihat Hasil IRT' : 'Akhiri & Lihat Skor'}</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Explanation Panel at bottom of each stimulus slide */}
          <ExplanationPanel
            group={currentGroup}
            isOpen={Boolean(openExplanations[currentGroup.id])}
            onToggle={() => handleToggleExplanation(currentGroup.id)}
          />
        </main>
      </div>

      {/* Bottom Unique Motivational Footer per Slide */}
      <footer className="mt-8 border-t border-sky-200/80 bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p className="font-medium text-sky-900 text-center sm:text-left">
            {currentGroup.footerMotivation}
          </p>
          <p className="text-slate-500 shrink-0 tabular-nums">
            {currentGroup.code} · SNBT 2027
          </p>
        </div>
      </footer>

      {/* Submit Confirmation Modal */}
      <ConfirmModal
        open={showSubmitModal}
        variant="primary"
        title="Akhiri Try Out & Hitung Skor IRT?"
        description="Periksa kembali ringkasan progres pengerjaan Anda sebelum menyelesaikan try out. Setelah diakhiri, Anda tetap dapat meninjau jawaban dan membuka seluruh pembahasan."
        confirmLabel="Ya, Akhiri & Hitung Skor"
        cancelLabel="Kembali Mengerjakan"
        details={[
          { label: 'Dijawab', value: answeredCount, tone: 'teal' },
          { label: 'Belum Dijawab', value: unansweredCount, tone: 'amber' },
          { label: 'Ditandai Tinjau', value: flaggedCount, tone: 'blue' },
        ]}
        onConfirm={handleConfirmSubmit}
        onCancel={() => setShowSubmitModal(false)}
      />

      {/* Reset Progress Confirmation Modal (exact requested wording) */}
      <ConfirmModal
        open={showResetModal}
        variant="danger"
        title="Konfirmasi Reset Progres"
        description="Apakah Anda yakin ingin menghapus seluruh progres dan mengulang try out dari awal?"
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetModal(false)}
      />
    </div>
  );
}
