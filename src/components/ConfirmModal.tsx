import { useEffect } from 'react';
import { X, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  variant?: 'danger' | 'primary';
  confirmLabel: string;
  cancelLabel?: string;
  details?: Array<{ label: string; value: string | number; tone?: 'blue' | 'teal' | 'amber' | 'slate' }>;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  open,
  title,
  description,
  variant = 'primary',
  confirmLabel,
  cancelLabel = 'Batal',
  details,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-sky-100 shadow-2xl overflow-hidden">
        <div className="px-6 pt-6 pb-4 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div
              className={`mt-0.5 p-2 rounded-xl shrink-0 ${
                variant === 'danger'
                  ? 'bg-rose-50 text-rose-600'
                  : 'bg-sky-50 text-sky-700'
              }`}
            >
              {variant === 'danger' ? (
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2
                id="confirm-modal-title"
                className="font-display text-lg font-bold text-slate-900"
              >
                {title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Tutup dialog konfirmasi"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {details && details.length > 0 && (
          <div className="mx-6 mb-5 grid grid-cols-3 gap-2.5">
            {details.map((item) => {
              const colorClass =
                item.tone === 'teal'
                  ? 'bg-teal-50 border-teal-200 text-teal-800'
                  : item.tone === 'amber'
                  ? 'bg-amber-50 border-amber-200 text-amber-800'
                  : item.tone === 'blue'
                  ? 'bg-sky-50 border-sky-200 text-sky-900'
                  : 'bg-slate-50 border-slate-200 text-slate-700';
              return (
                <div
                  key={item.label}
                  className={`rounded-xl border px-3 py-2.5 text-center ${colorClass}`}
                >
                  <p className="font-display text-xl font-extrabold tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-[11px] font-medium mt-0.5 leading-tight">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-5 py-2.5 rounded-xl text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              variant === 'danger'
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-gradient-to-r from-blue-700 to-teal-600 hover:from-blue-800 hover:to-teal-700'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
