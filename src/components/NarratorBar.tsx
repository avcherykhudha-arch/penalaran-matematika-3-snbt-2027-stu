import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, Play, Pause, Square, RotateCw } from 'lucide-react';

interface NarratorBarProps {
  text: string;
  language: 'id' | 'en';
  label?: string;
  resetSignal?: string | number;
  compact?: boolean;
}

type SpeechStatus = 'idle' | 'playing' | 'paused';

const SPEED_OPTIONS = [0.85, 1.0, 1.2, 1.45];

export function NarratorBar({
  text,
  language,
  label = 'Narator Soal & Stimulus',
  resetSignal,
  compact = false,
}: NarratorBarProps) {
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [rate, setRate] = useState<number>(1.0);
  const [supported, setSupported] = useState<boolean>(true);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setStatus('idle');
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Cancel speech cleanly whenever slide or resetSignal changes
  useEffect(() => {
    stopSpeech();
  }, [resetSignal, text, stopSpeech]);

  const selectVoice = useCallback((targetLang: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    const exact = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
    if (exact) return exact;

    const prefix = targetLang.split('-')[0].toLowerCase();
    const matched = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
    if (matched.length === 0) return null;

    // Prefer natural / Google / Microsoft neural voices if available
    const preferred = matched.find((v) => /natural|google|damayanti|gadis|aria/i.test(v.name));
    return preferred ?? matched[0];
  }, []);

  const handlePlay = () => {
    if (!supported) return;
    const targetLang = language === 'en' ? 'en-US' : 'id-ID';
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = targetLang;
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const voice = selectVoice(targetLang);
    if (voice) utterance.voice = voice;

    utterance.onstart = () => setStatus('playing');
    utterance.onend = () => setStatus('idle');
    utterance.onerror = () => setStatus('idle');

    utteranceRef.current = utterance;
    setStatus('playing');
    window.speechSynthesis.speak(utterance);
  };

  const handlePause = () => {
    if (!supported) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setStatus('paused');
    }
  };

  const handleResume = () => {
    if (!supported) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setStatus('playing');
    }
  };

  const handleRateChange = (nextRate: number) => {
    setRate(nextRate);
    // Restart cleanly at new speed if currently playing so speed updates immediately
    if (status === 'playing') {
      window.speechSynthesis.cancel();
      const targetLang = language === 'en' ? 'en-US' : 'id-ID';
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = targetLang;
      utterance.rate = nextRate;
      const voice = selectVoice(targetLang);
      if (voice) utterance.voice = voice;
      utterance.onend = () => setStatus('idle');
      utterance.onerror = () => setStatus('idle');
      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    }
  };

  if (!supported) {
    return (
      <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
        <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Peramban ini tidak mendukung Web Speech API untuk narator suara.</span>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-sky-200/80 bg-sky-50/70 ${
        compact ? 'px-3 py-2' : 'px-3.5 py-2.5'
      }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <Volume2 className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
        <span className="text-xs font-semibold text-sky-900 truncate">{label}</span>
        <span className="text-[11px] font-mono text-teal-700 shrink-0">
          {language === 'en' ? 'en-US' : 'id-ID'}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {status === 'idle' && (
          <button
            type="button"
            onClick={handlePlay}
            aria-label={`Putar ${label}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Play</span>
          </button>
        )}

        {status === 'playing' && (
          <button
            type="button"
            onClick={handlePause}
            aria-label={`Jeda ${label}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Pause</span>
          </button>
        )}

        {status === 'paused' && (
          <button
            type="button"
            onClick={handleResume}
            aria-label={`Lanjutkan ${label}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>
        )}

        <button
          type="button"
          onClick={stopSpeech}
          disabled={status === 'idle'}
          aria-label={`Hentikan ${label}`}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
            status === 'idle'
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 cursor-pointer'
          }`}
        >
          <Square className="w-3 h-3" aria-hidden="true" />
          <span>Stop</span>
        </button>

        <div className="flex items-center gap-1.5 ml-1">
          <label htmlFor={`speed-${label}`} className="text-[11px] font-medium text-slate-600 sr-only">
            Kecepatan narator
          </label>
          <select
            id={`speed-${label}`}
            value={rate}
            onChange={(e) => handleRateChange(Number(e.target.value))}
            aria-label="Kecepatan membaca narator"
            className="px-2 py-1.5 rounded-lg bg-white border border-sky-200 text-xs font-mono font-semibold text-sky-900 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
          >
            {SPEED_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}x
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
