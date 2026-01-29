'use client';

import { motion } from 'framer-motion';
import { LuckyItem } from '@/types';
import Card from '@/components/ui/Card';
import { useTranslation } from '@/lib/i18n/context';

interface LuckyItemsProps {
  items: LuckyItem[];
}

const elementIcons: Record<string, string> = {
  '金': '☰',
  '木': '☴',
  '水': '☵',
  '火': '☲',
  '土': '☷',
  'Metal': '☰',
  'Wood': '☴',
  'Water': '☵',
  'Fire': '☲',
  'Earth': '☷',
};

const elementColors: Record<string, string> = {
  '金': 'text-yellow-300 bg-yellow-500/10 border-yellow-500/30',
  '木': 'text-green-400 bg-green-500/10 border-green-500/30',
  '水': 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  '火': 'text-red-400 bg-red-500/10 border-red-500/30',
  '土': 'text-amber-500 bg-amber-500/10 border-amber-500/30',
  'Metal': 'text-yellow-300 bg-yellow-500/10 border-yellow-500/30',
  'Wood': 'text-green-400 bg-green-500/10 border-green-500/30',
  'Water': 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  'Fire': 'text-red-400 bg-red-500/10 border-red-500/30',
  'Earth': 'text-amber-500 bg-amber-500/10 border-amber-500/30',
};

const elementBgGradient: Record<string, string> = {
  '金': 'from-yellow-500/5 to-transparent',
  '木': 'from-green-500/5 to-transparent',
  '水': 'from-blue-500/5 to-transparent',
  '火': 'from-red-500/5 to-transparent',
  '土': 'from-amber-500/5 to-transparent',
  'Metal': 'from-yellow-500/5 to-transparent',
  'Wood': 'from-green-500/5 to-transparent',
  'Water': 'from-blue-500/5 to-transparent',
  'Fire': 'from-red-500/5 to-transparent',
  'Earth': 'from-amber-500/5 to-transparent',
};

export default function LuckyItems({ items }: LuckyItemsProps) {
  const t = useTranslation();

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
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
            d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
          />
        </svg>
        {t.result.luckyItems.title}
      </h3>

      <div className="space-y-3">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + index * 0.1 }}
          >
            <Card variant="default" padding="md" className="overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-r ${elementBgGradient[item.element] || 'from-gray-500/5 to-transparent'} pointer-events-none`} />
              <div className="relative flex items-start gap-4">
                {/* Element badge */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-lg border flex flex-col items-center justify-center ${elementColors[item.element] || 'text-gray-400 bg-gray-500/10 border-gray-500/30'}`}>
                  <span className="text-lg leading-none">{elementIcons[item.element] || '☯'}</span>
                  <span className="text-xs mt-0.5">{item.element}</span>
                </div>

                <div className="flex-1 min-w-0">
                  {/* Item name */}
                  <h4 className="font-medium text-text-primary mb-1 flex items-center gap-2">
                    {item.item}
                  </h4>

                  {/* Reason */}
                  <p className="text-sm text-text-secondary mb-2">
                    {item.reason}
                  </p>

                  {/* Placement */}
                  <div className="flex items-center gap-1.5 text-xs text-accent-gold/80">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{item.placement}</span>
                  </div>

                  {/* Taboo */}
                  {item.taboo && (
                    <div className="flex items-center gap-1.5 text-xs text-red-400/80 mt-1.5">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>{t.result.luckyItems.taboo}{item.taboo}</span>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Tip */}
      <p className="mt-4 text-xs text-text-secondary/60 text-center">
        {t.result.luckyItems.disclaimer}
      </p>
    </motion.div>
  );
}
