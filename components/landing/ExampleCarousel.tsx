'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '@/components/ui/Card';

const examples = [
  {
    id: 1,
    convergeIndex: 72,
    keywords: ['光线柔和', '桌面整洁', '屏幕合理'],
    summary: '整体环境利于冷静决策，建议增加一些绿植提升氛围',
  },
  {
    id: 2,
    convergeIndex: 45,
    keywords: ['物品杂乱', '光线过亮', '屏幕过多'],
    summary: '环境存在较多干扰因素，建议先收纳桌面物品',
  },
  {
    id: 3,
    convergeIndex: 88,
    keywords: ['极简布局', '色调统一', '视野开阔'],
    summary: '优秀的交易环境，保持当前状态即可',
  },
];

export default function ExampleCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % examples.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + examples.length) % examples.length);
  };

  const current = examples[currentIndex];

  return (
    <section className="py-24 px-4 bg-bg-primary relative">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-4">
            往期归盘
          </h2>
          <p className="text-text-secondary/70 tracking-wide">
            众生百象，皆有定数
          </p>
        </motion.div>

        <div className="relative px-8 md:px-20">
          {/* Navigation buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full border border-bg-tertiary text-text-secondary hover:text-accent-gold hover:border-accent-gold/50 transition-all duration-300"
            aria-label="Previous"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full border border-bg-tertiary text-text-secondary hover:text-accent-gold hover:border-accent-gold/50 transition-all duration-300"
            aria-label="Next"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
              transition={{ duration: 0.4 }}
            >
              <Card variant="glass" padding="lg" className="text-center border-t border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-gold/30 to-transparent" />

                {/* Converge Index - Compass Style */}
                <div className="mb-8 relative">
                  <div className="relative w-32 h-32 mx-auto">
                    {/* Decorative Outer Ring */}
                    <div className="absolute inset-0 rounded-full border border-dashed border-text-secondary/20 animate-spin-slow" style={{ animationDuration: '20s' }}></div>

                    <svg className="w-full h-full -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="54"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-bg-tertiary"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="54"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeDasharray={`${(current.convergeIndex / 100) * 339.2} 339.2`}
                        strokeLinecap="round"
                        className="text-accent-gold drop-shadow-[0_0_8px_rgba(201,169,98,0.5)]"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-serif text-accent-gold tabular-nums tracking-tighter">
                        {current.convergeIndex}
                      </span>
                      <span className="text-[10px] text-text-secondary uppercase tracking-widest mt-1">Index</span>
                    </div>
                  </div>
                  <p className="text-sm text-accent-jade/80 mt-4 font-serif">归盘指数</p>
                </div>

                {/* Keywords */}
                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  {current.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="px-4 py-1.5 border border-accent-gold/20 bg-accent-gold/5 text-accent-gold text-sm font-serif tracking-wide"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>

                {/* Summary */}
                <p className="text-text-primary text-lg leading-relaxed font-light max-w-lg mx-auto border-t border-border pt-6">
                  {current.summary}
                </p>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Dots indicator */}
          <div className="flex justify-center gap-3 mt-10">
            {examples.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-8 bg-accent-gold shadow-[0_0_8px_rgba(201,169,98,0.5)]' : 'w-1.5 bg-bg-tertiary'
                  }`}
                aria-label={`Go to example ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
