export type Locale = 'zh' | 'en';

export const defaultLocale: Locale = 'zh';

export const locales: { code: Locale; name: string; nativeName: string }[] = [
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'en', name: 'English', nativeName: 'English' },
];

export function getLocaleFromStorage(): Locale {
  if (typeof window === 'undefined') return defaultLocale;
  const stored = localStorage.getItem('converge-locale');
  if (stored === 'zh' || stored === 'en') return stored;
  return defaultLocale;
}

export function setLocaleToStorage(locale: Locale): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('converge-locale', locale);
}
