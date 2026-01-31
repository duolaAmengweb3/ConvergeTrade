'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation, useI18n } from '@/lib/i18n/context';
import { BirthInfo, PalmReadingResult } from '@/types';

const PHASES = [
  { key: 'observe', duration: 3000 },
  { key: 'analyze', duration: 4000 },
  { key: 'converge', duration: 3000 },
];

const WISDOMS = [
  '手为人之外脑，掌纹如命之密码',
  '手如棉，福绵绵；手如柴，福散开',
  '纹深者志坚，纹浅者志弱',
  '掌厚者福厚，掌薄者福薄',
  '地纹深长寿自长，人纹清晰智慧长',
  '天纹平稳情绪稳，三纹合观知命运',
];

export default function PalmGeneratingPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isInvalidPalm, setIsInvalidPalm] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [animationComplete, setAnimationComplete] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [wisdom, setWisdom] = useState(WISDOMS[0]);
  const t = useTranslation();
  const { locale } = useI18n();
  const hasStartedRef = useRef(false);
  const resultRef = useRef<PalmReadingResult | null>(null);

  // Animation phases
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const runPhases = (index: number) => {
      if (index >= PHASES.length) {
        setAnimationComplete(true);
        return;
      }

      setCurrentPhase(index);
      setWisdom(WISDOMS[Math.floor(Math.random() * WISDOMS.length)]);

      timeoutId = setTimeout(() => {
        runPhases(index + 1);
      }, PHASES[index].duration);
    };

    runPhases(0);

    return () => clearTimeout(timeoutId);
  }, []);

  // Analysis
  useEffect(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;

    const imageStr = sessionStorage.getItem('palm-image');
    const handType = sessionStorage.getItem('palm-hand-type') || 'right';

    if (!imageStr) {
      router.push('/palm/upload');
      return;
    }

    const runAnalysis = async () => {
      try {
        const imageData = JSON.parse(imageStr) as { preview: string };
        const birthStr = sessionStorage.getItem('palm-birth');
        const birthInfo = birthStr ? JSON.parse(birthStr) as BirthInfo : null;

        // Extract base64 from data URL
        const base64 = imageData.preview.split(',')[1];

        const response = await fetch('/api/palm-reading', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            image: base64,
            birthInfo,
            handType,
            locale,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Analysis failed');
        }

        const result: PalmReadingResult = await response.json();

        // Check if image is valid
        if (!result.isValidPalm) {
          setIsInvalidPalm(true);
          setError(result.invalidReason || '请上传清晰的手掌照片');
          return;
        }

        // Save user image to result
        result.userImage = imageData.preview;

        // Save result
        localStorage.setItem('palm-reading-result', JSON.stringify(result));
        resultRef.current = result;
        setAnalysisComplete(true);

        sessionStorage.setItem('palm-result-id', result.id);
      } catch (err) {
        console.error('Analysis failed:', err);
        setError(err instanceof Error ? err.message : '分析失败，请重试');
      }
    };

    runAnalysis();
  }, [router, locale]);

  // Navigate when both complete
  useEffect(() => {
    if (analysisComplete && animationComplete && resultRef.current) {
      // Clear session data
      sessionStorage.removeItem('palm-image');
      sessionStorage.removeItem('palm-birth');
      sessionStorage.removeItem('palm-hand-type');

      router.push('/palm/result');
    }
  }, [analysisComplete, animationComplete, router]);

  const phaseLabels = {
    observe: {
      title: t.palm?.generating?.phases?.observe || '观掌',
      desc: t.palm?.generating?.phases?.observeDesc || '察手形、辨纹理、观丘位...',
    },
    analyze: {
      title: t.palm?.generating?.phases?.analyze || '推相',
      desc: t.palm?.generating?.phases?.analyzeDesc || '解三纹、析八丘、断命格...',
    },
    converge: {
      title: t.palm?.generating?.phases?.converge || '成论',
      desc: t.palm?.generating?.phases?.convergeDesc || '生成相术解读...',
    },
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <div className={`w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center ${
            isInvalidPalm ? 'bg-accent-vermilion/10' : 'bg-red-500/10'
          }`}>
            {isInvalidPalm ? (
              <svg className="w-8 h-8 text-accent-vermilion" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
              </svg>
            ) : (
              <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            )}
          </div>
          <h1 className="font-serif text-2xl text-text-primary mb-2">
            {isInvalidPalm
              ? (t.palm?.generating?.invalidPalm || '无法识别手掌')
              : (t.generating?.analysisFailed || '分析遇到问题')}
          </h1>
          <p className="text-text-secondary mb-4">{error}</p>
          {isInvalidPalm && (
            <p className="text-text-secondary/60 text-sm mb-6">
              {t.palm?.generating?.invalidPalmHint || '请上传手掌正面、五指张开、光线充足的清晰照片'}
            </p>
          )}
          <button
            onClick={() => router.push('/palm/upload')}
            className="px-6 py-3 bg-accent-vermilion text-white rounded-lg hover:bg-accent-vermilion/90 transition-colors"
          >
            {t.generating?.btnReupload || '重新上传'}
          </button>
        </div>
      </div>
    );
  }

  const currentPhaseKey = PHASES[currentPhase]?.key as 'observe' | 'analyze' | 'converge';
  const currentPhaseInfo = phaseLabels[currentPhaseKey] || phaseLabels.observe;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      {/* Main Animation */}
      <div className="relative w-48 h-48 mb-8">
        {/* Rotating outer ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-accent-vermilion/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />

        {/* Pulsing middle ring */}
        <motion.div
          className="absolute inset-4 rounded-full border border-accent-gold/40"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Center with palm icon */}
        <div className="absolute inset-8 rounded-full bg-gradient-to-br from-bg-secondary to-bg-tertiary flex items-center justify-center">
          <motion.div
            className="text-4xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {currentPhase === 0 && '🔮'}
            {currentPhase === 1 && '✋'}
            {currentPhase === 2 && '📜'}
          </motion.div>
        </div>

        {/* Floating palmistry symbols */}
        {['天', '地', '人', '命', '运', '财', '智', '情'].map((symbol, i) => {
          const angle = (i * 45 - 90) * (Math.PI / 180);
          const x = Math.cos(angle) * 85 + 96;
          const y = Math.sin(angle) * 85 + 96;

          return (
            <motion.div
              key={symbol}
              className="absolute w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold bg-accent-vermilion/20 text-accent-vermilion"
              style={{
                left: x - 12,
                top: y - 12,
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.25,
              }}
            >
              {symbol}
            </motion.div>
          );
        })}
      </div>

      {/* Phase Info */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPhase}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="text-center"
        >
          <h2 className="font-serif text-2xl text-accent-vermilion mb-2">
            {currentPhaseInfo.title}
          </h2>
          <p className="text-text-secondary">
            {currentPhaseInfo.desc}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Progress dots */}
      <div className="flex gap-2 mt-8">
        {PHASES.map((_, i) => (
          <motion.div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i <= currentPhase ? 'bg-accent-vermilion' : 'bg-border'
            }`}
            animate={i === currentPhase ? { scale: [1, 1.5, 1] } : {}}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        ))}
      </div>

      {/* Wisdom */}
      <motion.p
        key={wisdom}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-8 text-text-secondary/60 text-sm font-serif italic"
      >
        「{wisdom}」
      </motion.p>

      {/* Waiting message */}
      {animationComplete && !analysisComplete && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-text-secondary animate-pulse"
        >
          {t.palm?.generating?.title || '相师正在解读...'}
        </motion.p>
      )}
    </div>
  );
}
