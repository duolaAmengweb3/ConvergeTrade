'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const trigrams = [
  { symbol: '☰', name: '乾', label: 'Heaven' },
  { symbol: '☱', name: '兑', label: 'Lake' },
  { symbol: '☲', name: '离', label: 'Fire' },
  { symbol: '☳', name: '震', label: 'Thunder' },
  { symbol: '☴', name: '巽', label: 'Wind' },
  { symbol: '☵', name: '坎', label: 'Water' },
  { symbol: '☶', name: '艮', label: 'Mountain' },
  { symbol: '☷', name: '坤', label: 'Earth' },
];

export default function BaguaAnimation({ className = '' }: { className?: string }) {
  // Rotate the whole wheel
  return (
    <div className={`relative w-64 h-64 md:w-96 md:h-96 flex items-center justify-center ${className}`}>
      {/* Outer Ring with Trigrams */}
      <motion.div
        className="absolute inset-0 border-[1px] border-accent-gold/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        {trigrams.map((t, i) => {
          const angle = (i * 360) / 8;
          return (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-accent-gold/80 font-serif text-2xl md:text-3xl"
              style={{
                transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-140px)`,
              }}
            >
              <div className="transform -rotate-[${angle}deg]" style={{ transform: `rotate(${-angle}deg)` }}>
                {t.symbol}
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Middle Ring with Names */}
      <motion.div
        className="absolute inset-8 border-[1px] border-accent-jade/20 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      >
         {trigrams.map((t, i) => {
          const angle = (i * 360) / 8;
          return (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-accent-jade/60 font-serif text-sm md:text-base"
              style={{
                transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-100px)`,
              }}
            >
              <div style={{ transform: `rotate(${-angle}deg)` }}>
                {t.name}
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Inner Yin Yang Placeholder (Center) */}
      <div className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-bg-tertiary to-bg-primary border border-accent-gold/50 flex items-center justify-center shadow-[0_0_30px_rgba(201,169,98,0.2)]">
        <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 relative opacity-80"
        >
            {/* Simple Yin Yang via CSS shapes logic or SVG */}
             <svg viewBox="0 0 100 100" className="w-full h-full fill-current text-text-primary">
                <path d="M50,0C22.4,0,0,22.4,0,50s22.4,50,50,50s50-22.4,50-50S77.6,0,50,0z M50,100c-27.6,0-50-22.4-50-50S22.4,0,50,0 c13.8,0,25,11.2,25,25S63.8,50,50,50c-13.8,0-25-11.2-25-25S36.2,0,50,0c27.6,0,50,22.4,50,50S77.6,100,50,100z" opacity="0.1"/>
                {/* A simplified representation */}
                <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="1" fill="none" className="text-accent-gold/50"/>
                <path d="M50,50c0,13.8,11.2,25,25,25c13.8,0,25-11.2,25-25S50,0,50,0C22.4,0,0,22.4,0,50s22.4,50,50,50s50-22.4,50-50" fill="currentColor" className="text-text-primary/10"/>
             </svg>
        </motion.div>
      </div>
      
      {/* Decorative Glow */}
      <div className="absolute inset-0 bg-accent-gold/5 rounded-full blur-3xl animate-pulse-slow"></div>
    </div>
  );
}
