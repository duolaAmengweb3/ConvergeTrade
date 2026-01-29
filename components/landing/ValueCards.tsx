'use client';

import { motion } from 'framer-motion';
import { useTranslation } from '@/lib/i18n/context';

const icons = [
  <svg key="1" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>,
  <svg key="2" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>,
  <svg key="3" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>,
];

export default function ValueCards() {
  const t = useTranslation();

  const values = [
    {
      title: t.valueCards.card1Title,
      subtitle: t.valueCards.card1Subtitle,
      description: t.valueCards.card1Desc,
      icon: icons[0],
    },
    {
      title: t.valueCards.card2Title,
      subtitle: t.valueCards.card2Subtitle,
      description: t.valueCards.card2Desc,
      icon: icons[1],
    },
    {
      title: t.valueCards.card3Title,
      subtitle: t.valueCards.card3Subtitle,
      description: t.valueCards.card3Desc,
      icon: icons[2],
    },
  ];

  return (
    <section className="py-32 px-4 relative overflow-hidden">

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-block p-1 rounded-full border border-accent-gold/20 mb-6">
            <div className="w-2 h-2 rounded-full bg-accent-gold" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-6 tracking-widest">
            {t.valueCards.sectionTitle}
          </h2>
          <p className="text-accent-jade/80 font-serif text-xl tracking-[0.2em]">
            {t.valueCards.sectionSubtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="relative group"
            >
              {/* Card Container - Vertical Layout */}
              <div className="relative h-full p-8 border border-white/5 bg-bg-secondary/30 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-accent-gold/30 hover:bg-bg-secondary/50">
                {/* Traditional Corner Borders */}
                <div className="absolute top-0 left-0 w-8 h-8 border-l border-t border-accent-gold/30" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-accent-gold/30" />

                {/* Content */}
                <div className="flex flex-col items-center h-full">
                  {/* Icon Seal */}
                  <div className="mb-8 p-6 rounded-full border border-accent-gold/20 bg-bg-primary group-hover:scale-110 transition-transform duration-500 group-hover:border-accent-gold/50 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                    <div className="text-accent-gold opacity-80 group-hover:opacity-100 transition-opacity">
                      {value.icon}
                    </div>
                  </div>

                  {/* Vertical Title (For desktop, maybe horizontal for legibility but styled classically) - Let's stick to horizontal for readability but with vertical spacing vibes */}
                  <h3 className="font-serif text-3xl text-text-primary mb-3 tracking-[0.1em]">
                    {value.title}
                  </h3>

                  <div className="flex items-center gap-4 mb-6 w-full justify-center">
                    <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent-gold/50" />
                    <span className="text-xs text-accent-jade uppercase tracking-[0.2em] font-serif">
                      {value.subtitle}
                    </span>
                    <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent-gold/50" />
                  </div>

                  <p className="text-text-secondary/80 leading-loose text-justify font-light text-sm">
                    {value.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
