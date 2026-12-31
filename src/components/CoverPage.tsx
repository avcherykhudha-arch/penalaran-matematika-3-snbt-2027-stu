import { ArrowRight, Maximize2, Minimize2, RotateCcw, BookOpenCheck } from 'lucide-react';
import { COVER_MOTIVATION_HEADER, COVER_MOTIVATION_FOOTER } from '../data/questions';

interface CoverPageProps {
  onStart: () => void;
  onReset: () => void;
  hasSavedProgress: boolean;
  answeredCount: number;
  totalQuestions: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function CoverPage({
  onStart,
  onReset,
  hasSavedProgress,
  answeredCount,
  totalQuestions,
  isFullscreen,
  onToggleFullscreen,
}: CoverPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FD] bg-math-grid relative overflow-x-hidden">
      {/* Lightweight radial atmosphere (no heavy CSS blur filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at 88% 12%, rgba(125,211,252,0.32) 0%, transparent 42%), radial-gradient(circle at 12% 48%, rgba(94,234,212,0.22) 0%, transparent 40%), radial-gradient(circle at 72% 92%, rgba(147,197,253,0.24) 0%, transparent 42%)',
        }}
      />

      {/* Top Motivational Header */}
      <header className="relative z-10 w-full border-b border-sky-200/70 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-medium text-sky-900 truncate">
            {COVER_MOTIVATION_HEADER}
          </p>
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isFullscreen ? 'Normal' : 'Fullscreen'}</span>
          </button>
        </div>
      </header>

      {/* Main Split Hero */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-teal-700 uppercase">
              Latihan dan Try Out SNBT 2027 · Higher Order Thinking Skills
            </p>

            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.06] text-balance">
                <span className="block text-sky-900">PENALARAN</span>
                <span className="block text-sky-900">MATEMATIKA</span>
                <span className="block mt-1 bg-gradient-to-r from-blue-700 via-sky-600 to-teal-500 bg-clip-text text-transparent">
                  GACOR MISTER JONAS 3
                </span>
              </h1>
            </div>

            <blockquote className="text-base sm:text-lg lg:text-xl font-medium text-slate-700 leading-relaxed max-w-2xl">
              “Bukan Sekadar Menghitung, tetapi Membuktikan Kemampuan Bernalar!”
            </blockquote>

            <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
              Simulasi CBT interaktif berstandar SNBT dengan 20 soal HOTS terpadu, stimulus visual akurat, pembahasan mendalam beserta trik cepat, narator Web Speech API, serta estimasi skor IRT simulasi 3PL pada skala 200–800.
            </p>

            {/* Primary CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStart}
                className="cover-beam inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-700 via-sky-600 to-teal-600 hover:from-blue-800 hover:to-teal-700 text-white font-display font-bold text-sm sm:text-base tracking-wide shadow-lg shadow-sky-600/25 transition-all cursor-pointer active:scale-[0.98] whitespace-nowrap"
              >
                <span>{hasSavedProgress ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>

              {hasSavedProgress && (
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Reset Progres</span>
                </button>
              )}
            </div>

            {hasSavedProgress && (
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-teal-800">
                <BookOpenCheck className="w-4 h-4 text-teal-600 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  Progres tersimpan otomatis: {answeredCount} dari {totalQuestions} soal telah dijawab.
                </span>
              </div>
            )}
          </div>

          {/* Right Modern Geometric Math Showcase (Pure Crisp Vector Art) */}
          <div className="lg:col-span-5">
            <div className="question-glow-box">
              <div className="question-glow-inner p-6 sm:p-7 bg-gradient-to-br from-white via-sky-50/70 to-teal-50/60">
                <svg
                  viewBox="0 0 420 340"
                  role="img"
                  aria-label="Ilustrasi geometris modern berupa kurva fungsi, bidang koordinat, segitiga proyeksi, dan model kurva normal IRT"
                  className="w-full h-auto"
                >
                  <defs>
                    <linearGradient id="covGradLine" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#1d4ed8" />
                      <stop offset="55%" stopColor="#0284c7" />
                      <stop offset="100%" stopColor="#0d9488" />
                    </linearGradient>
                    <linearGradient id="covGradFill" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  {/* Coordinate grid */}
                  <g stroke="#cbd5e1" strokeWidth="0.7" strokeOpacity="0.65">
                    {[40, 80, 120, 160, 200, 240, 280, 320, 360, 380].map((x) => (
                      <line key={`vx-${x}`} x1={x} y1="24" x2={x} y2="300" />
                    ))}
                    {[40, 80, 120, 160, 200, 240, 280].map((y) => (
                      <line key={`hy-${y}`} x1="28" y1={y} x2="394" y2={y} />
                    ))}
                  </g>

                  {/* Primary Axes */}
                  <line x1="28" y1="260" x2="396" y2="260" stroke="#0f4c81" strokeWidth="1.6" />
                  <line x1="60" y1="24" x2="60" y2="304" stroke="#0f4c81" strokeWidth="1.6" />

                  {/* Concentric geometric arc */}
                  <circle cx="290" cy="110" r="68" fill="none" stroke="#14b8a6" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.65" />
                  <circle cx="290" cy="110" r="42" fill="none" stroke="#0284c7" strokeWidth="1.2" opacity="0.55" />

                  {/* Similar triangles geometry overlay */}
                  <polygon points="86,260 226,260 86,105" fill="#0284c7" fillOpacity="0.08" stroke="#0369a1" strokeWidth="1.5" />
                  <line x1="86" y1="185" x2="158" y2="185" stroke="#0d9488" strokeWidth="2" />
                  <circle cx="86" cy="105" r="4.5" fill="#0284c7" />
                  <circle cx="158" cy="185" r="3.5" fill="#0d9488" />
                  <circle cx="226" cy="260" r="3.5" fill="#1d4ed8" />

                  {/* Logistic IRT / Bell curve */}
                  <path
                    d="M 36 260 C 110 258, 165 248, 215 190 C 260 135, 300 72, 390 66 L 390 260 Z"
                    fill="url(#covGradFill)"
                  />
                  <path
                    d="M 36 260 C 110 258, 165 248, 215 190 C 260 135, 300 72, 390 66"
                    fill="none"
                    stroke="url(#covGradLine)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* Data markers along curve */}
                  <circle cx="155" cy="242" r="4" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
                  <circle cx="215" cy="190" r="5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
                  <circle cx="288" cy="104" r="4.5" fill="#ffffff" stroke="#0d9488" strokeWidth="2.2" />
                  <circle cx="354" cy="70" r="4" fill="#ffffff" stroke="#14b8a6" strokeWidth="2" />

                  {/* Clean mathematical annotations with zero clipping or line overlap */}
                  <g fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#0f4c81">
                    <rect x="190" y="24" width="206" height="22" rx="5" fill="#ffffff" fillOpacity="0.92" stroke="#bae6fd" strokeWidth="0.8" />
                    <text x="293" y="39" textAnchor="middle" fontWeight="600" fill="#0369a1">P(θ) = c + (1−c)/(1+e⁻ᵃ⁽ᶿ⁻ᵇ⁾)</text>
                    <text x="95" y="102" fontSize="10" fill="#0369a1" fontWeight="600">L(0, H)</text>
                    <rect x="92" y="198" width="98" height="19" rx="4" fill="#ffffff" fillOpacity="0.92" stroke="#99f6e4" strokeWidth="0.8" />
                    <text x="141" y="211" textAnchor="middle" fontSize="9.5" fill="#0f766e" fontWeight="600">aᵣ,ₖ = 3·2⁶ʳ⁺ᵏ⁻⁷</text>
                    <text x="72" y="280" fontSize="10" fill="#334155">θ = −3</text>
                    <text x="206" y="280" fontSize="10" fill="#334155">θ = 0</text>
                    <text x="345" y="280" fontSize="10" fill="#334155">θ = +3</text>
                    <text x="210" y="318" textAnchor="middle" fontSize="10.5" fill="#0f766e" fontWeight="600">
                      SKALA ESTIMASI IRT: 200 – 800
                    </text>
                  </g>
                </svg>

                <div className="mt-4 pt-4 border-t border-sky-100 grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="font-display text-xl font-extrabold text-sky-900 tabular-nums">20</p>
                    <p className="text-[11px] font-medium text-slate-500">Soal HOTS</p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-extrabold text-teal-700 tabular-nums">5</p>
                    <p className="text-[11px] font-medium text-slate-500">Grup Stimulus</p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-extrabold text-blue-700 tabular-nums">42,5</p>
                    <p className="text-[11px] font-medium text-slate-500">Menit Ref.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Unboxed Exam Structure Strip */}
        <div className="mt-12 pt-6 border-t border-sky-200/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="font-display font-bold text-sky-900">Struktur Stimulus Utuh</p>
            <p className="text-slate-600 mt-1 text-xs leading-relaxed">
              Seluruh pengelompokan TEKS 1–5, tabel Ya/Tidak, diagram proyeksi, dan grafik garis tetap utuh.
            </p>
          </div>
          <div>
            <p className="font-display font-bold text-sky-900">Pembahasan 8 Lapisan</p>
            <p className="text-slate-600 mt-1 text-xs leading-relaxed">
              Kunci, identifikasi data, konsep, langkah formal, analisis distraktor, trik cepat, dan tips gacor.
            </p>
          </div>
          <div>
            <p className="font-display font-bold text-sky-900">Narator Suara Bilingual</p>
            <p className="text-slate-600 mt-1 text-xs leading-relaxed">
              Dukungan Web Speech API untuk membacakan stimulus, naskah soal, hingga pembahasan secara terkendali.
            </p>
          </div>
          <div>
            <p className="font-display font-bold text-sky-900">Simulasi IRT 3PL</p>
            <p className="text-slate-600 mt-1 text-xs leading-relaxed">
              Estimasi kemampuan dengan MLE Newton-Raphson serta fallback EAP Bayesian ke rentang 200–800.
            </p>
          </div>
        </div>
      </main>

      {/* Bottom Motivational Footer */}
      <footer className="relative z-10 w-full border-t border-sky-200/70 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <p className="font-medium text-sky-900 text-center sm:text-left">
            {COVER_MOTIVATION_FOOTER}
          </p>
          <p className="shrink-0 text-slate-500">
            Penalaran Matematika Gacor Mister Jonas 3
          </p>
        </div>
      </footer>
    </div>
  );
}
