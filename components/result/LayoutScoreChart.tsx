'use client';

import { motion } from 'framer-motion';
import { LayoutScore } from '@/types';
import { useTranslation } from '@/lib/i18n/context';

interface LayoutScoreChartProps {
  score: LayoutScore;
}

const scoreIcons = {
  mingTang: '☰',
  backSupport: '☷',
  leftDragon: '☳',
  rightTiger: '☱',
  organization: '☴',
  lighting: '☲',
};

const scoreOrder: (keyof typeof scoreIcons)[] = [
  'mingTang', 'backSupport', 'leftDragon', 'rightTiger', 'organization', 'lighting'
];

export default function LayoutScoreChart({ score }: LayoutScoreChartProps) {
  const t = useTranslation();

  const scoreConfig = {
    mingTang: { name: t.result.layout.mingTang, desc: t.result.layout.mingTangDesc },
    backSupport: { name: t.result.layout.backSupport, desc: t.result.layout.backSupportDesc },
    leftDragon: { name: t.result.layout.leftDragon, desc: t.result.layout.leftDragonDesc },
    rightTiger: { name: t.result.layout.rightTiger, desc: t.result.layout.rightTigerDesc },
    organization: { name: t.result.layout.organization, desc: t.result.layout.organizationDesc },
    lighting: { name: t.result.layout.lighting, desc: t.result.layout.lightingDesc },
  };

  const getScoreLevel = (value: number): { label: string; color: string } => {
    if (value >= 80) return { label: t.result.layout.levels.excellent, color: 'text-green-400' };
    if (value >= 60) return { label: t.result.layout.levels.good, color: 'text-accent-jade' };
    if (value >= 40) return { label: t.result.layout.levels.fair, color: 'text-yellow-400' };
    if (value >= 20) return { label: t.result.layout.levels.weak, color: 'text-orange-400' };
    return { label: t.result.layout.levels.poor, color: 'text-red-400' };
  };

  const getOverallLevel = (avg: number): string => {
    if (avg >= 80) return t.result.layout.overall.excellent;
    if (avg >= 65) return t.result.layout.overall.good;
    if (avg >= 50) return t.result.layout.overall.fair;
    if (avg >= 35) return t.result.layout.overall.weak;
    return t.result.layout.overall.poor;
  };

  // Calculate average score
  const avgScore = Math.round(
    (score.mingTang + score.backSupport + score.leftDragon +
     score.rightTiger + score.organization + score.lighting) / 6
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-bg-secondary/30 rounded-xl p-5 border border-border/50"
    >
      <h3 className="font-serif text-xl text-text-primary mb-4 flex items-center gap-2">
        <span className="text-2xl">卦</span>
        {t.result.layout.title}
        <span className="ml-auto text-sm text-text-secondary">
          {t.result.layout.average} <span className="text-accent-gold font-bold">{avgScore}</span> {t.result.layout.points}
        </span>
      </h3>

      {/* Six dimensions display */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {scoreOrder.map((key, index) => {
          const config = scoreConfig[key];
          const value = score[key];
          const level = getScoreLevel(value);

          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.08 }}
              className="bg-bg-primary/30 rounded-lg p-3 border border-border/30 hover:border-accent-gold/30 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{scoreIcons[key]}</span>
                <span className="text-text-primary font-medium">{config.name}</span>
                <span className={`ml-auto text-sm font-bold ${level.color}`}>
                  {value}
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 bg-bg-secondary rounded-full overflow-hidden mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ delay: 0.8 + index * 0.08, duration: 0.6 }}
                  className={`h-full rounded-full ${
                    value >= 60 ? 'bg-accent-jade' : value >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                />
              </div>

              <p className="text-xs text-text-secondary/70 line-clamp-2">
                {config.desc}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Overall rating */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-4 p-3 bg-bg-primary/30 rounded-lg text-center"
      >
        <span className="text-sm text-text-secondary">{t.result.layout.overallLabel}</span>
        <span className={`ml-2 font-serif text-lg ${getScoreLevel(avgScore).color}`}>
          {getOverallLevel(avgScore)}
        </span>
      </motion.div>
    </motion.div>
  );
}
