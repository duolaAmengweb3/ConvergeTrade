'use client';

import { useI18n } from '@/lib/i18n/context';
import { Locale, locales } from '@/lib/i18n';

interface LanguageSwitcherProps {
  className?: string;
}

export default function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const { locale, setLocale } = useI18n();

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {locales.map((loc, index) => (
        <span key={loc.code} className="flex items-center">
          <button
            onClick={() => setLocale(loc.code as Locale)}
            className={`px-2 py-1 text-sm transition-colors ${
              locale === loc.code
                ? 'text-accent-gold font-medium'
                : 'text-text-secondary/60 hover:text-text-secondary'
            }`}
          >
            {loc.nativeName}
          </button>
          {index < locales.length - 1 && (
            <span className="text-text-secondary/30">|</span>
          )}
        </span>
      ))}
    </div>
  );
}
