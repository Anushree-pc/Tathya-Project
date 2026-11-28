import React, { useEffect, useState } from 'react';
import { X, Trash2, Sparkles, Database, SlidersHorizontal, Check } from 'lucide-react';

export default function SettingsModal({
  isOpen,
  onClose,
  detailLevel,
  onChangeDetailLevel,
  demoMode,
  onChangeDemoMode,
  onClearHistory,
  recentCount,
  serverHasApiKey,
}) {
  const [clearedFeedback, setClearedFeedback] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClear = () => {
    onClearHistory();
    setClearedFeedback(true);
    setTimeout(() => setClearedFeedback(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-fade-up w-full max-w-md overflow-hidden rounded-3xl border border-white/70 bg-white shadow-2xl shadow-slate-950/25"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-blue-50/80 to-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-sm">
              <SlidersHorizontal className="h-4 w-4" />
            </span>
            <h2 id="settings-modal-title" className="font-display text-lg font-extrabold text-slate-950">
              Settings
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close settings"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Explanation Detail Toggle */}
          <div>
            <label className="block text-sm font-semibold text-slate-900">
              Explanation Detail
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              Choose how detailed each claim explanation and evidence summary should be.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
              {['Concise', 'Detailed'].map((level) => {
                const active = detailLevel === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => onChangeDetailLevel(level)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                      active
                        ? 'bg-white text-blue-700 shadow-sm ring-1 ring-slate-200/80'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mode Toggle */}
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-sm font-semibold text-slate-900">
                Verification Mode
              </label>
              {serverHasApiKey === false && (
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700 ring-1 ring-amber-200">
                  No API Key Detected
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Use Live AI Search with Google Search grounding, or switch to Demo Mock Mode for offline presentations.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => onChangeDemoMode(false)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  !demoMode
                    ? 'bg-white text-blue-700 shadow-sm ring-1 ring-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Live AI Search</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeDemoMode(true)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  demoMode
                    ? 'bg-white text-blue-700 shadow-sm ring-1 ring-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Database className="h-3.5 w-3.5" />
                <span>Demo Mock Mode</span>
              </button>
            </div>
          </div>

          {/* Reset Button */}
          <div className="border-t border-slate-100 pt-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">Session History</p>
                <p className="text-xs text-slate-500">
                  {recentCount === 0
                    ? 'No recent checks saved in this browser.'
                    : `${recentCount} recent check${recentCount === 1 ? '' : 's'} saved locally.`}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClear}
                disabled={recentCount === 0 && !clearedFeedback}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {clearedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Cleared</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="h-4 w-4" />
                    <span>Clear Recent Checks</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
