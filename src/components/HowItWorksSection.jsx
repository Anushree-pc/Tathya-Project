import React from 'react';
import { ClipboardList, SearchCheck, FileCheck2 } from 'lucide-react';

const STEPS = [
  {
    number: 'Step 1',
    title: 'Select a category and paste a claim.',
    detail:
      'Pick Food, News, Health, Sports, or Education and provide text, an image screenshot, or a PDF document so Tathya knows which authorities to prioritize.',
    icon: ClipboardList,
  },
  {
    number: 'Step 2',
    title: 'Tathya searches for relevant, credible sources.',
    detail:
      'Individual factual statements are extracted and cross-checked against live web sources using Google Search grounding.',
    icon: SearchCheck,
  },
  {
    number: 'Step 3',
    title: 'Review the evidence, verdict, and original sources.',
    detail:
      'Inspect a plain-English explanation, evidence summary, known limitations, and clickable links to open the primary sources yourself.',
    icon: FileCheck2,
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-t border-blue-100/70 bg-gradient-to-b from-white via-blue-50/25 to-white py-16 sm:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-indigo-200/25 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <p className="inline-flex items-center rounded-full border border-blue-200 bg-white/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-700 shadow-sm">
            A clearer way to check
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Transparent claim verification in three steps
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            From a claim to credible sources, with the evidence kept in view at every step.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-md shadow-slate-900/[0.025] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/[0.07] sm:p-7"
              >
                <span aria-hidden="true" className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-blue-100/80 to-indigo-100/50 transition-transform duration-300 group-hover:scale-125" />
                <div className="flex items-center justify-between">
                  <span className="relative rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-200/70">
                    {step.number}
                  </span>
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-md shadow-blue-900/15 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="relative mt-5 font-display text-lg font-bold leading-snug text-slate-950">
                  {step.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-slate-600">
                  {step.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
