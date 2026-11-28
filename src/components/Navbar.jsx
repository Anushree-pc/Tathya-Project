import React from 'react';
import {
  ShieldCheck,
  Home,
  Utensils,
  Newspaper,
  HeartPulse,
  Trophy,
  GraduationCap,
  Settings,
} from 'lucide-react';
import { CATEGORIES } from '../data/constants';

const CATEGORY_ICONS = {
  Food: Utensils,
  News: Newspaper,
  Health: HeartPulse,
  Sports: Trophy,
  Education: GraduationCap,
};

export default function Navbar({
  selectedCategory,
  onSelectCategory,
  onHomeClick,
  onOpenSettings,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 shadow-[0_2px_16px_rgba(15,23,42,0.04)] backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Left: Logo + Home */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onHomeClick}
              className="group flex items-center gap-2.5 text-left focus:outline-none"
              aria-label="Tathya Home"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white shadow-md shadow-blue-900/20 ring-1 ring-white/60 transition-transform duration-200 group-hover:scale-105">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-slate-950">
                Tathya
              </span>
            </button>

            <div className="h-5 w-px bg-slate-200 hidden sm:block" />

            <button
              type="button"
              onClick={onHomeClick}
              className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-medium text-slate-600 transition-all hover:bg-blue-50 hover:text-blue-700"
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </button>
          </div>

          {/* Center (Desktop): 5 interactive category tabs */}
          <nav
            aria-label="Claim categories"
            className="hidden lg:flex items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/70 p-1 shadow-inner shadow-slate-900/[0.02]"
          >
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-white text-blue-700 shadow-sm ring-1 ring-slate-200/80'
                        : 'text-slate-600 hover:bg-white/70 hover:text-blue-700'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: How It Works, About, Settings */}
          <div className="flex items-center gap-1 sm:gap-2">
            <a
              href="#how-it-works"
              className="rounded-xl px-2.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
            >
              How It Works
            </a>
            <a
              href="#about"
              className="hidden sm:inline-block rounded-xl px-2.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
            >
              About
            </a>
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md"
              aria-label="Settings"
            >
              <Settings className="h-4 w-4 text-slate-600" />
              <span className="hidden sm:inline">Settings</span>
            </button>
          </div>
        </div>

        {/* Sub-nav (Mobile & Tablet): 5 interactive category tabs */}
        <nav
          aria-label="Claim categories mobile"
          className="flex lg:hidden items-center gap-1.5 overflow-x-auto pb-2.5 pt-0.5 no-scrollbar"
        >
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? 'border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 shadow-sm'
                    : 'border-slate-200/80 bg-white/90 text-slate-600 hover:border-blue-200 hover:bg-blue-50/70 hover:text-blue-700'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
