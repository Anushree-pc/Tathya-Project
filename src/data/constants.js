export const CATEGORIES = [
  { id: 'Food', label: 'Food', description: 'Nutrition, food safety & diet claims' },
  { id: 'News', label: 'News', description: 'Current events, viral posts & public records' },
  { id: 'Health', label: 'Health', description: 'Medical, wellness & public health claims' },
  { id: 'Sports', label: 'Sports', description: 'Records, scores, transfers & stats' },
  { id: 'Education', label: 'Education', description: 'Learning science, policy & academic claims' },
];

export const EXAMPLE_CLAIMS = {
  Food: 'Drinking warm lemon water every morning melts body fat within two weeks. Also, the FDA classifies raw honey as safe for infants under 12 months.',
  News: 'A viral post claims the Eiffel Tower was permanently closed to visitors in 2025 due to structural collapse, and that Paris banned all electric scooters from public rental schemes in 2023.',
  Health: 'Taking high-dose Vitamin C supplements prevents catching the common cold in the general population, while regular brisk walking lowers cardiovascular disease risk.',
  Sports: 'Usain Bolt still holds the men’s 100m world record of 9.58 seconds set in Berlin in 2009, and Lionel Messi has won 10 Ballon d’Or awards.',
  Education: 'Studies show students only learn effectively through one fixed "learning style" like visual or auditory, whereas spacing study sessions over multiple days improves long-term retention.',
};

export const STATUS_STYLES = {
  'Sources support this': {
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200 ring-1 ring-emerald-600/15',
    dot: 'bg-emerald-500',
    accentBorder: 'border-l-emerald-500',
  },
  'Sources contradict this': {
    badge: 'bg-rose-50 text-rose-800 border-rose-200 ring-1 ring-rose-600/15',
    dot: 'bg-rose-500',
    accentBorder: 'border-l-rose-500',
  },
  'Mixed evidence': {
    badge: 'bg-amber-50 text-amber-800 border-amber-200 ring-1 ring-amber-600/15',
    dot: 'bg-amber-500',
    accentBorder: 'border-l-amber-500',
  },
  'Insufficient evidence': {
    badge: 'bg-slate-100 text-slate-700 border-slate-200 ring-1 ring-slate-500/15',
    dot: 'bg-slate-400',
    accentBorder: 'border-l-slate-400',
  },
};

export const STORAGE_KEYS = {
  RECENT_CHECKS: 'tathya_recent_checks_v1',
  SETTINGS: 'tathya_settings_v1',
};
