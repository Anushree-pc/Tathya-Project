import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  HelpCircle,
  ExternalLink,
  Info,
  RotateCcw,
  BookOpen,
  Copy,
  Check,
} from 'lucide-react';
import { STATUS_STYLES } from '../data/constants';

const STATUS_ICONS = {
  'Sources support this': CheckCircle2,
  'Sources contradict this': XCircle,
  'Mixed evidence': AlertTriangle,
  'Insufficient evidence': HelpCircle,
};

export default function ClaimResultCard({ result, index, total, onCheckAnother }) {
  const [copied, setCopied] = useState(false);
  const style = STATUS_STYLES[result.status] || STATUS_STYLES['Insufficient evidence'];
  const StatusIcon = STATUS_ICONS[result.status] || HelpCircle;

  const handleCopySummary = async () => {
    const summaryText = [
      `Claim: "${result.claim}"`,
      `Category: ${result.category}`,
      `Verdict: ${result.status}`,
      `Explanation: ${result.explanation}`,
      `Evidence Summary: ${result.evidenceSummary}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <article
      style={{ animationDelay: `${index * 70}ms` }}
      className={`animate-fade-up rounded-3xl border border-slate-200/80 border-l-4 ${style.accentBorder} bg-white p-5 shadow-lg shadow-slate-900/[0.035] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-900/[0.07] sm:p-7`}
    >
      {/* Top Meta Row: Status Badge + Category Tag + Copy */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${style.badge}`}
          >
            <StatusIcon className="h-3.5 w-3.5" />
            <span>{result.status}</span>
          </span>

          <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700">
            {result.category}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {total > 1 && (
            <span className="text-xs font-medium text-slate-400">
              Claim {index + 1} of {total}
            </span>
          )}
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            title="Copy claim verdict"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Extracted Claim Text */}
      <div className="mt-5 rounded-2xl border border-blue-100/80 bg-gradient-to-br from-blue-50/70 via-white to-indigo-50/40 p-4 sm:p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-700/80">
          Extracted Claim
        </p>
        <blockquote className="mt-2 text-lg font-bold leading-snug text-slate-900 sm:text-xl">
          “{result.claim}”
        </blockquote>
      </div>

      {/* Explanation & Evidence Summary */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50/70 to-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-md">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky-800">
            Short Explanation
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {result.explanation}
          </p>
        </div>

        <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/60 to-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-md">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-800">
            Evidence Summary
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {result.evidenceSummary}
          </p>
        </div>
      </div>

      {/* Sources List */}
      <div className="mt-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-600">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Retrieved Sources</span>
          </div>
          {result.sources?.length > 0 && (
            <span className="text-xs font-medium text-slate-400">
              {result.sources.length} source{result.sources.length === 1 ? '' : 's'}
            </span>
          )}
        </div>

        {result.sources && result.sources.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {result.sources.map((src, idx) => (
              <li
                key={`${src.url}-${idx}`}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 transition-all hover:border-blue-200 hover:bg-blue-50/30 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">
                      {src.sourceName || 'Web Source'}
                    </span>
                    {src.date && (
                      <>
                        <span aria-hidden="true">•</span>
                        <span>{src.date}</span>
                      </>
                    )}
                  </div>
                  <p className="mt-1 truncate text-sm font-semibold text-slate-900">
                    {src.title || src.url}
                  </p>
                </div>

                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 transition-all hover:border-blue-300 hover:bg-blue-100 hover:shadow-sm sm:self-center"
                >
                  <span>Open Source</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-4 py-4 text-sm text-slate-500">
            No direct external web URLs were returned for this claim.
          </p>
        )}
      </div>

      {/* Limitations Note */}
      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-200/80 bg-amber-50/60 px-4 py-3.5 text-xs leading-relaxed text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <div>
          <span className="font-semibold text-slate-700">Limitations: </span>
          <span>
            {result.limitationsNote ||
              'Available sources do not provide conclusive evidence on this claim.'}
          </span>
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-5 flex justify-end border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={onCheckAnother}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Check Another Claim</span>
        </button>
      </div>
    </article>
  );
}
