'use client';

import Hero from '@/components/landing/Hero';
import ValueCards from '@/components/landing/ValueCards';
import ExampleCarousel from '@/components/landing/ExampleCarousel';
import Link from 'next/link';
import InkFlowBackground from '@/components/ui/InkFlowBackground';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { useTranslation } from '@/lib/i18n/context';

export default function Home() {
  const t = useTranslation();

  return (
    <div className="min-h-screen relative">
      {/* Language Switcher - Fixed Position */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSwitcher />
      </div>

      <InkFlowBackground />
      <Hero />
      <ValueCards />
      <ExampleCarousel />

      {/* Footer */}
      <footer className="py-16 px-4 border-t border-border relative bg-bg-primary">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-gold/20 to-transparent"></div>
        <div className="max-w-3xl mx-auto text-center">

          <div className="mb-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-4xl text-accent-gold font-serif">{t.nav.bagua}</span>
          </div>

          {/* Links */}
          <div className="flex justify-center gap-8 mb-8 font-serif text-sm tracking-widest">
            <Link
              href="/history"
              className="text-text-secondary hover:text-accent-gold transition-colors"
            >
              {t.nav.history}
            </Link>
            <a
              href="#"
              className="text-text-secondary hover:text-accent-gold transition-colors"
            >
              {t.nav.guide}
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-8">
            <a
              href="https://t.me/dsa885"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-border hover:border-accent-gold/50 flex items-center justify-center text-text-secondary hover:text-accent-gold transition-all duration-300 hover:scale-110"
              title="Telegram"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>
            <a
              href="https://x.com/hunterweb303"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-border hover:border-accent-gold/50 flex items-center justify-center text-text-secondary hover:text-accent-gold transition-all duration-300 hover:scale-110"
              title="X (Twitter)"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>

          {/* Disclaimer */}
          <div className="text-xs text-text-secondary/50 space-y-3 font-light leading-relaxed max-w-lg mx-auto">
            <p>{t.footer.privacy}</p>
            <p>{t.footer.disclaimer}</p>
          </div>

          {/* Copyright */}
          <p className="mt-8 text-text-secondary/30 text-[10px] tracking-[0.2em] uppercase">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
        </div>
      </footer>
    </div>
  );
}
