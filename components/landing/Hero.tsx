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

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link href="/upload">
              <Button variant="primary" size="lg" className="min-w-[160px] border border-accent-gold/20 shadow-[0_0_20px_rgba(201,169,98,0.15)] hover:shadow-[0_0_30px_rgba(201,169,98,0.3)] transition-shadow duration-500">
                <span className="font-serif tracking-widest text-lg">{t.hero.btnStart}</span>
              </Button>
            </Link>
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
