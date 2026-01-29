'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import BaguaAnimation from '@/components/ui/BaguaAnimation';
import { useTranslation } from '@/lib/i18n/context';

export default function Hero() {
  const t = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">

      {/* Mist Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-bg-primary to-transparent z-10" />

      <div className="relative z-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Content (Text) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left order-2 lg:order-1"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent-gold/30 bg-accent-gold/5 text-accent-gold text-sm font-serif mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" />
            <span>{t.hero.badge}</span>
          </motion.div>

          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-text-primary">{t.hero.title1}</span>
            <span className="bg-gradient-to-r from-accent-gold to-accent-jade bg-clip-text text-transparent">{t.hero.title2}</span>
          </h1>

          <p className="text-xl text-text-secondary/80 mb-4 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
            {t.hero.subtitle}<span className="text-accent-gold font-serif mx-1">{t.hero.subtitleHighlight}</span>{t.hero.subtitleEnd}
          </p>

          <p className="text-sm text-text-secondary/60 mb-8 max-w-xl mx-auto lg:mx-0 font-mono">
            {t.hero.sponsorText}<span className="text-accent-gold/80 break-all">0x460eaff433fd6b6708593ebfdfbf324cd8e17777</span>
          </p>

          {/* Feature Entry Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto lg:mx-0">
            {/* 观象定势 Entry */}
            <Link href="/upload" className="block h-full">
              <motion.div
                whileHover="hover"
                initial="rest"
                className="group relative h-full overflow-hidden rounded-2xl bg-bg-secondary/40 border border-accent-gold/20 p-6 backdrop-blur-sm transition-all duration-500 hover:bg-bg-secondary/60 hover:border-accent-gold/40 hover:shadow-[0_0_30px_-5px_rgba(201,169,98,0.15)]"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-gold/5 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Decorative Corners */}
                <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-accent-gold/20 rounded-tr-lg opacity-60 group-hover:opacity-100 group-hover:w-16 group-hover:h-16 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b border-l border-accent-gold/20 rounded-bl-lg opacity-60 group-hover:opacity-100 group-hover:w-16 group-hover:h-16 transition-all duration-500" />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-serif text-2xl text-text-primary tracking-wide group-hover:text-accent-gold transition-colors duration-300">
                        {t.hero.fengshui?.title || '观象定势'}
                      </h3>
                      <p className="font-serif text-xs text-accent-gold/70 tracking-[0.2em] mt-1">
                        {t.hero.fengshui?.subtitle || '环境能量场诊断'}
                      </p>
                    </div>

                    {/* Icon - Seal Style */}
                    <div className="w-10 h-10 rounded-lg border border-accent-gold/30 flex items-center justify-center bg-accent-gold/5 group-hover:bg-accent-gold/10 group-hover:rotate-45 transition-all duration-500">
                      <svg className="w-5 h-5 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                  </div>

                  <div className="flex-grow">
                    <p className="text-sm text-text-secondary/80 font-light leading-relaxed mb-6 pl-3 border-l-2 border-accent-gold/20 group-hover:border-accent-gold/50 transition-colors">
                      {t.hero.fengshui?.desc || '拍摄工作环境，诊断环境风水格局'}
                    </p>
                  </div>

                  {/* Action Link */}
                  <div className="flex items-center gap-2 text-sm font-medium text-accent-gold opacity-80 group-hover:opacity-100 transition-opacity">
                    <span className="font-serif tracking-widest">{t.hero.fengshui?.btn || '开始堪舆'}</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            </Link>

            {/* 择物有数 Entry */}
            <Link href="/item/upload" className="block h-full">
              <motion.div
                whileHover="hover"
                initial="rest"
                className="group relative h-full overflow-hidden rounded-2xl bg-bg-secondary/40 border border-accent-jade/20 p-6 backdrop-blur-sm transition-all duration-500 hover:bg-bg-secondary/60 hover:border-accent-jade/40 hover:shadow-[0_0_30px_-5px_rgba(74,158,143,0.15)]"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-jade/5 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Decorative Corners */}
                <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-accent-jade/20 rounded-tr-lg opacity-60 group-hover:opacity-100 group-hover:w-16 group-hover:h-16 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b border-l border-accent-jade/20 rounded-bl-lg opacity-60 group-hover:opacity-100 group-hover:w-16 group-hover:h-16 transition-all duration-500" />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-serif text-2xl text-text-primary tracking-wide group-hover:text-accent-jade transition-colors duration-300">
                        {t.hero.itemMatch?.title || '择物有数'}
                      </h3>
                      <p className="font-serif text-xs text-accent-jade/70 tracking-[0.2em] mt-1">
                        {t.hero.itemMatch?.subtitle || '人物五行合契'}
                      </p>
                    </div>

                    {/* Icon - Seal Style */}
                    <div className="w-10 h-10 rounded-lg border border-accent-jade/30 flex items-center justify-center bg-accent-jade/5 group-hover:bg-accent-jade/10 group-hover:rotate-45 transition-all duration-500">
                      <svg className="w-5 h-5 text-accent-jade" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>

                  <div className="flex-grow">
                    <p className="text-sm text-text-secondary/80 font-light leading-relaxed mb-6 pl-3 border-l-2 border-accent-jade/20 group-hover:border-accent-jade/50 transition-colors">
                      {t.hero.itemMatch?.desc || '上传物品照片，测算五行契合度'}
                    </p>
                  </div>

                  {/* Action Link */}
                  <div className="flex items-center gap-2 text-sm font-medium text-accent-jade opacity-80 group-hover:opacity-100 transition-opacity">
                    <span className="font-serif tracking-widest">{t.hero.itemMatch?.btn || '开始择物'}</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            </Link>
          </div>

          {/* Community Link */}
          <div className="mt-6 flex justify-center lg:justify-start">
            <a href="https://x.com/i/communities/2016515472561418740" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="min-w-[160px] border-text-secondary/30 hover:border-accent-jade/50 hover:text-accent-jade transition-colors duration-300">
                <span className="font-serif tracking-widest text-lg">{t.hero.btnCommunity}</span>
              </Button>
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-sm text-text-secondary/60">
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 bg-accent-jade rounded-full" />
              <span>{t.hero.trustPrivacy}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 bg-accent-gold rounded-full" />
              <span>{t.hero.trustOther}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 bg-accent-jade rounded-full" />
              <span>{t.hero.trustInstant}</span>
            </div>
          </div>
        </motion.div>

        {/* Right Content (Visual) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative order-1 lg:order-2 flex justify-center items-center"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-accent-gold/10 to-transparent blur-[100px] -z-10" />
          <BaguaAnimation className="scale-110 md:scale-125" />
        </motion.div>
      </div>
    </section>
  );
}
