'use client';

import { motion } from 'framer-motion';
import { LuckyItem } from '@/types';
import Card from '@/components/ui/Card';

interface LuckyItemsProps {
  items: LuckyItem[];
}

const elementIcons: Record<string, string> = {
  '金': '☰',
  '木': '☴',
  '水': '☵',
  '火': '☲',
  '土': '☷',
};

const elementColors: Record<string, string> = {
  '金': 'text-yellow-300 bg-yellow-500/10 border-yellow-500/30',
  '木': 'text-green-400 bg-green-500/10 border-green-500/30',
  '水': 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  '火': 'text-red-400 bg-red-500/10 border-red-500/30',
  '土': 'text-amber-500 bg-amber-500/10 border-amber-500/30',
};

const elementBgGradient: Record<string, string> = {
  '金': 'from-yellow-500/5 to-transparent',
  '木': 'from-green-500/5 to-transparent',
  '水': 'from-blue-500/5 to-transparent',
  '火': 'from-red-500/5 to-transparent',
  '土': 'from-amber-500/5 to-transparent',
};

export default function LuckyItems({ items }: LuckyItemsProps) {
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
        开运纳福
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
              <div className={`absolute inset-0 bg-gradient-to-r ${elementBgGradient[item.element]} pointer-events-none`} />
              <div className="relative flex items-start gap-4">
                {/* Element badge */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-lg border flex flex-col items-center justify-center ${elementColors[item.element]}`}>
                  <span className="text-lg leading-none">{elementIcons[item.element]}</span>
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
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Tip */}
      <p className="mt-4 text-xs text-text-secondary/60 text-center">
        * 开运物品仅供参考，重在心诚意正
      </p>
    </motion.div>
  );
}
