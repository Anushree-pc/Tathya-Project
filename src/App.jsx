import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Loader2,
  AlertTriangle,
  Database,
  Utensils,
  Newspaper,
  HeartPulse,
  Trophy,
  GraduationCap,
  Paperclip,
} from 'lucide-react';
import Navbar from './components/Navbar';
import SettingsModal from './components/SettingsModal';
import ClaimInputCard from './components/ClaimInputCard';
import ClaimResultCard from './components/ClaimResultCard';
import RecentChecksSection from './components/RecentChecksSection';
import HowItWorksSection from './components/HowItWorksSection';
import FooterSection from './components/FooterSection';
import {
  CATEGORIES,
  EXAMPLE_CLAIMS,
  STATUS_STYLES,
  STORAGE_KEYS,
} from './data/constants';

const CATEGORY_ICONS = {
  Food: Utensils,
  News: Newspaper,
  Health: HeartPulse,
  Sports: Trophy,
  Education: GraduationCap,
};

function loadSavedSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return { detailLevel: 'Concise', demoMode: false };
    const parsed = JSON.parse(raw);
    return {
      detailLevel: parsed.detailLevel === 'Detailed' ? 'Detailed' : 'Concise',
      demoMode: Boolean(parsed.demoMode),
    };
  } catch {
    return { detailLevel: 'Concise', demoMode: false };
  }
}

