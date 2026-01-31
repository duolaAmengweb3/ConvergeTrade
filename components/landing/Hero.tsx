'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import BaguaAnimation from '@/components/ui/BaguaAnimation';
import { useTranslation } from '@/lib/i18n/context';

// Floating decorative elements - Using CSS animation for performance
const FloatingElement = ({ delay, duration, x, y, children, fontClass = "font-serif" }: { delay: number; duration: number; x: string; y: string; children: React.ReactNode; fontClass?: string }) => (
  <div
    className={`absolute pointer-events-none select-none animate-float-element ${fontClass}`}
    style={{
      left: x,
      top: y,
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
    }}
  >
    {children}
  </div>
);

export default function Hero() {
  const t = useTranslation();

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-24 md:py-32 bg-bg-primary">

      {/* Background Image - Stylized Ink Landscape */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
        <Image
          src="/assets/hero_ink_bg.png"
          alt="Ink Landscape Background"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/60 via-transparent to-bg-primary" />
      </div>

      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-1">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent-bronze/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-jade/10 rounded-full blur-[120px]" />
      </div>

      {/* Floating Decorative Characters - Using Calligraphy Fonts */}
      <FloatingElement delay={0} duration={8} x="5%" y="20%" fontClass="font-calligraphy">
        <span className="text-7xl md:text-9xl text-accent-bronze/20">易</span>
      </FloatingElement>
      <FloatingElement delay={1} duration={9} x="90%" y="15%" fontClass="font-calligraphy">
        <span className="text-6xl md:text-8xl text-accent-jade/20">道</span>
      </FloatingElement>
      <FloatingElement delay={2} duration={7} x="8%" y="75%" fontClass="font-cursive">
        <span className="text-5xl md:text-7xl text-accent-jade/20">气</span>
      </FloatingElement>
      <FloatingElement delay={1.5} duration={10} x="85%" y="70%" fontClass="font-calligraphy">
        <span className="text-6xl md:text-8xl text-accent-bronze/20">运</span>
      </FloatingElement>
      <FloatingElement delay={0.5} duration={8} x="12%" y="45%" fontClass="font-calligraphy">
        <span className="text-4xl md:text-6xl text-accent-vermilion/15">阴</span>
      </FloatingElement>
      <FloatingElement delay={2.5} duration={9} x="82%" y="40%" fontClass="font-calligraphy">
        <span className="text-4xl md:text-6xl text-accent-vermilion/15">阳</span>
      </FloatingElement>

      {/* Decorative Lines */}
      <div className="absolute left-0 top-1/3 w-32 h-px bg-gradient-to-r from-transparent via-accent-bronze/30 to-transparent z-1" />
      <div className="absolute right-0 top-2/3 w-32 h-px bg-gradient-to-l from-transparent via-accent-jade/30 to-transparent z-1" />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col items-center">

        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-accent-bronze/40 bg-bg-secondary/60 backdrop-blur-md shadow-[0_0_15px_rgba(201,169,98,0.1)]">
            <span className="w-2 h-2 rounded-full bg-accent-jade animate-pulse" />
            <span className="text-sm font-serif text-accent-bronze tracking-[0.3em] font-medium">{t.hero.badge}</span>
            <span className="w-2 h-2 rounded-full bg-accent-bronze animate-pulse" />
          </div>
        </motion.div>

        {/* Title Area - Monumental */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative text-center mb-12 md:mb-20"
        >
          {/* Vertical Decor Text Left */}
          <div className="hidden lg:block absolute -left-36 top-0 h-full w-20 border-r border-accent-bronze/30">
            <div className="writing-vertical-rl text-accent-bronze/60 text-base h-full flex items-center justify-center tracking-[0.6em] font-serif select-none opacity-80">
              观天 · 察地 · 定心
            </div>
          </div>

          {/* Vertical Decor Text Right */}
          <div className="hidden lg:block absolute -right-36 top-0 h-full w-20 border-l border-accent-bronze/30">
            <div className="writing-vertical-rl text-accent-bronze/60 text-base h-full flex items-center justify-center tracking-[0.6em] font-serif select-none opacity-80">
              顺势 · 而为 · 归一
            </div>
          </div>

          {/* Main Seal/Stamp */}
          <motion.div
            initial={{ opacity: 0, scale: 1.5, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 5 }}
            transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
            className="absolute -top-10 right-1/2 translate-x-40 md:translate-x-60 w-16 h-16 md:w-20 md:h-20 border-[3px] border-accent-vermilion rounded flex items-center justify-center shadow-[0_0_25px_rgba(192,72,81,0.4)] z-20"
          >
            <div className="w-full h-full bg-accent-vermilion/20 flex items-center justify-center border border-accent-vermilion/40">
              <span className="text-accent-vermilion font-calligraphy font-bold text-2xl md:text-3xl writing-vertical-rl select-none">大吉</span>
            </div>
          </motion.div>

          {/* Decorative top ornament */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-accent-bronze/60 to-transparent" />
            <div className="w-4 h-4 rotate-45 border-2 border-accent-bronze/60 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-accent-bronze/60" />
            </div>
            <div className="w-20 h-px bg-gradient-to-l from-transparent via-accent-bronze/60 to-transparent" />
          </div>

          <h1 className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-10 text-text-primary">
            <span className="relative text-7xl md:text-9xl font-calligraphy tracking-[0.15em] drop-shadow-[0_0_10px_rgba(239,236,229,0.3)]">
              {t.hero.title1}
            </span>
            <span className="text-accent-bronze relative text-7xl md:text-9xl font-calligraphy tracking-[0.15em] drop-shadow-[0_0_15px_rgba(201,169,98,0.4)]">
              {t.hero.title2}
              <motion.span
                className="absolute -bottom-4 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-bronze/60 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1, duration: 1 }}
              />
            </span>
          </h1>

          {/* Decorative bottom ornament */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-accent-bronze/40 to-transparent" />
            <div className="text-accent-bronze/60 text-sm font-serif tracking-[0.4em] font-medium">WEB3 · 风水 · 堪舆</div>
            <div className="w-32 h-px bg-gradient-to-l from-transparent via-accent-bronze/40 to-transparent" />
          </div>

          <p className="mt-10 text-xl md:text-2xl text-text-primary/90 font-serif max-w-3xl mx-auto leading-loose tracking-wider font-light">
            {t.hero.subtitle}
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-text-secondary font-mono border-t border-accent-bronze/10 pt-6 max-w-xl mx-auto">
            <span className="opacity-70">{t.hero.sponsorText}</span>
            <span className="text-accent-bronze/80 font-medium px-3 py-1 bg-accent-bronze/5 rounded border border-accent-bronze/20 break-all select-all hover:bg-accent-bronze/10 transition-colors">0x460eaff433fd6b6708593ebfdfbf324cd8e17777</span>
          </div>

          {/* Trust Indicators */}
          <div className="mt-10 flex items-center justify-center gap-8 md:gap-16 text-sm text-text-secondary/90">
            <div className="flex items-center gap-3 group">
              <div className="w-2 h-2 bg-accent-jade rounded-full shadow-[0_0_8px_rgba(88,140,126,0.6)] group-hover:scale-125 transition-transform" />
              <span className="font-serif tracking-widest">{t.hero.trustPrivacy}</span>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="w-2 h-2 bg-accent-bronze rounded-full shadow-[0_0_8px_rgba(201,169,98,0.6)] group-hover:scale-125 transition-transform" />
              <span className="font-serif tracking-widest">{t.hero.trustOther}</span>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="w-2 h-2 bg-accent-jade rounded-full shadow-[0_0_8px_rgba(88,140,126,0.6)] group-hover:scale-125 transition-transform" />
              <span className="font-serif tracking-widest">{t.hero.trustInstant}</span>
            </div>
          </div>
        </motion.div>

        {/* Central Visual - Bagua */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1.5 }}
          className="relative z-0 -my-4 hover:scale-105 transition-transform duration-700 cursor-pointer group"
        >
          <div className="absolute inset-0 bg-accent-bronze/5 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <BaguaAnimation className="scale-75 md:scale-100" />
        </motion.div>

        {/* Entry Tablets (Cards) */}
        <div className="relative z-20 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mt-12 w-full max-w-6xl px-4">

          {/* Feng Shui Tablet */}
          <Link href="/upload" className="block group">
            <motion.div
              whileHover={{ y: -12, scale: 1.02 }}
              className="relative h-full overflow-hidden border border-accent-bronze/30 bg-bg-secondary/90 backdrop-blur-xl p-0 transition-all duration-500 hover:border-accent-bronze hover:shadow-[0_30px_70px_-20px_rgba(201,169,98,0.3)] flex flex-col"
            >
              {/* Image Header */}
              <div className="relative w-full h-48 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <Image
                  src="/assets/fengshui_compass.png"
                  alt="Feng Shui Compass"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary via-transparent to-transparent" />
              </div>

              {/* Decorative Corner Ornaments */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent-bronze/40 z-10" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent-bronze/40 z-10" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent-bronze/40 z-10" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent-bronze/40 z-10" />

              <div className="relative z-10 p-6 pt-4 flex flex-col items-center gap-4">
                <div className="flex-shrink-0 w-16 h-16 rounded-full border-2 border-accent-bronze/30 flex items-center justify-center bg-bg-primary group-hover:bg-accent-bronze/10 group-hover:border-accent-bronze/60 transition-all duration-300 shadow-inner">
                  <span className="text-3xl text-accent-bronze font-calligraphy select-none">卦</span>
                </div>

                <div className="text-center flex-1">
                  <h3 className="text-2xl font-calligraphy text-accent-bronze mb-2 group-hover:tracking-widest transition-all duration-300">
                    {t.hero.fengshui?.title || '观象定势'}
                  </h3>
                  <p className="text-xs font-serif text-accent-bronze/70 uppercase tracking-[0.2em] mb-3 select-none font-medium">
                    {t.hero.fengshui?.subtitle || '环境能量场诊断'}
                  </p>
                  <p className="text-text-primary/80 text-sm leading-relaxed mb-4 font-light">
                    {t.hero.fengshui?.desc || '拍摄工作环境，诊断环境风水格局'}
                  </p>
                  <span className="inline-flex items-center gap-2 text-accent-bronze text-sm font-bold group-hover:gap-4 transition-all py-1 border-b border-accent-bronze/20 group-hover:border-accent-bronze">
                    {t.hero.fengshui?.btn || '开始堪舆'}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.div>
          </Link>

          {/* Item Match Tablet */}
          <Link href="/item/upload" className="block group">
            <motion.div
              whileHover={{ y: -12, scale: 1.02 }}
              className="relative h-full overflow-hidden border border-accent-jade/30 bg-bg-secondary/90 backdrop-blur-xl p-0 transition-all duration-500 hover:border-accent-jade hover:shadow-[0_30px_70px_-20px_rgba(88,140,126,0.3)] flex flex-col"
            >
              {/* Image Header */}
              <div className="relative w-full h-48 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <Image
                  src="/assets/item_artifacts.png"
                  alt="Item Artifacts"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary via-transparent to-transparent" />
              </div>

              {/* Decorative Corner Ornaments */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent-jade/40 z-10" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent-jade/40 z-10" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent-jade/40 z-10" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent-jade/40 z-10" />

              <div className="relative z-10 p-6 pt-4 flex flex-col items-center gap-4">
                <div className="flex-shrink-0 w-16 h-16 rounded-full border-2 border-accent-jade/30 flex items-center justify-center bg-bg-primary group-hover:bg-accent-jade/10 group-hover:border-accent-jade/60 transition-all duration-300 shadow-inner">
                  <span className="text-3xl text-accent-jade font-calligraphy select-none">物</span>
                </div>

                <div className="text-center flex-1">
                  <h3 className="text-2xl font-calligraphy text-accent-jade mb-2 group-hover:tracking-widest transition-all duration-300">
                    {t.hero.itemMatch?.title || '择物有数'}
                  </h3>
                  <p className="text-xs font-serif text-accent-jade/70 uppercase tracking-[0.2em] mb-3 select-none font-medium">
                    {t.hero.itemMatch?.subtitle || '人物五行合契'}
                  </p>
                  <p className="text-text-primary/80 text-sm leading-relaxed mb-4 font-light">
                    {t.hero.itemMatch?.desc || '上传物品照片，测算五行契合度'}
                  </p>
                  <span className="inline-flex items-center gap-2 text-accent-jade text-sm font-bold group-hover:gap-4 transition-all py-1 border-b border-accent-jade/20 group-hover:border-accent-jade">
                    {t.hero.itemMatch?.btn || '开始择物'}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.div>
          </Link>

          {/* Palm Reading Tablet */}
          <Link href="/palm/upload" className="block group">
            <motion.div
              whileHover={{ y: -12, scale: 1.02 }}
              className="relative h-full overflow-hidden border border-accent-vermilion/30 bg-bg-secondary/90 backdrop-blur-xl p-0 transition-all duration-500 hover:border-accent-vermilion hover:shadow-[0_30px_70px_-20px_rgba(192,72,81,0.3)] flex flex-col"
            >
              {/* Image Header */}
              <div className="relative w-full h-48 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <Image
                  src="/assets/hand.jpg"
                  alt="Palm Reading"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary via-transparent to-transparent" />
              </div>

              {/* Decorative Corner Ornaments */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent-vermilion/40 z-10" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent-vermilion/40 z-10" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent-vermilion/40 z-10" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent-vermilion/40 z-10" />

              <div className="relative z-10 p-6 pt-4 flex flex-col items-center gap-4">
                <div className="flex-shrink-0 w-16 h-16 rounded-full border-2 border-accent-vermilion/30 flex items-center justify-center bg-bg-primary group-hover:bg-accent-vermilion/10 group-hover:border-accent-vermilion/60 transition-all duration-300 shadow-inner">
                  <span className="text-3xl text-accent-vermilion font-calligraphy select-none">相</span>
                </div>

                <div className="text-center flex-1">
                  <h3 className="text-2xl font-calligraphy text-accent-vermilion mb-2 group-hover:tracking-widest transition-all duration-300">
                    {t.hero.palmReading?.title || '掌纹论道'}
                  </h3>
                  <p className="text-xs font-serif text-accent-vermilion/70 uppercase tracking-[0.2em] mb-3 select-none font-medium">
                    {t.hero.palmReading?.subtitle || '先天命格解析'}
                  </p>
                  <p className="text-text-primary/80 text-sm leading-relaxed mb-4 font-light">
                    {t.hero.palmReading?.desc || '上传手掌照片，解读财运与交易潜质'}
                  </p>
                  <span className="inline-flex items-center gap-2 text-accent-vermilion text-sm font-bold group-hover:gap-4 transition-all py-1 border-b border-accent-vermilion/20 group-hover:border-accent-vermilion">
                    {t.hero.palmReading?.btn || '开始相术'}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.div>
          </Link>
        </div>

        {/* Community Button - Enhanced */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <a href="https://x.com/i/communities/2016515472561418740" target="_blank" rel="noopener noreferrer">
            <button className="group relative px-14 py-5 overflow-hidden border-2 border-accent-vermilion/40 hover:border-accent-vermilion transition-all duration-500 hover:shadow-[0_0_40px_rgba(192,72,81,0.3)] bg-accent-vermilion/5 backdrop-blur-sm">
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-accent-vermilion/60" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-accent-vermilion/60" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-accent-vermilion/60" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-accent-vermilion/60" />

              <div className="absolute inset-0 w-full h-full bg-accent-vermilion/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 font-calligraphy text-text-primary group-hover:text-accent-vermilion tracking-[0.4em] text-xl transition-colors flex items-center gap-5">
                <span className="w-2 h-2 rounded-full bg-accent-vermilion/60 group-hover:bg-accent-vermilion animate-pulse" />
                {t.hero.btnCommunity}
                <span className="w-2 h-2 rounded-full bg-accent-vermilion/60 group-hover:bg-accent-vermilion animate-pulse" />
              </span>
            </button>
          </a>
        </motion.div>

        {/* Bottom Scroll Indicator */}
        <motion.div
          className="mt-20 flex flex-col items-center gap-3 text-text-secondary/60 animate-fade-in-delayed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <span className="text-sm tracking-[0.3em] font-serif uppercase">探索 · 万象</span>
          <div className="animate-bounce-slow">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
