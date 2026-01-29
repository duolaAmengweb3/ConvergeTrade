'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import ConvergeIndex from '@/components/result/ConvergeIndex';
import FiveElementChart from '@/components/result/FiveElementChart';
import LayoutScoreChart from '@/components/result/LayoutScoreChart';
import Observations from '@/components/result/Observations';
import QuickActions from '@/components/result/QuickActions';
import LuckyItems from '@/components/result/LuckyItems';
import ShareCard from '@/components/result/ShareCard';
import { getResultById } from '@/lib/storage';
import { AnalysisResult } from '@/types';
import { useTranslation, useI18n } from '@/lib/i18n/context';

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const hasLoadedRef = useRef(false);
  const t = useTranslation();
  const { locale } = useI18n();

  useEffect(() => {
    // Prevent double execution in React strict mode
    if (hasLoadedRef.current) return;

    const resultId = sessionStorage.getItem('converge-result-id');
    console.log('Result page: looking for result ID:', resultId);

    if (!resultId) {
      console.log('Result page: no result ID found, redirecting to upload');
      router.push('/upload');
      return;
    }

    const storedResult = getResultById(resultId);
    console.log('Result page: loaded result:', storedResult ? 'found' : 'not found');

    if (!storedResult) {
      console.log('Result page: result not found in storage, redirecting to upload');
      router.push('/upload');
      return;
    }

    // Mark as loaded to prevent re-execution
    hasLoadedRef.current = true;

    setResult(storedResult);
    setLoading(false);

    // Clean up
    sessionStorage.removeItem('converge-result-id');
  }, [router]);

  if (loading || !result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-accent-gold border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            {t.result.navHome}
          </Link>
          <Link
            href="/history"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            {t.result.navHistory}
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </Link>
        </motion.div>

        {/* Converge Index */}
        <ConvergeIndex
          value={result.convergeIndex}
          keywords={result.keywords}
          summary={result.summary}
        />

        {/* Blessing Word */}
        {result.blessingWord && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-6 text-center"
          >
            <p className="text-accent-gold font-serif text-lg italic">
              「{result.blessingWord}」
            </p>
          </motion.div>
        )}

        {/* Image Description */}
        {result.imageDescription && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-6 p-4 bg-bg-secondary/50 rounded-lg border border-border/50"
          >
            <p className="text-sm text-text-secondary flex items-start gap-2">
              <svg
                className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent-jade"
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
              <span>
                <span className="text-text-secondary/70">{t.result.imageDescription}</span>
                {result.imageDescription}
              </span>
            </p>
          </motion.div>
        )}

        {/* Five Element Analysis */}
        {result.fiveElementAnalysis && (
          <>
            <div className="my-8 border-t border-border" />
            <FiveElementChart analysis={result.fiveElementAnalysis} />
          </>
        )}

        {/* Layout Score */}
        {result.layoutScore && (
          <>
            <div className="my-8 border-t border-border" />
            <LayoutScoreChart score={result.layoutScore} />
          </>
        )}

        {/* Divider */}
        <div className="my-8 border-t border-border" />

        {/* Observations */}
        <Observations observations={result.observations} />

        {/* Divider */}
        <div className="my-8 border-t border-border" />

        {/* Quick Actions */}
        <QuickActions suggestions={result.suggestions} />

        {/* Lucky Items */}
        {result.luckyItems && result.luckyItems.length > 0 && (
          <>
            <div className="my-8 border-t border-border" />
            <LuckyItems items={result.luckyItems} />
          </>
        )}

        {/* Trading Advice */}
        {result.tradingAdvice && (
          <>
            <div className="my-8 border-t border-border" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-gradient-to-br from-accent-gold/10 to-accent-jade/5 rounded-xl p-5 border border-accent-gold/20"
            >
              <h3 className="font-serif text-xl text-text-primary mb-3 flex items-center gap-2">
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
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
                {t.result.tradingAdvice}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {result.tradingAdvice}
              </p>
            </motion.div>
          </>
        )}

        {/* Share Card */}
        <ShareCard result={result} />

        {/* New analysis button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-4"
        >
          <Button
            variant="ghost"
            fullWidth
            onClick={() => router.push('/upload')}
          >
            {t.result.btnNewAnalysis}
          </Button>
        </motion.div>

        {/* Timestamp */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center text-text-secondary/50 text-xs mt-6"
        >
          {t.result.analysisTime}{new Date(result.createdAt).toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US')}
        </motion.p>
      </div>
    </div>
  );
}
