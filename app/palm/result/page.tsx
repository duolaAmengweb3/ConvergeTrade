'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useTranslation } from '@/lib/i18n/context';
import { PalmReadingResult } from '@/types';

// 手形名称映射
const handShapeNames: Record<string, string> = {
  earth: '土形手',
  fire: '火形手',
  water: '水形手',
  wood: '木形手',
  metal: '金形手',
};

export default function PalmResultPage() {
  const router = useRouter();
  const t = useTranslation();
  const [result, setResult] = useState<PalmReadingResult | null>(null);

  useEffect(() => {
    const resultStr = localStorage.getItem('palm-reading-result');
    if (!resultStr) {
      router.push('/palm/upload');
      return;
    }

    try {
      const data = JSON.parse(resultStr) as PalmReadingResult;
      setResult(data);
    } catch {
      router.push('/palm/upload');
    }
  }, [router]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-accent-vermilion border-t-transparent rounded-full" />
      </div>
    );
  }

  const fortuneLevel = result.fortuneIndex >= 80 ? '上上' :
    result.fortuneIndex >= 60 ? '上' :
    result.fortuneIndex >= 40 ? '中' :
    result.fortuneIndex >= 20 ? '下' : '下下';

  return (
    <div className="min-h-screen py-8 px-4 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-4"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t.common?.back || '返回首页'}
          </Link>
        </div>

        {/* Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-vermilion/20 via-bg-secondary to-bg-tertiary border border-accent-vermilion/30 p-6 mb-6"
        >
          {/* User Image */}
          {result.userImage && (
            <div className="absolute top-4 right-4 w-20 h-20 rounded-lg overflow-hidden border border-accent-vermilion/30 opacity-60">
              <img src={result.userImage} alt="Palm" className="w-full h-full object-cover" />
            </div>
          )}

          <div className="flex items-start gap-6">
            {/* Fortune Index */}
            <div className="text-center">
              <div className="relative w-24 h-24">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-bg-tertiary" />
                  <circle
                    cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8"
                    strokeDasharray={`${result.fortuneIndex * 2.83} 283`}
                    className="text-accent-vermilion"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-accent-vermilion">{result.fortuneIndex}</span>
                  <span className="text-xs text-text-secondary">财运指数</span>
                </div>
              </div>
              <div className="mt-2 px-3 py-1 bg-accent-vermilion/20 rounded text-accent-vermilion text-sm font-medium">
                {fortuneLevel}格
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 pt-2">
              <h1 className="font-calligraphy text-2xl text-text-primary mb-2">掌纹论道</h1>
              <div className="flex flex-wrap gap-2 mb-3">
                {result.keywords?.map((keyword, i) => (
                  <span key={i} className="px-2 py-1 bg-accent-vermilion/10 text-accent-vermilion text-xs rounded">
                    {keyword}
                  </span>
                ))}
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">
                {result.summary}
              </p>
            </div>
          </div>

          {/* Hand Shape */}
          <div className="mt-4 pt-4 border-t border-accent-vermilion/20">
            <div className="flex items-center gap-4">
              <div className="px-3 py-1 bg-bg-tertiary rounded text-sm">
                <span className="text-text-secondary">手形：</span>
                <span className="text-accent-vermilion font-medium">{handShapeNames[result.handShape] || result.handShape}</span>
              </div>
              <div className="px-3 py-1 bg-bg-tertiary rounded text-sm">
                <span className="text-text-secondary">分析手：</span>
                <span className="text-text-primary">{result.handType === 'left' ? '左手（先天）' : '右手（后天）'}</span>
              </div>
            </div>
            <p className="mt-2 text-text-secondary text-sm">{result.handShapeAnalysis}</p>
          </div>
        </motion.div>

        {/* Trading Potential Radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card variant="default" padding="lg" className="mb-6">
            <h2 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
              <span className="text-accent-vermilion">📊</span>
              交易潜质评分
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { key: 'decisionMaking', label: '决断力', icon: '⚡' },
                { key: 'riskControl', label: '风控意识', icon: '🛡️' },
                { key: 'intuition', label: '盘感/直觉', icon: '🔮' },
                { key: 'patience', label: '耐心/持仓力', icon: '⏳' },
                { key: 'emotionControl', label: '情绪控制', icon: '🧘' },
                { key: 'wealthCapacity', label: '财富格局', icon: '💰' },
                { key: 'stressResistance', label: '抗压能力', icon: '💪' },
              ].map((item) => {
                const score = result.tradingPotential?.[item.key as keyof typeof result.tradingPotential] || 0;
                return (
                  <div key={item.key} className="flex items-center gap-3">
                    <span className="text-lg">{item.icon}</span>
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-text-secondary">{item.label}</span>
                        <span className="text-accent-vermilion font-medium">{score}</span>
                      </div>
                      <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${score}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-accent-vermilion to-accent-gold rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {result.tradingStyle && (
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-text-secondary text-sm">
                  <span className="text-accent-vermilion font-medium">适合风格：</span>
                  {result.tradingStyle}
                </p>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Main Lines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card variant="default" padding="lg" className="mb-6">
            <h2 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
              <span className="text-accent-vermilion">✋</span>
              三大主纹
            </h2>
            <div className="space-y-4">
              {[result.lifeLine, result.headLine, result.heartLine].filter(Boolean).map((line, i) => (
                <div key={i} className="p-4 bg-bg-tertiary rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-text-primary">
                      {line.name}
                      <span className="text-text-secondary text-sm ml-2">（{line.alias}）</span>
                    </h3>
                    <div className="flex gap-2">
                      <span className="px-2 py-0.5 bg-accent-vermilion/10 text-accent-vermilion text-xs rounded">
                        {line.length === 'long' ? '长' : line.length === 'short' ? '短' : '中'}
                      </span>
                      <span className="px-2 py-0.5 bg-accent-gold/10 text-accent-gold text-xs rounded">
                        {line.depth === 'deep' ? '深' : line.depth === 'shallow' ? '浅' : '适中'}
                      </span>
                    </div>
                  </div>
                  <p className="text-text-secondary text-sm mb-2">{line.interpretation}</p>
                  {line.classicQuote && (
                    <p className="text-text-secondary/60 text-xs italic border-l-2 border-accent-vermilion/30 pl-2">
                      {line.classicQuote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Auxiliary Lines */}
        {(result.fateLine || result.sunLine || result.moneyLine) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card variant="default" padding="lg" className="mb-6">
              <h2 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
                <span className="text-accent-gold">〰️</span>
                辅助纹线
              </h2>
              <div className="space-y-3">
                {[result.fateLine, result.sunLine, result.moneyLine].filter(Boolean).map((line, i) => (
                  <div key={i} className="p-3 bg-bg-tertiary rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-text-primary text-sm">{line!.name}</h3>
                      <span className="text-text-secondary text-xs">（{line!.alias}）</span>
                    </div>
                    <p className="text-text-secondary text-sm">{line!.interpretation}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Mounds Analysis */}
        {result.mounds && result.mounds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card variant="default" padding="lg" className="mb-6">
              <h2 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
                <span className="text-accent-jade">🏔️</span>
                八丘能量
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {result.mounds.map((mound, i) => (
                  <div key={i} className="p-3 bg-bg-tertiary rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-text-primary text-sm font-medium">{mound.name}</span>
                      <span className="text-accent-vermilion text-sm font-bold">{mound.fullness}</span>
                    </div>
                    <div className="h-1.5 bg-bg-secondary rounded-full overflow-hidden mb-2">
                      <div
                        className="h-full bg-gradient-to-r from-accent-jade to-accent-vermilion rounded-full transition-all"
                        style={{ width: `${mound.fullness}%` }}
                      />
                    </div>
                    <p className="text-text-secondary text-xs">{mound.tradingImpact}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Special Patterns */}
        {result.specialPatterns && result.specialPatterns.some(p => p.detected) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card variant="default" padding="lg" className="mb-6">
              <h2 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
                <span className="text-accent-gold">✨</span>
                特殊纹路
              </h2>
              <div className="space-y-3">
                {result.specialPatterns.filter(p => p.detected).map((pattern, i) => (
                  <div key={i} className="p-3 bg-accent-gold/5 border border-accent-gold/20 rounded-lg">
                    <h3 className="font-medium text-accent-gold mb-1">{pattern.name}</h3>
                    <p className="text-text-secondary text-sm mb-2">{pattern.meaning}</p>
                    {pattern.classicQuote && (
                      <p className="text-text-secondary/60 text-xs italic">{pattern.classicQuote}</p>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Trading Advice */}
        {result.tradingAdvice && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card variant="default" padding="lg" className="mb-6 border-accent-vermilion/30">
              <h2 className="font-serif text-lg text-text-primary mb-3 flex items-center gap-2">
                <span className="text-accent-vermilion">💡</span>
                交易建议
              </h2>
              <p className="text-text-secondary leading-relaxed">{result.tradingAdvice}</p>
            </Card>
          </motion.div>
        )}

        {/* Classic References */}
        {result.classicReferences && result.classicReferences.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card variant="default" padding="lg" className="mb-6">
              <h2 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
                <span className="text-accent-gold">📚</span>
                典籍引用
              </h2>
              <div className="space-y-3">
                {result.classicReferences.map((ref, i) => (
                  <div key={i} className="p-3 bg-bg-tertiary rounded-lg">
                    <p className="text-accent-gold text-sm font-medium mb-1">《{ref.book}》</p>
                    <p className="text-text-primary text-sm italic mb-2">「{ref.quote}」</p>
                    <p className="text-text-secondary text-sm">{ref.interpretation}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Formulas */}
        {result.formulas && result.formulas.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Card variant="default" padding="lg" className="mb-6">
              <h2 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
                <span className="text-accent-vermilion">📜</span>
                相术口诀
              </h2>
              <div className="space-y-2">
                {result.formulas.map((formula, i) => (
                  <div key={i} className="flex items-start gap-3 p-2">
                    <span className="text-accent-vermilion font-medium text-sm whitespace-nowrap">{formula.name}：</span>
                    <span className="text-text-secondary text-sm italic">「{formula.content}」</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-center text-xs text-text-secondary/50 mb-8"
        >
          {result.disclaimer}
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-bg-primary via-bg-primary to-transparent"
        >
          <div className="max-w-2xl mx-auto flex gap-3">
            <Button
              variant="ghost"
              fullWidth
              onClick={() => router.push('/palm/upload')}
            >
              再测一次
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={() => router.push('/')}
              className="!bg-accent-vermilion hover:!bg-accent-vermilion/90"
            >
              返回首页
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
