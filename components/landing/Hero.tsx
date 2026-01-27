'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import BaguaAnimation from '@/components/ui/BaguaAnimation';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20 bg-bg-primary">
      {/* Background decoration - Star Map / Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#2c2c2e_1px,transparent_1px),linear-gradient(to_bottom,#2c2c2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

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
            <span>AI 驱动的风水堪舆系统</span>
          </motion.div>

          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-text-primary">万象</span>
            <span className="bg-gradient-to-r from-accent-gold to-accent-jade bg-clip-text text-transparent">归盘</span>
          </h1>

          <p className="text-xl text-text-secondary/80 mb-8 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
            融合传统玄学与现代人工智能。上传您的环境影像，
            即刻解析<span className="text-accent-gold font-serif mx-1">气运格局</span>，
            获取专业的风水调整建议。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link href="/upload">
              <Button variant="primary" size="lg" className="min-w-[160px] border border-accent-gold/20 shadow-[0_0_20px_rgba(201,169,98,0.15)] hover:shadow-[0_0_30px_rgba(201,169,98,0.3)] transition-shadow duration-500">
                <span className="font-serif tracking-widest text-lg">开启堪舆</span>
              </Button>
            </Link>
            <Link href="/history">
              <Button variant="outline" size="lg" className="min-w-[160px] border-text-secondary/30 hover:border-accent-jade/50 hover:text-accent-jade transition-colors duration-300">
                <span className="font-serif tracking-widest text-lg">查阅图谱</span>
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-sm text-text-secondary/60">
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 bg-accent-jade rounded-full" />
              <span>隐私保护</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 bg-accent-gold rounded-full" />
              <span>其它</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 bg-accent-jade rounded-full" />
              <span>即时演算</span>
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
