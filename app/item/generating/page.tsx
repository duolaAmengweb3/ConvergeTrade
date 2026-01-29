'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation, useI18n } from '@/lib/i18n/context';
import { BirthInfo, ItemMatchResult } from '@/types';

const PHASES = [
  { key: 'observe', duration: 3000 },
  { key: 'analyze', duration: 4000 },
  { key: 'converge', duration: 3000 },
];

const WISDOMS = [
  '五行相生，万物和谐',
  '金木水火土，各有所司',
  '物有五行，人有命数',
  '择物合契，顺应天时',
  '相生则吉，相克则避',
  '物我合一，方得其宜',
];

export default function ItemGeneratingPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isInvalidItem, setIsInvalidItem] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [animationComplete, setAnimationComplete] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [wisdom, setWisdom] = useState(WISDOMS[0]);
  const t = useTranslation();
  const { locale } = useI18n();
  const hasStartedRef = useRef(false);
  const resultRef = useRef<ItemMatchResult | null>(null);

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

    const imageStr = sessionStorage.getItem('item-image');
    const birthStr = sessionStorage.getItem('item-birth');

    if (!imageStr || !birthStr) {
      router.push('/item/upload');
      return;
    }

    const runAnalysis = async () => {
      try {
        const imageData = JSON.parse(imageStr) as { preview: string };
        const birthInfo = JSON.parse(birthStr) as BirthInfo;
        const itemName = sessionStorage.getItem('item-name') || undefined;
        const materialHint = sessionStorage.getItem('item-material') || undefined;

        // Extract base64 from data URL
        const base64 = imageData.preview.split(',')[1];

        const response = await fetch('/api/item-match', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            image: base64,
            birthInfo,
            itemName,
            materialHint,
            locale,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Analysis failed');
        }

        const result: ItemMatchResult = await response.json();

        // Check if image is valid
        if (!result.isValidItem) {
          setIsInvalidItem(true);
          setError(result.invalidReason || '请上传有效的物品照片');
          return;
        }

        // Save user image to result
        result.userImage = imageData.preview;

        // Save result
        localStorage.setItem('item-match-result', JSON.stringify(result));
        resultRef.current = result;
        setAnalysisComplete(true);

        sessionStorage.setItem('item-result-id', result.id);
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
      sessionStorage.removeItem('item-image');
      sessionStorage.removeItem('item-birth');
      sessionStorage.removeItem('item-name');
      sessionStorage.removeItem('item-material');

      router.push('/item/result');
    }
  }, [analysisComplete, animationComplete, router]);

  const phaseLabels = {
    observe: {
      title: t.itemMatch?.generating?.phases?.observe || '识物',
      desc: t.itemMatch?.generating?.phases?.observeDesc || '辨材质、察颜色、观形态...',
    },
    analyze: {
      title: t.itemMatch?.generating?.phases?.analyze || '合盘',
      desc: t.itemMatch?.generating?.phases?.analyzeDesc || '推演五行，测算契合...',
    },
    converge: {
      title: t.itemMatch?.generating?.phases?.converge || '成象',
      desc: t.itemMatch?.generating?.phases?.convergeDesc || '生成合契结论...',
    },
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <div className={`w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center ${
            isInvalidItem ? 'bg-accent-gold/10' : 'bg-red-500/10'
          }`}>
            {isInvalidItem ? (
              <svg className="w-8 h-8 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            ) : (
              <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            )}
          </div>
          <h1 className="font-serif text-2xl text-text-primary mb-2">
            {isInvalidItem
              ? (t.itemMatch?.generating?.invalidItem || '请上传物品照片')
              : (t.generating?.analysisFailed || '分析遇到问题')}
          </h1>
          <p className="text-text-secondary mb-4">{error}</p>
          {isInvalidItem && (
            <p className="text-text-secondary/60 text-sm mb-6">
              {t.itemMatch?.generating?.invalidItemHint || '请上传饰品、摆件、日用品等实物照片，二维码、截图等无法分析'}
            </p>
          )}
          <button
            onClick={() => router.push('/item/upload')}
            className="px-6 py-3 bg-accent-gold text-bg-primary rounded-lg hover:bg-accent-gold/90 transition-colors"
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
          className="absolute inset-0 rounded-full border-2 border-accent-gold/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />

        {/* Pulsing middle ring */}
        <motion.div
          className="absolute inset-4 rounded-full border border-accent-jade/40"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Center with five elements */}
        <div className="absolute inset-8 rounded-full bg-gradient-to-br from-bg-secondary to-bg-tertiary flex items-center justify-center">
          <motion.div
            className="text-4xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {currentPhase === 0 && '🔍'}
            {currentPhase === 1 && '☯️'}
            {currentPhase === 2 && '✨'}
          </motion.div>
        </div>

        {/* Five element dots */}
        {['金', '木', '水', '火', '土'].map((element, i) => {
          const angle = (i * 72 - 90) * (Math.PI / 180);
          const x = Math.cos(angle) * 80 + 96;
          const y = Math.sin(angle) * 80 + 96;
          const colors: Record<string, string> = {
            '金': '#C9A962',
            '木': '#4CAF50',
            '水': '#2196F3',
            '火': '#F44336',
            '土': '#795548',
          };

          return (
            <motion.div
              key={element}
              className="absolute w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{
                left: x - 12,
                top: y - 12,
                backgroundColor: colors[element],
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              {element}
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
          <h2 className="font-serif text-2xl text-accent-gold mb-2">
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
              i <= currentPhase ? 'bg-accent-gold' : 'bg-border'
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
          {t.itemMatch?.generating?.title || '合契师正在推演...'}
        </motion.p>
      )}
    </div>
  );
}
