import React from 'react';
import {
  Clock,
  ChevronRight,
  FileText,
  Image as ImageIcon,
  FileSpreadsheet,
  Trash2,
} from 'lucide-react';
import { CATEGORIES, STATUS_STYLES } from '../data/constants';

const INPUT_TYPE_ICONS = {
  text: FileText,
  image: ImageIcon,
  pdf: FileSpreadsheet,
};

export default function RecentChecksSection({
  recentChecks,
  activeFilter,
  onChangeFilter,
  onSelectEntry,
  onDeleteEntry,
}) {
  const filteredChecks =
    activeFilter === 'All'
      ? recentChecks
      : recentChecks.filter((item) => item.category === activeFilter);

  return (
    <section id="recent-checks" className="border-y border-slate-200/70 bg-gradient-to-b from-white to-slate-50/80">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-md shadow-blue-900/15">
            <Clock className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-xl font-extrabold tracking-tight text-slate-950">Recent Checks</h2>
            <p className="text-xs text-slate-500">
              Saved locally in this browser session. Click any item to reopen its evidence cards.
            </p>
          </div>
        </div>

        {/* Filter Pills including All */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white/80 p-1.5 shadow-sm">
          {['All', ...CATEGORIES.map((c) => c.id)].map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onChangeFilter(cat)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${active
                  ? 'border-blue-700 bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-md shadow-blue-900/15'
                  : 'border-transparent bg-transparent text-slate-600 hover:border-slate-200 hover:bg-slate-50 hover:text-blue-700'
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {filteredChecks.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white/80 px-6 py-10 text-center shadow-sm">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-blue-100">
            <FileText className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-semibold text-slate-700">
            {recentChecks.length === 0
              ? 'No claims checked yet in this session.'
              : `No recent checks found in the "${activeFilter}" category.`}
          </p>
          <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-500">
            Paste text, upload an image or PDF above, or click “Example Claim” to run your first check.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid min-w-0 grid-cols-1 gap-3">
          {filteredChecks.map((entry) => {
            const uniqueStatuses = Array.from(
              new Set((entry.claims || []).map((c) => c.status))
            );
            const TypeIcon = INPUT_TYPE_ICONS[entry.inputMode || 'text'] || FileText;
            const displayLabel =
              entry.inputText ||
              (entry.attachmentName
                ? `${entry.inputMode === 'pdf' ? 'PDF' : 'Image'}: ${entry.attachmentName}`
                : 'Checked claim');

            return (
              <div
                key={entry.id}
                className="group relative flex w-full min-w-0 items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-900/[0.025] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/[0.06]"
              >
                <button
                  type="button"
                  onClick={() => onSelectEntry(entry)}
                  className="flex min-w-0 flex-1 items-center justify-between gap-4 rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                        {entry.category}
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white px-2 py-0.5 text-[11px] font-medium uppercase text-slate-500">
                        <TypeIcon className="h-3 w-3" />
                        <span>{entry.inputMode || 'text'}</span>
                      </span>

                      {uniqueStatuses.map((status) => {
                        const style =
                          STATUS_STYLES[status] || STATUS_STYLES['Insufficient evidence'];
                        return (
                          <span
                            key={status}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                            <span>{status}</span>
                          </span>
                        );
                      })}

                      <span className="text-xs text-slate-400">
                        {new Date(entry.timestamp).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    <p className="mt-2 truncate text-sm font-semibold text-slate-800 group-hover:text-blue-700">
                      {displayLabel}
                    </p>
                  </div>

                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600" />
                </button>

                {onDeleteEntry && (
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    aria-label="Remove from recent checks"
                    className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                    title="Remove check"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
      </div>
    </section>
  );
}
