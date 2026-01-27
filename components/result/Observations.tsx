'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Observation } from '@/types';
import Card from '@/components/ui/Card';

interface ObservationsProps {
  observations: Observation[];
}

const categoryLabels: Record<Observation['category'], string> = {
  environment: '环境氛围',
  posture: '姿势工学',
  objects: '桌面物品',
  lighting: '光线照明',
  organization: '整理收纳',
};

const categoryIcons: Record<Observation['category'], string> = {
  environment: '☰',
  posture: '☲',
  objects: '☷',
  lighting: '☲',
  organization: '☴',
};

const importanceColors: Record<Observation['importance'], string> = {
  high: 'bg-red-500/10 text-red-400 border-red-500/20',
  medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  low: 'bg-accent-jade/10 text-accent-jade border-accent-jade/20',
};

export default function Observations({ observations }: ObservationsProps) {
  const [expanded, setExpanded] = useState(false);

  const displayObservations = expanded
    ? observations
    : observations.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <h3 className="font-serif text-xl text-text-primary mb-4 flex items-center gap-2">
        <svg
          className="w-5 h-5 text-accent-gold"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
          />
        </svg>
        所见之象
      </h3>

      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {displayObservations.map((obs, index) => (
            <motion.div
              key={obs.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card variant="default" padding="md">
                <div className="flex items-start gap-3">
                  {/* Category icon */}
                  <span className="text-xl flex-shrink-0">
                    {categoryIcons[obs.category]}
                  </span>

                  <div className="flex-1 min-w-0">
                    {/* Category and importance */}
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-text-secondary">
                        {categoryLabels[obs.category]}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border ${importanceColors[obs.importance]
                          }`}
                      >
                        {obs.importance === 'high'
                          ? '重要'
                          : obs.importance === 'medium'
                            ? '中等'
                            : '轻微'}
                      </span>
                    </div>

                    {/* Content */}
                    <p className="text-text-primary">{obs.content}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Expand/collapse button */}
      {observations.length > 3 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 w-full py-2 text-sm text-text-secondary hover:text-text-primary transition-colors flex items-center justify-center gap-1"
        >
          {expanded ? (
            <>
              收起
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 15l7-7 7 7"
                />
              </svg>
            </>
          ) : (
            <>
              查看全部 {observations.length} 条
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </>
          )}
        </button>
      )}
    </motion.div>
  );
}
