'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/lib/i18n/context';

interface GeneratingAnimationProps {
  onComplete?: () => void;
}

export default function GeneratingAnimation({
  onComplete,
}: GeneratingAnimationProps) {
  const t = useTranslation();
  const [currentPhase, setCurrentPhase] = useState(0);
  const [currentWisdom, setCurrentWisdom] = useState(0);
  const [progress, setProgress] = useState(0);

  const phases = [
    {
      id: 'observe',
      title: t.generating.phases.observe,
      description: t.generating.phases.observeDesc,
      duration: 3000,
    },
    {
      id: 'analyze',
      title: t.generating.phases.analyze,
      description: t.generating.phases.analyzeDesc,
      duration: 3000,
    },
    {
      id: 'converge',
      title: t.generating.phases.converge,
      description: t.generating.phases.convergeDesc,
      duration: 3000,
    },
  ];

  const wisdoms = t.generating.wisdoms;

  // Phase progression
  useEffect(() => {
    const totalDuration = phases.reduce((sum, p) => sum + p.duration, 0);
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / totalDuration) * 100, 100);
      setProgress(newProgress);

      // Determine current phase
      let accumulatedTime = 0;
      for (let i = 0; i < phases.length; i++) {
        accumulatedTime += phases[i].duration;
        if (elapsed < accumulatedTime) {
          setCurrentPhase(i);
          break;
        }
      }

      if (elapsed >= totalDuration) {
        clearInterval(interval);
        onComplete?.();
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Wisdom rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWisdom((prev) => (prev + 1) % wisdoms.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [wisdoms.length]);

  const phase = phases[currentPhase];

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      {/* Main animation */}
      <div className="relative w-48 h-48 mb-8">
        {/* Outer rotating ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0"
        >
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="1"
              strokeDasharray="10 5"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c9a962" />
                <stop offset="100%" stopColor="#4a9e8f" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Inner pulsing circle */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-8 rounded-full bg-gradient-to-br from-accent-gold/20 to-accent-jade/20"
        />

        {/* Center symbol */}
        <div className="absolute inset-0 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={phase.id}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <span className="text-4xl text-accent-gold font-serif">
                {phase.title}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Scanning effect for observe phase */}
        {currentPhase === 0 && (
          <motion.div
            animate={{ y: ['0%', '100%', '0%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-accent-gold to-transparent"
          />
        )}

        {/* Converging effect for analyze phase */}
        {currentPhase === 1 && (
          <>
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={{
                  scale: [1.5, 1],
                  opacity: [0, 0.5, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.4,
                }}
                className="absolute inset-0 rounded-full border border-accent-jade/50"
              />
            ))}
          </>
        )}

        {/* Glowing effect for converge phase */}
        {currentPhase === 2 && (
          <motion.div
            animate={{
              boxShadow: [
                '0 0 20px rgba(201, 169, 98, 0.3)',
                '0 0 40px rgba(201, 169, 98, 0.5)',
                '0 0 20px rgba(201, 169, 98, 0.3)',
              ],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-12 rounded-full"
          />
        )}
      </div>

      {/* Phase description */}
      <AnimatePresence mode="wait">
        <motion.p
          key={phase.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-text-secondary mb-8"
        >
          {phase.description}
        </motion.p>
      </AnimatePresence>

      {/* Progress bar */}
      <div className="w-full max-w-xs mb-8">
        <div className="h-1 bg-bg-tertiary rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-accent-gold to-accent-jade"
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-text-secondary">
          {phases.map((p, i) => (
            <span
              key={p.id}
              className={i <= currentPhase ? 'text-accent-gold' : ''}
            >
              {p.title}
            </span>
          ))}
        </div>
      </div>

      {/* Wisdom quotes */}
      <AnimatePresence mode="wait">
        <motion.p
          key={currentWisdom}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="text-text-secondary/70 text-sm font-serif"
        >
          「{wisdoms[currentWisdom]}」
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
