'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Suggestion } from '@/types';
import Card from '@/components/ui/Card';

interface QuickActionsProps {
  suggestions: Suggestion[];
  onToggleComplete?: (id: string, completed: boolean) => void;
}

export default function QuickActions({
  suggestions,
  onToggleComplete,
}: QuickActionsProps) {
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());

  const handleToggle = useCallback(
    (id: string) => {
      setCompletedIds((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(id)) {
          newSet.delete(id);
        } else {
          newSet.add(id);
        }
        return newSet;
      });

      onToggleComplete?.(id, !completedIds.has(id));
    },
    [completedIds, onToggleComplete]
  );

  const completedCount = completedIds.size;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-serif text-xl text-text-primary flex items-center gap-2">
          <svg
            className="w-5 h-5 text-accent-jade"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
            />
          </svg>
          可行之改
        </h3>
        {completedCount > 0 && (
          <span className="text-sm text-accent-jade">
            已完成 {completedCount}/{suggestions.length}
          </span>
        )}
      </div>

      <div className="space-y-3">
        {suggestions.map((suggestion, index) => {
          const isCompleted = completedIds.has(suggestion.id);

          return (
            <motion.div
              key={suggestion.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              <Card
                variant={isCompleted ? 'selected' : 'interactive'}
                padding="md"
                onClick={() => handleToggle(suggestion.id)}
                className="cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  {/* Checkbox */}
                  <div
                    className={`
                      flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center
                      transition-all duration-300
                      ${isCompleted
                        ? 'bg-accent-jade border-accent-jade'
                        : 'border-border hover:border-accent-jade'
                      }
                    `}
                  >
                    {isCompleted ? (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        className="text-xs"
                      >
                        ☯
                      </motion.div>
                    ) : (
                      <div className="w-full h-full rounded-full bg-transparent" />
                    )}
                  </div>

                  <div className="flex-1">
                    {/* Title */}
                    <h4
                      className={`font-medium mb-1 transition-colors ${isCompleted
                          ? 'text-text-secondary line-through'
                          : 'text-text-primary'
                        }`}
                    >
                      {suggestion.title}
                    </h4>

                    {/* Description */}
                    <p
                      className={`text-sm transition-colors ${isCompleted ? 'text-text-secondary/70' : 'text-text-secondary'
                        }`}
                    >
                      {suggestion.description}
                    </p>

                    {/* Related observations indicator */}
                    {suggestion.relatedObservations.length > 0 && (
                      <p className="text-xs text-accent-gold/70 mt-2">
                        关联观察 #{suggestion.relatedObservations.map((r) => r.replace('obs-', '')).join(', #')}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
