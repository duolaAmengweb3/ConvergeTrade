'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';

const values = [
  {
    title: '察形观气',
    subtitle: '所见之象',
    description: '观象师依据照片中实际可见的元素，以形察气，如实描述环境格局',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: '五行调和',
    subtitle: '可行之改',
    description: '结合命理五行与环境风水，给出可立即执行的调整建议，藏风聚气',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: '归盘印记',
    subtitle: '分享卦象',
    description: '生成精美归盘卡片，记录你的风水调整历程，见证气运转变',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function ValueCards() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #c9a962 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-5xl text-text-primary mb-4 tracking-wide">
            三象归一
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-accent-gold to-transparent mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="relative group h-full">
                {/* Decorative Corners */}
                <div className="absolute -top-1 -left-1 w-4 h-4 border-l border-t border-accent-gold/40 transition-all duration-300 group-hover:w-full group-hover:h-full group-hover:border-accent-gold/60" />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 border-r border-b border-accent-gold/40 transition-all duration-300 group-hover:w-full group-hover:h-full group-hover:border-accent-gold/60" />

                <Card
                  variant="glass"
                  padding="lg"
                  className="h-full text-center hover:bg-bg-tertiary/50 transition-all duration-500 border-accent-gold/10"
                >
                  <div className="text-accent-gold mb-6 flex justify-center transform group-hover:scale-110 transition-transform duration-500">
                    <div className="p-4 rounded-full bg-accent-gold/5 border border-accent-gold/20 shadow-[0_0_15px_rgba(201,169,98,0.1)]">
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl text-text-primary mb-2">
                    {value.title}
                  </h3>
                  <p className="text-xs text-accent-jade uppercase tracking-widest mb-4 font-semibold">
                    {value.subtitle}
                  </p>
                  <p className="text-text-secondary leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