function loadRecentChecks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECENT_CHECKS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const initialSettings = loadSavedSettings();

  const [selectedCategory, setSelectedCategory] = useState('Health');
  const [inputMode, setInputMode] = useState('text');
  const [inputText, setInputText] = useState('');
  const [attachment, setAttachment] = useState(null);

  const [detailLevel, setDetailLevel] = useState(initialSettings.detailLevel);
  const [demoMode, setDemoMode] = useState(initialSettings.demoMode);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeResult, setActiveResult] = useState(null);
  const [verdictFilter, setVerdictFilter] = useState('All');
  const [recentChecks, setRecentChecks] = useState(loadRecentChecks);
  const [historyFilter, setHistoryFilter] = useState('All');

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [serverHasApiKey, setServerHasApiKey] = useState(null);

  const textareaRef = useRef(null);
  const inputSectionRef = useRef(null);
  const resultsSectionRef = useRef(null);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.hasApiKey === 'boolean') {
          setServerHasApiKey(data.hasApiKey);
        }
      })
      .catch(() => {
        setServerHasApiKey(null);
      });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.SETTINGS,
        JSON.stringify({ detailLevel, demoMode })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [detailLevel, demoMode]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.RECENT_CHECKS,
        JSON.stringify(recentChecks)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [recentChecks]);

  const handleHomeClick = () => {
    setActiveResult(null);
    setVerdictFilter('All');
    setErrorMsg('');
    setHistoryFilter('All');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExampleClaim = () => {
    setErrorMsg('');
    setInputMode('text');
    setInputText(EXAMPLE_CLAIMS[selectedCategory] || EXAMPLE_CLAIMS.News);
    textareaRef.current?.focus();
  };

  const handleCheckAnother = () => {
    setActiveResult(null);
    setVerdictFilter('All');
    setErrorMsg('');
    setInputText('');
    setAttachment(null);
    inputSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      if (inputMode === 'text') {
        textareaRef.current?.focus();
      }
    }, 250);
  };

  const handleClearHistory = () => {
    setRecentChecks([]);
    setHistoryFilter('All');
    try {
      localStorage.removeItem(STORAGE_KEYS.RECENT_CHECKS);
    } catch {
      // Ignore storage errors
    }
  };

  const handleDeleteRecent = (id) => {
    setRecentChecks((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckClaim = async (e) => {
    e.preventDefault();
    const trimmed = inputText.trim();

    if (inputMode === 'text' && !trimmed) {
      setErrorMsg('Please paste a claim, post, or headline before clicking Check Claim.');
      textareaRef.current?.focus();
      return;
    }

    if (inputMode === 'image' && (!attachment || attachment.mimeType === 'application/pdf')) {
      setErrorMsg('Please upload an image (or click "Try Sample Image") before checking.');
      return;
    }

    if (inputMode === 'pdf' && (!attachment || attachment.mimeType !== 'application/pdf')) {
      setErrorMsg('Please upload a PDF document (or click "Try Sample PDF") before checking.');
      return;
    }

    setErrorMsg('');
    setIsLoading(true);
    setActiveResult(null);
    setVerdictFilter('All');

    try {
      const activeAttachment =
        inputMode === 'text' || !attachment
          ? null
          : {
              name: attachment.name,
              mimeType: attachment.mimeType,
              data: attachment.data,
            };

      const response = await fetch('/api/check-claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmed,
          category: selectedCategory,
          detailLevel,
          demoMode,
          attachment: activeAttachment,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || 'Failed to verify claim.');
      }

      const resultBundle = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: Date.now(),
        category: selectedCategory,
        inputMode,
        attachmentName: activeAttachment ? activeAttachment.name : null,
        inputText: trimmed,
        detailLevel,
        mode: data.mode || (demoMode ? 'mock' : 'live'),
        notice: data.notice || null,
        claims: Array.isArray(data.claims) ? data.claims : [],
      };

      setActiveResult(resultBundle);
      setRecentChecks((prev) => [resultBundle, ...prev].slice(0, 25));

      setTimeout(() => {
        resultsSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    } catch (err) {
      setErrorMsg(
        err?.message || 'Something went wrong while checking this claim. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectRecent = (entry) => {
    setErrorMsg('');
    setSelectedCategory(entry.category);
    setInputMode(entry.inputMode || 'text');
    setInputText(entry.inputText || '');
    setAttachment(null);
    setVerdictFilter('All');
    setActiveResult(entry);
    setTimeout(() => {
      resultsSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 80);
  };

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);
  const claimsList = activeResult?.claims || [];
  const visibleClaims =
    verdictFilter === 'All'
      ? claimsList
      : claimsList.filter((c) => c.status === verdictFilter);

  const verdictCounts = claimsList.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f9fd] text-slate-900">
      <Navbar
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setErrorMsg('');
        }}
        onHomeClick={handleHomeClick}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <main className="flex-1">
        {/* Hero & Input Section ("Check a Claim") */}
        <section
          ref={inputSectionRef}
          aria-labelledby="hero-heading"
          className="hero-grid-bg relative overflow-hidden border-b border-blue-100/70 bg-gradient-to-br from-white via-blue-50/55 to-indigo-50/40 py-10 sm:py-14"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-300/25 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-28 h-96 w-96 rounded-full bg-violet-200/25 blur-3xl" />
          <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Currently selected category badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-blue-800 shadow-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse-ring" />
                <span>Category: {selectedCategory}</span>
                {activeCategoryObj && (
                  <span className="hidden sm:inline font-normal text-blue-700/80">
                    — {activeCategoryObj.description}
                  </span>
                )}
              </div>

              {/* Active mode pill */}
              <button
                type="button"
                onClick={() => setIsSettingsOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/75 px-3.5 py-1.5 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur transition-all hover:border-blue-200 hover:bg-white hover:text-blue-700 hover:shadow-md"
              >
                {demoMode || serverHasApiKey === false ? (
                  <>
                    <Database className="h-3.5 w-3.5 text-amber-600" />
                    <span>Demo Mock Mode • {detailLevel}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                    <span>Live AI Search • {detailLevel}</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                Check a Claim
              </p>
              <h1
                id="hero-heading"
                className="mt-2 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl"
              >
                Verify online claims <span className="bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 bg-clip-text text-transparent">with real evidence.</span>
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Check a post, screenshot, or PDF against credible sources—then review the evidence for yourself.
              </p>
            </div>

            {/* Interactive Category Pills inside Hero */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setErrorMsg('');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                      isActive
                          ? 'border-blue-700 bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-md shadow-blue-900/15'
                        : 'border-slate-200/80 bg-white/85 text-slate-600 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:text-blue-700 hover:shadow-md'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <ClaimInputCard
              selectedCategory={selectedCategory}
              inputMode={inputMode}
              onChangeInputMode={setInputMode}
              inputText={inputText}
              onChangeInputText={setInputText}
              attachment={attachment}
              onChangeAttachment={setAttachment}
              onExampleClaim={handleExampleClaim}
              onSubmit={handleCheckClaim}
              onError={setErrorMsg}
              isLoading={isLoading}
              textareaRef={textareaRef}
            />

            {errorMsg && (
              <div
                role="alert"
                className="animate-fade-up mt-4 flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-white px-4 py-3.5 text-sm text-rose-800 shadow-sm"
              >
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            <p className="mt-4 text-xs text-slate-500 sm:text-sm">
              Tathya is not a decision-maker; it surfaces evidence and sources so you can decide.
            </p>
          </div>
        </section>

        {/* Loading State */}
        {isLoading && (
          <section
            aria-live="polite"
            className="mx-auto max-w-4xl px-4 py-10 sm:px-6"
          >
            <div className="animate-fade-up rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-white to-blue-50/60 p-6 shadow-xl shadow-blue-900/[0.04] sm:p-8">
              <div className="flex flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-700/20 ring-4 ring-blue-100/60">
                  <Loader2 className="h-6 w-6 animate-spin" />
                </div>
                <p className="mt-4 font-display text-base font-semibold text-slate-900">
                  Analyzing claim… searching for credible sources…
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {inputMode === 'image'
                    ? `Reading visual text & cross-checking ${selectedCategory} references`
                    : inputMode === 'pdf'
                    ? `Scanning PDF document & cross-checking ${selectedCategory} references`
                    : `Extracting individual factual statements and checking ${selectedCategory} references`}
                </p>
              </div>

              {/* Clean Skeleton Cards */}
              <div className="mt-8 space-y-4">
                <div className="h-5 w-40 animate-pulse rounded-full bg-slate-100" />
                <div className="h-6 w-3/4 animate-pulse rounded-lg bg-slate-100" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="h-24 animate-pulse rounded-xl bg-slate-100" />
                  <div className="h-24 animate-pulse rounded-xl bg-slate-100" />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Results Section */}
        {!isLoading && activeResult && (
          <section
            ref={resultsSectionRef}
            aria-live="polite"
            className="mx-auto max-w-4xl px-4 pt-10 pb-4 sm:px-6"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur sm:p-5">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-md shadow-blue-900/15">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">Verification Results</h2>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>
                    {claimsList.length} factual claim
                    {claimsList.length === 1 ? '' : 's'} extracted in{' '}
                    <span className="font-semibold text-slate-700">
                      {activeResult.category}
                    </span>{' '}
                    ({activeResult.detailLevel} view)
                  </span>
                  {activeResult.attachmentName && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 font-medium text-slate-700">
                      <Paperclip className="h-3 w-3 text-slate-400" />
                      <span>{activeResult.attachmentName}</span>
                    </span>
                  )}
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-sm ${
                  activeResult.mode === 'live'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-amber-200 bg-amber-50 text-amber-800'
                }`}
              >
                {activeResult.mode === 'live' ? (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Live Google Search Grounding</span>
                  </>
                ) : (
                  <>
                    <Database className="h-3.5 w-3.5" />
                    <span>Demo Mock Mode</span>
                  </>
                )}
              </span>
            </div>

            {/* Interactive Verdict Filter Bar (when multiple claims extracted) */}
            {claimsList.length > 1 && (
              <div className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-sm">
                <button
                  type="button"
                  onClick={() => setVerdictFilter('All')}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                    verdictFilter === 'All'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  All ({claimsList.length})
                </button>
                {Object.entries(verdictCounts).map(([status, count]) => {
                  const style =
                    STATUS_STYLES[status] || STATUS_STYLES['Insufficient evidence'];
                  const active = verdictFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setVerdictFilter(active ? 'All' : status)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all ${
                        active
                          ? `${style.badge} ring-2 ring-offset-1 ring-blue-500/30`
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                      <span>
                        {status} ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {activeResult.notice && (
              <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>{activeResult.notice}</span>
              </div>
            )}

            <div className="space-y-6">
              {visibleClaims.map((claimItem, index) => (
                <ClaimResultCard
                  key={`${activeResult.id}-${index}`}
                  result={claimItem}
                  index={index}
                  total={visibleClaims.length}
                  onCheckAnother={handleCheckAnother}
                />
              ))}
            </div>
          </section>
        )}

        {/* Recent Checks Section */}
        <RecentChecksSection
          recentChecks={recentChecks}
          activeFilter={historyFilter}
          onChangeFilter={setHistoryFilter}
          onSelectEntry={handleSelectRecent}
          onDeleteEntry={handleDeleteRecent}
        />

        {/* How It Works Section */}
        <HowItWorksSection />
      </main>

      <FooterSection />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        detailLevel={detailLevel}
        onChangeDetailLevel={setDetailLevel}
        demoMode={demoMode}
        onChangeDemoMode={setDemoMode}
        onClearHistory={handleClearHistory}
        recentCount={recentChecks.length}
        serverHasApiKey={serverHasApiKey}
      />
    </div>
  );
}
