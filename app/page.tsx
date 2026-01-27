'use client';

import Hero from '@/components/landing/Hero';
import ValueCards from '@/components/landing/ValueCards';
import ExampleCarousel from '@/components/landing/ExampleCarousel';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <ValueCards />
      <ExampleCarousel />

      {/* Footer */}
      <footer className="py-16 px-4 border-t border-border relative bg-bg-primary">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-gold/20 to-transparent"></div>
        <div className="max-w-3xl mx-auto text-center">

          <div className="mb-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-4xl text-accent-gold font-serif">卦</span>
          </div>

          {/* Links */}
          <div className="flex justify-center gap-8 mb-8 font-serif text-sm tracking-widest">
            <Link
              href="/history"
              className="text-text-secondary hover:text-accent-gold transition-colors"
            >
              历史图谱
            </Link>
            <a
              href="#"
              className="text-text-secondary hover:text-accent-gold transition-colors"
            >
              堪舆指南
            </a>
          </div>

          {/* Disclaimer */}
          <div className="text-xs text-text-secondary/50 space-y-3 font-light leading-relaxed max-w-lg mx-auto">
            <p>
              <strong className="text-text-secondary/70">隐私声明：</strong>
              影像仅供即时演算，过眼云烟，不留痕迹。
              EXIF 信息（天干地支）将于上传前自动抹除。
            </p>
            <p>
              <strong className="text-text-secondary/70">免责声明：</strong>
              风水乃环境之学，本归盘仅供参考。
              商场如战场，盈亏自负，慎之。
            </p>
          </div>

          {/* Copyright */}
          <p className="mt-8 text-text-secondary/30 text-[10px] tracking-[0.2em] uppercase">
            © {new Date().getFullYear()} 万象归盘 · ConvergeTrade
          </p>
        </div>
      </footer>
    </div>
  );
}
