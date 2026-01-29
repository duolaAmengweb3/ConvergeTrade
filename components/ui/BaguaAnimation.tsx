'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const trigrams = [
  { symbol: '☰', name: '乾', nature: '天', offset: 0 },   // Top: Qian
  { symbol: '☴', name: '巽', nature: '风', offset: 45 },  // Top-Right: Xun
  { symbol: '☵', name: '坎', nature: '水', offset: 90 },  // Right: Kan
  { symbol: '☶', name: '艮', nature: '山', offset: 135 }, // Bottom-Right: Gen
  { symbol: '☷', name: '坤', nature: '地', offset: 180 }, // Bottom: Kun
  { symbol: '☳', name: '震', nature: '雷', offset: 225 }, // Bottom-Left: Zhen
  { symbol: '☲', name: '离', nature: '火', offset: 270 }, // Left: Li
  { symbol: '☱', name: '兑', nature: '泽', offset: 315 }, // Top-Left: Dui
];

export default function BaguaAnimation({ className = '' }: { className?: string }) {
  // SVG Patterns for rings
  const TickMarks = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 text-accent-gold/20">
      {Array.from({ length: 72 }).map((_, i) => {
        const angle = i * 5;
        const isMajor = i % 9 === 0;
        return (
          <line
            key={i}
            x1="50"
            y1={isMajor ? "10" : "12"}
            x2="50"
            y2="15"
            stroke="currentColor"
            strokeWidth={isMajor ? "0.5" : "0.2"}
            transform={`rotate(${angle} 50 50)`}
          />
        );
      })}
    </svg>
  );

  const DecorativeRing = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 text-accent-gold/10 pointer-events-none">
      <circle cx="50" cy="50" r="49" stroke="currentColor" strokeWidth="0.5" fill="none" />
      <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.5" fill="none" />
      <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="0.5" fill="none" />
    </svg>
  );

  return (
    <div className={`relative w-72 h-72 md:w-[450px] md:h-[450px] flex items-center justify-center ${className}`}>

      {/* Background Glow */}
      <div className="absolute inset-0 bg-accent-gold/5 rounded-full blur-[60px] animate-pulse-slow" />
      <div className="absolute inset-10 bg-accent-jade/5 rounded-full blur-[40px]" />

      {/* Static Decorative Rings (Base Plate) */}
      <DecorativeRing />

      {/* Outer Ring: Ticks (Counter-Rotating Slow) */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
      >
        <TickMarks />
      </motion.div>

      {/* Middle Ring: Trigrams (Rotating) */}
      <motion.div
        className="absolute inset-4 md:inset-8"
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      >
        {/* Ring Background */}
        <div className="absolute inset-0 rounded-full border border-accent-gold/20 bg-gradient-to-b from-accent-gold/5 to-transparent shadow-[inset_0_0_20px_rgba(201,169,98,0.1)]" />

        {trigrams.map((t, i) => {
          return (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 w-12 h-12 -ml-6 -mt-6 flex items-center justify-center transform-gpu"
              style={{
                transform: `rotate(${t.offset}deg) translateY(-145px) rotate(${-t.offset}deg)`,
              }}
            >
              <div
                className="transform"
                style={{ transform: `rotate(${t.offset + 90}deg)` }} // Rotate symbol to face center
              >
                <span className="text-3xl md:text-5xl text-accent-gold drop-shadow-[0_0_8px_rgba(201,169,98,0.5)] select-none font-serif leading-none">
                  {t.symbol}
                </span>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Inner Ring: Names (Counter-Rotating) */}
      <motion.div
        className="absolute inset-16 md:inset-24"
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute inset-0 rounded-full border border-accent-jade/20" />
        {trigrams.map((t, i) => {
          return (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 w-8 h-8 -ml-4 -mt-4 flex flex-col items-center justify-center text-accent-jade/80"
              style={{
                transform: `rotate(${t.offset}deg) translateY(-85px)`,
              }}
            >
              <span className="text-xs md:text-sm font-serif font-bold tracking-widest writing-vertical-rl transform rotate-180 opacity-80" style={{ textShadow: '0 0 10px rgba(74,158,143,0.3)' }}>
                {t.name}
              </span>
            </div>
          );
        })}
      </motion.div>

      {/* Central Area: Yin Yang & Orbit */}
      <div className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center">
        {/* Orbital Ring */}
        <motion.div
          className="absolute inset-0 rounded-full border border-accent-gold/10"
          animate={{ rotate: 360, scale: [1, 1.05, 1] }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
            scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
          }}
        >
          <div className="absolute top-0 left-1/2 w-2 h-2 -ml-1 bg-accent-gold/60 rounded-full shadow-[0_0_10px_rgba(201,169,98,0.8)]" />
        </motion.div>

        {/* Yin Yang Symbol (Styled) */}
        <motion.div
          className="w-20 h-20 md:w-24 md:h-24 rounded-full shadow-[0_0_30px_rgba(0,0,0,0.5)] overflow-hidden relative"
          style={{
            background: 'linear-gradient(135deg, #1a1a1c 0%, #000 100%)',
            border: '1px solid rgba(201,169,98,0.3)'
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        >
          {/* Yin Yang Construction */}
          <div className="absolute top-0 left-0 w-full h-full bg-text-primary/10 rounded-full mix-blend-overlay" />

          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id="yangGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e2e2e4" />
                <stop offset="100%" stopColor="#9CA3AF" />
              </linearGradient>
              <linearGradient id="yinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#374151" />
                <stop offset="100%" stopColor="#111827" />
              </linearGradient>
            </defs>
            {/* White side (Yang) */}
            <path d="M50,0 A50,50 0 0,1 50,100 A25,25 0 0,1 50,50 A25,25 0 0,0 50,0 Z" fill="url(#yangGrad)" />
            {/* Black side (Yin) */}
            <path d="M50,100 A50,50 0 0,1 50,0 A25,25 0 0,1 50,50 A25,25 0 0,0 50,100 Z" fill="url(#yinGrad)" />

            {/* Eyes */}
            <circle cx="50" cy="25" r="6" fill="#111827" />
            <circle cx="50" cy="75" r="6" fill="#e2e2e4" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
