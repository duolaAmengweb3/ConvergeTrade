'use client';

import { motion } from 'framer-motion';
import { FiveElementAnalysis } from '@/types';
import { useTranslation } from '@/lib/i18n/context';

interface FiveElementChartProps {
  analysis: FiveElementAnalysis;
}

const elementStyles = {
  wood: { color: 'bg-green-500', textColor: 'text-green-400' },
  fire: { color: 'bg-red-500', textColor: 'text-red-400' },
  earth: { color: 'bg-yellow-600', textColor: 'text-yellow-500' },
  metal: { color: 'bg-gray-300', textColor: 'text-gray-300' },
  water: { color: 'bg-blue-500', textColor: 'text-blue-400' },
};

const elementOrder: (keyof typeof elementStyles)[] = ['wood', 'fire', 'earth', 'metal', 'water'];

export default function FiveElementChart({ analysis }: FiveElementChartProps) {
  const t = useTranslation();

  const elementConfig = {
    wood: { name: t.result.fiveElements.wood, desc: t.result.fiveElements.woodDesc },
    fire: { name: t.result.fiveElements.fire, desc: t.result.fiveElements.fireDesc },
    earth: { name: t.result.fiveElements.earth, desc: t.result.fiveElements.earthDesc },
    metal: { name: t.result.fiveElements.metal, desc: t.result.fiveElements.metalDesc },
    water: { name: t.result.fiveElements.water, desc: t.result.fiveElements.waterDesc },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-bg-secondary/30 rounded-xl p-5 border border-border/50"
    >
      <h3 className="font-serif text-xl text-text-primary mb-4 flex items-center gap-2">
        <span className="text-2xl">☯</span>
        {t.result.fiveElements.title}
      </h3>

      {/* Five elements bar chart */}
      <div className="space-y-3 mb-5">
        {elementOrder.map((key, index) => {
          const config = elementConfig[key];
          const style = elementStyles[key];
          const value = analysis[key];
          const isLacking = analysis.lacking === config.name;
          const isDominant = analysis.dominant === config.name;

          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="w-16 flex items-center gap-1.5">
                <span className={`text-lg ${style.textColor}`}>{config.name}</span>
                {isDominant && <span className="text-xs text-accent-gold">{t.result.fiveElements.strongLabel}</span>}
                {isLacking && <span className="text-xs text-red-400">{t.result.fiveElements.weakLabel}</span>}
              </div>
              <div className="flex-1 h-6 bg-bg-primary/50 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.8, ease: 'easeOut' }}
                  className={`h-full ${style.color} rounded-full`}
                  style={{ opacity: 0.8 }}
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-text-secondary">
                  {value}
                </span>
              </div>
              <div className="w-20 text-xs text-text-secondary/70 hidden sm:block">
                {config.desc}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Five elements balance indicator */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-accent-gold/10 rounded-full border border-accent-gold/30">
          <span className="text-accent-gold text-sm">{t.result.fiveElements.dominant}</span>
          <span className="text-text-primary font-medium">{analysis.dominant}</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 rounded-full border border-red-500/30">
          <span className="text-red-400 text-sm">{t.result.fiveElements.lacking}</span>
          <span className="text-text-primary font-medium">{analysis.lacking}</span>
        </div>
      </div>

      {/* Five elements analysis */}
      <div className="p-3 bg-bg-primary/30 rounded-lg">
        <p className="text-sm text-text-secondary leading-relaxed">
          {analysis.analysis}
        </p>
      </div>
    </motion.div>
  );
}
