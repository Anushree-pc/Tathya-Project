import React from 'react';
import { ShieldCheck, AlertCircle, Lock } from 'lucide-react';

export default function FooterSection() {
  return (
    <footer
      id="about"
      className="relative overflow-hidden border-t border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-300"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {/* About & Safety Notes */}
          <div>
            <div className="flex items-center gap-2 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300 ring-1 ring-blue-400/20">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-extrabold">About Tathya</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Tathya is an evidence-first claim verification prototype built to help readers quickly separate verifiable facts from viral misinformation by surfacing grounded sources.
            </p>

            <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur">
              <div className="flex items-start gap-2.5 text-xs text-slate-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>AI-generated results are not final proof.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>
                  Insufficient evidence does not automatically mean a claim is false.
                </span>
              </div>
            </div>
          </div>

          {/* Honest Privacy Note */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-xl shadow-black/10 backdrop-blur-sm sm:p-7">
            <div className="flex items-center gap-2 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-300/15">
                <Lock className="h-4 w-4" />
              </span>
              <h3 className="font-display text-base font-bold">Privacy Note</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Text, images, and PDFs you submit to Tathya are processed only in real time for source verification and are not permanently stored on any server. Recent checks remain strictly in your local browser session (<code className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-slate-200">localStorage</code>) and can be wiped anytime from Settings.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Focused strictly on text claim verification — no user accounts, no social-media feed scraping, and no background tracking.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <span>Tathya — Evidence-First Claim Verification Prototype</span>
          <span>Verify primary sources before sharing.</span>
        </div>
      </div>
    </footer>
  );
}
