import {
  Award,
  BookOpenCheck,
  RotateCcw,
  CheckCircle2,
  XCircle,
  MinusCircle,
  Maximize2,
  Minimize2,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import type { IRTResult } from '../types/quiz';

interface ResultPageProps {
  result: IRTResult;
  onReview: (slideIndex?: number) => void;
  onReset: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  elapsedSeconds: number;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ResultPage({
  result,
  onReview,
  onReset,
  isFullscreen,
  onToggleFullscreen,
  elapsedSeconds,
}: ResultPageProps) {
  // Position on the 200-800 normal distribution SVG curve
  const normPos = (result.score - 200) / 600; // 0..1
  const curveWidth = 560;
  const padX = 30;
  const markerX = padX + normPos * (curveWidth - padX * 2);

  // Bell curve path points over x in [200..800] mapped to sigma [-3..+3]
  const pathPoints: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const z = -3 + t * 6;
    const yNorm = Math.exp(-0.5 * z * z);
    const x = padX + t * (curveWidth - padX * 2);
    const y = 148 - yNorm * 116;
    pathPoints.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const bellPath = pathPoints.join(' ');
  const fillPath = `${bellPath} L ${curveWidth - padX} 148 L ${padX} 148 Z`;
  const zScore = (result.score - 500) / 100;
  const markerY = 148 - Math.exp(-0.5 * zScore * zScore) * 116;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FD] bg-math-grid">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-sky-200/80 bg-white/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-display font-bold text-sm sm:text-base text-sky-900 truncate">
              PENALARAN MATEMATIKA GACOR MISTER JONAS 3
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 cursor-pointer whitespace-nowrap"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{isFullscreen ? 'Normal' : 'Fullscreen'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Hero Score Card */}
        <div className="question-glow-box">
          <div className="question-glow-inner p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-white via-sky-50/60 to-teal-50/60">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 text-center lg:text-left">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>Estimasi Skor IRT Simulasi</span>
                </p>

                <p className="mt-2 font-display text-6xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-blue-700 via-sky-600 to-teal-600 bg-clip-text text-transparent tabular-nums">
                  {result.score}
                </p>

                <p className="mt-1 text-xs font-mono text-slate-500 tabular-nums">
                  Skala 200–800 · θ = {result.theta.toFixed(3)} · SE = {result.standardError.toFixed(3)} · Metode {result.methodUsed}
                </p>

                <p className="mt-4 font-display text-lg font-bold text-sky-950">
                  {result.performanceCategory}
                </p>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {result.performanceSummary}
                </p>

                <div className="mt-5 flex items-start gap-2 text-left rounded-xl bg-sky-50 border border-sky-200/80 p-3 text-[11.5px] text-sky-900">
                  <Info className="w-4 h-4 shrink-0 text-sky-700 mt-0.5" aria-hidden="true" />
                  <span>
                    Hasil ini adalah <strong>ESTIMASI SKOR IRT SIMULASI (model 3PL)</strong> berbasis parameter kesulitan, daya pembeda, dan tebakan internal — <strong>bukan</strong> skor IRT resmi SNBT.
                  </span>
                </div>
              </div>

              {/* Bell Curve Visualization */}
              <div className="lg:col-span-7">
                <div className="rounded-xl bg-white border border-sky-100 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Posisi Skor pada Distribusi Simulasi (200–800)
                    </p>
                    <p className="text-xs font-mono text-slate-500 tabular-nums">
                      Durasi: {formatDuration(elapsedSeconds)}
                    </p>
                  </div>

                  <svg
                    viewBox={`0 0 ${curveWidth} 185`}
                    role="img"
                    aria-label={`Kurva distribusi skor simulasi IRT menunjukkan skor Anda ${result.score} dari rentang 200 sampai 800`}
                    className="w-full h-auto"
                  >
                    <defs>
                      <linearGradient id="irtCurveFill" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.18" />
                        <stop offset="50%" stopColor="#0284c7" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#0d9488" stopOpacity="0.35" />
                      </linearGradient>
                    </defs>

                    <path d={fillPath} fill="url(#irtCurveFill)" />
                    <path d={bellPath} fill="none" stroke="#0284c7" strokeWidth="2.5" />

                    {/* Axis ticks */}
                    <line x1={padX} y1={148} x2={curveWidth - padX} y2={148} stroke="#64748b" strokeWidth="1.4" />
                    {[200, 300, 400, 500, 600, 700, 800].map((val) => {
                      const x = padX + ((val - 200) / 600) * (curveWidth - padX * 2);
                      return (
                        <g key={val}>
                          <line x1={x} y1={148} x2={x} y2={155} stroke="#64748b" strokeWidth="1.2" />
                          <text
                            x={x}
                            y={172}
                            textAnchor="middle"
                            fontFamily="JetBrains Mono, monospace"
                            fontSize="11"
                            fill="#334155"
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })}

                    {/* User Score Marker */}
                    <line
                      x1={markerX}
                      y1={24}
                      x2={markerX}
                      y2={148}
                      stroke="#0d9488"
                      strokeWidth="2.2"
                      strokeDasharray="4 3"
                    />
                    <circle cx={markerX} cy={markerY} r="6.5" fill="#0d9488" stroke="#ffffff" strokeWidth="2.2" />
                    <rect
                      x={Math.min(Math.max(markerX - 38, 12), curveWidth - 88)}
                      y={6}
                      width="76"
                      height="22"
                      rx="6"
                      fill="#0f766e"
                    />
                    <text
                      x={Math.min(Math.max(markerX, 50), curveWidth - 50)}
                      y={21}
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="11.5"
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      Skor {result.score}
                    </text>
                  </svg>
                </div>

                {/* 4 KPI Summary Cards */}
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Benar</span>
                    </div>
                    <p className="mt-1 font-display text-2xl font-extrabold text-emerald-900 tabular-nums">
                      {result.correctCount}
                    </p>
                  </div>

                  <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-800">
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Salah</span>
                    </div>
                    <p className="mt-1 font-display text-2xl font-extrabold text-rose-900 tabular-nums">
                      {result.wrongCount}
                    </p>
                  </div>

                  <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                      <MinusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Kosong</span>
                    </div>
                    <p className="mt-1 font-display text-2xl font-extrabold text-amber-900 tabular-nums">
                      {result.unansweredCount}
                    </p>
                  </div>

                  <div className="rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-3">
                    <div className="text-xs font-semibold text-sky-800">Ketepatan</div>
                    <p className="mt-1 font-display text-2xl font-extrabold text-sky-900 tabular-nums">
                      {result.accuracyPercent}%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-sky-100 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => onReview(0)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-700 to-teal-600 hover:from-blue-800 hover:to-teal-700 text-white font-display font-bold text-sm shadow-md shadow-sky-600/20 cursor-pointer whitespace-nowrap"
              >
                <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
                <span>TINJAU JAWABAN & PEMBAHASAN</span>
              </button>

              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>ULANGI TRY OUT</span>
              </button>
            </div>
          </div>
        </div>

        {/* Topic Breakdown & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-sky-200/80 p-6">
            <h2 className="font-display text-lg font-bold text-sky-950">
              Ketepatan per Kelompok Stimulus
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 mb-5">
              Klik salah satu baris untuk langsung meninjau soal dan pembahasannya.
            </p>
            <div className="space-y-4">
              {result.topicStats.map((stat, idx) => (
                <button
                  key={stat.groupCode}
                  type="button"
                  onClick={() => onReview(idx)}
                  className="w-full text-left group cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-sm mb-1.5">
                    <span className="font-semibold text-slate-800 group-hover:text-sky-700 transition-colors flex items-center gap-1.5">
                      <span>{stat.groupCode}: {stat.topic}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-sky-600" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-700 tabular-nums shrink-0">
                      {stat.correct}/{stat.total} ({stat.accuracy}%)
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        stat.accuracy >= 75
                          ? 'bg-gradient-to-r from-teal-500 to-emerald-500'
                          : stat.accuracy >= 50
                          ? 'bg-gradient-to-r from-sky-500 to-blue-600'
                          : 'bg-gradient-to-r from-amber-500 to-rose-500'
                      }`}
                      style={{ width: `${Math.max(stat.accuracy, 2)}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white border border-sky-200/80 p-6">
            <h2 className="font-display text-lg font-bold text-sky-950 mb-4">
              Rekomendasi Peningkatan
            </h2>
            <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
              {result.recommendations.map((rec, i) => (
                <li
                  key={i}
                  className="p-3.5 rounded-xl bg-sky-50/60 border border-sky-100"
                >
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Question Matrix Overview */}
        <div className="rounded-2xl bg-white border border-sky-200/80 p-6">
          <h2 className="font-display text-lg font-bold text-sky-950 mb-4">
            Ringkasan Jawaban per Nomor (1–20)
          </h2>
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-2.5">
            {result.questionOutcomes.map((o) => {
              const slideIdx = Math.floor((o.number - 1) / 4);
              const classes = o.isCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                : o.isUnanswered
                ? 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                : 'bg-rose-50 border-rose-300 text-rose-900 hover:bg-rose-100';
              return (
                <button
                  key={o.number}
                  type="button"
                  onClick={() => onReview(slideIdx)}
                  aria-label={`Tinjau soal ${o.number}, jawaban Anda ${o.selected ?? 'kosong'}, kunci ${o.correctKey}`}
                  className={`rounded-xl border px-2 py-2.5 text-center transition-colors cursor-pointer tabular-nums ${classes}`}
                >
                  <p className="font-display text-sm font-extrabold">{o.number}</p>
                  <p className="text-[11px] font-mono mt-0.5">
                    {o.selected ?? '−'} / {o.correctKey}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      <footer className="border-t border-sky-200/70 bg-white/85">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-center text-xs text-slate-600 font-medium">
          Skor adalah kompas untuk berbenah, bukan batas mimpimu. Gas lagi sampai tembus PTN impian SNBT 2027!
        </div>
      </footer>
    </div>
  );
}
