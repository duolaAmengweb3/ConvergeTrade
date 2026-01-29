'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '@/lib/i18n/context';

interface ConvergeIndexProps {
  value: number;
  keywords: [string, string, string];
  summary: string;
}

export default function ConvergeIndex({
  value,
  keywords,
  summary,
}: ConvergeIndexProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const t = useTranslation();

  // Animate the number
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const stepValue = value / steps;
    const stepDuration = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += stepValue;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.round(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [value]);

  // Calculate ring progress
  const circumference = 2 * Math.PI * 90;
  const offset = circumference - (value / 100) * circumference;

  // Get color based on value
  const getColor = () => {
    if (value >= 80) return 'text-accent-jade';
    if (value >= 60) return 'text-accent-gold';
    if (value >= 40) return 'text-yellow-500';
    return 'text-red-400';
  };

  const getLabel = () => {
    if (value >= 80) return t.result.convergeIndex.levels.excellent;
    if (value >= 60) return t.result.convergeIndex.levels.good;
    if (value >= 40) return t.result.convergeIndex.levels.fair;
    if (value >= 20) return t.result.convergeIndex.levels.poor;
    return t.result.convergeIndex.levels.bad;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="text-center relative py-6"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent-gold/5 blur-3xl rounded-full -z-10" />

      {/* Ring chart */}
      <div className="relative w-56 h-56 mx-auto mb-8">

        {/* Rotating Outer Ring */}
        <div className="absolute inset-0 rounded-full border border-dashed border-accent-gold/20 animate-spin-slow" style={{ animationDuration: '30s' }} />
        <div className="absolute inset-4 rounded-full border border-accent-gold/10" />

        <svg className="w-full h-full -rotate-90 p-4">
          <defs>
            <linearGradient id="gradientTrace" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c9a962" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#c9a962" stopOpacity="1" />
            </linearGradient>
          </defs>
          {/* Background ring */}
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-bg-tertiary"
          />
          {/* Progress ring */}
          <motion.circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="url(#gradientTrace)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className={getColor()}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs text-text-secondary uppercase tracking-[0.2em] mb-1">{t.result.convergeIndex.label}</span>
          <span className={`text-6xl font-serif font-bold tabular-nums tracking-tighter ${getColor()} drop-shadow-[0_0_15px_rgba(201,169,98,0.3)]`}>
            {displayValue}
          </span>
          <div className="mt-2 px-3 py-1 bg-bg-tertiary/50 rounded-full border border-accent-gold/20 backdrop-blur-sm">
            <span className="text-accent-gold text-sm font-serif">{getLabel()}</span>
          </div>
        </div>
      </div>

      {/* Title */}
      <h2 className="font-serif text-3xl text-text-primary mb-6 tracking-wide">
        <span className="border-b-2 border-accent-gold/30 pb-1">{t.result.convergeIndex.title}</span>
      </h2>

      {/* Keywords */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {keywords.map((keyword, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="px-5 py-2 bg-gradient-to-br from-bg-tertiary to-bg-secondary border border-accent-gold/20 text-accent-gold text-sm font-serif tracking-wide shadow-sm"
          >
            {keyword}
          </motion.span>
        ))}
      </div>

      {/* Summary */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-text-primary text-lg max-w-md mx-auto leading-relaxed font-light"
      >
        {summary}
      </motion.p>
    </motion.div>
  );
}
