'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { ItemMatchResult } from '@/types';
import { useTranslation, useI18n } from '@/lib/i18n/context';

// Verdict color mapping
const verdictColors: Record<string, { bg: string; text: string; border: string }> = {
  '相宜': { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/30' },
  '可调': { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/30' },
  '不宜': { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30' },
};

// Element color mapping
const elementColors: Record<string, string> = {
  '金': '#C9A962',
  '木': '#4CAF50',
  '水': '#2196F3',
  '火': '#F44336',
  '土': '#795548',
};

export default function ItemResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<ItemMatchResult | null>(null);
  const [loading, setLoading] = useState(true);
  const hasLoadedRef = useRef(false);
  const t = useTranslation();
  const { locale } = useI18n();

  useEffect(() => {
    if (hasLoadedRef.current) return;

    const resultId = sessionStorage.getItem('item-result-id');
    if (!resultId) {
      router.push('/item/upload');
      return;
    }

    const storedResult = localStorage.getItem('item-match-result');
    if (!storedResult) {
      router.push('/item/upload');
      return;
    }

    hasLoadedRef.current = true;

    try {
      const parsed = JSON.parse(storedResult) as ItemMatchResult;
      setResult(parsed);
    } catch {
      router.push('/item/upload');
      return;
    }

    setLoading(false);
    sessionStorage.removeItem('item-result-id');
  }, [router]);

  if (loading || !result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-accent-gold border-t-transparent rounded-full" />
      </div>
    );
  }

  const verdictStyle = verdictColors[result.compatibility.verdict] || verdictColors['可调'];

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
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            {t.result?.navHome || '首页'}
          </Link>
          <span className="font-serif text-accent-gold">择物有数</span>
        </motion.div>

        {/* User Image */}
        {result.userImage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-xl overflow-hidden mb-6"
          >
            <img
              src={result.userImage}
              alt="Item"
              className="w-full h-48 object-contain bg-bg-secondary"
            />
          </motion.div>
        )}

        {/* Compatibility Index Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`rounded-xl p-6 ${verdictStyle.bg} ${verdictStyle.border} border`}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-text-secondary text-sm mb-1">
                {t.itemMatch?.result?.compatibilityIndex || '合契指数'}
              </h2>
              <div className="flex items-baseline gap-2">
                <span className={`text-5xl font-bold ${verdictStyle.text}`}>
                  {result.compatibility.score}
                </span>
                <span className="text-text-secondary">/100</span>
              </div>
            </div>
            <div className={`px-4 py-2 rounded-lg ${verdictStyle.bg} ${verdictStyle.border} border`}>
              <span className={`text-xl font-serif ${verdictStyle.text}`}>
                {result.compatibility.verdict}
              </span>
            </div>
          </div>

          {/* Keywords */}
          <div className="flex flex-wrap gap-2 mb-4">
            {result.compatibility.keywords.map((keyword, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-bg-primary/50 rounded-full text-sm text-text-primary"
              >
                {keyword}
              </span>
            ))}
          </div>

          {/* One-liner */}
          <p className="text-text-primary font-serif text-lg italic text-center">
            「{result.shareCard.oneLiner}」
          </p>
        </motion.div>

        {/* Item Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 p-4 bg-bg-secondary rounded-xl"
        >
          <h3 className="text-text-secondary text-sm mb-2">物品识别</h3>
          <p className="text-text-primary">{result.itemSummary}</p>
        </motion.div>

        {/* Item Wuxing Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6"
        >
          <h3 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold text-sm">物</span>
            {t.itemMatch?.result?.itemProfile?.title || '物品五行画像'}
          </h3>

          <div className="bg-bg-secondary rounded-xl p-4">
            {/* Primary & Secondary */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-text-secondary text-sm">主五行：</span>
                <span
                  className="px-3 py-1 rounded-full text-white font-bold"
                  style={{ backgroundColor: elementColors[result.wuxingProfile.primary] }}
                >
                  {result.wuxingProfile.primary}
                </span>
              </div>
              {result.wuxingProfile.secondary.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-text-secondary text-sm">副五行：</span>
                  {result.wuxingProfile.secondary.map((el, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-full text-white text-sm"
                      style={{ backgroundColor: elementColors[el] }}
                    >
                      {el}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Wuxing Bars */}
            <div className="space-y-2">
              {(['金', '木', '水', '火', '土'] as const).map((element) => {
                const scoreKey = { '金': 'metal', '木': 'wood', '水': 'water', '火': 'fire', '土': 'earth' }[element] as keyof typeof result.wuxingProfile.scores;
                const score = result.wuxingProfile.scores[scoreKey];
                return (
                  <div key={element} className="flex items-center gap-2">
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      style={{ backgroundColor: elementColors[element] }}
                    >
                      {element}
                    </span>
                    <div className="flex-1 h-2 bg-bg-tertiary rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: elementColors[element] }}
                        initial={{ width: 0 }}
                        animate={{ width: `${score}%` }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                      />
                    </div>
                    <span className="text-text-secondary text-xs w-8 text-right">{score}</span>
                  </div>
                );
              })}
            </div>

            {/* Evidence */}
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-text-secondary text-xs mb-2">识别依据：</p>
              <ul className="text-sm text-text-primary space-y-1">
                {result.wuxingProfile.evidence.map((ev, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-accent-jade">•</span>
                    {ev}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* User Wuxing Need */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6"
        >
          <h3 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-accent-jade/20 flex items-center justify-center text-accent-jade text-sm">命</span>
            {t.itemMatch?.result?.userProfile?.title || '你的五行需求'}
          </h3>

          <div className="bg-bg-secondary rounded-xl p-4">
            <div className="flex gap-4 mb-4">
              <div>
                <span className="text-text-secondary text-sm">喜用：</span>
                <div className="flex gap-1 mt-1">
                  {result.userWuxing.need.map((el, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-white text-sm"
                      style={{ backgroundColor: elementColors[el] }}
                    >
                      {el}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-text-secondary text-sm">忌讳：</span>
                <div className="flex gap-1 mt-1">
                  {result.userWuxing.avoid.map((el, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-white text-sm opacity-60"
                      style={{ backgroundColor: elementColors[el] }}
                    >
                      {el}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {result.userWuxing.notes.length > 0 && (
              <p className="text-sm text-text-secondary">
                {result.userWuxing.notes[0]}
              </p>
            )}
          </div>
        </motion.div>

        {/* Compatibility Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6"
        >
          <h3 className="font-serif text-lg text-text-primary mb-4">
            {t.itemMatch?.result?.analysis?.title || '合契分析'}
          </h3>

          <div className="space-y-3">
            {result.compatibility.reasoningBullets.map((bullet, i) => (
              <div
                key={i}
                className="bg-bg-secondary rounded-lg p-4"
              >
                <p className="text-text-primary font-medium mb-2">{bullet.claim}</p>
                <ul className="text-sm text-text-secondary space-y-1">
                  {bullet.because.map((reason, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="text-accent-gold">→</span>
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Classic Reference & Formulas */}
        {(result.classicReference || (result.formulas && result.formulas.length > 0)) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="mt-6"
          >
            <h3 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
              <span className="text-accent-gold">📜</span>
              {t.itemMatch?.result?.classics?.title || '典籍口诀'}
            </h3>

            {/* Classic Reference */}
            {result.classicReference && (
              <div className="bg-gradient-to-br from-amber-900/20 to-amber-800/10 rounded-xl p-4 border border-amber-700/30 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-amber-400 text-sm">《{result.classicReference.book}》</span>
                </div>
                <p className="text-text-primary font-serif italic mb-2">
                  「{result.classicReference.quote}」
                </p>
                <p className="text-sm text-text-secondary">
                  {result.classicReference.interpretation}
                </p>
              </div>
            )}

            {/* Formulas */}
            {result.formulas && result.formulas.length > 0 && (
              <div className="grid gap-3">
                {result.formulas.map((formula, i) => (
                  <div
                    key={i}
                    className="bg-bg-secondary rounded-lg p-3 border-l-2 border-accent-gold"
                  >
                    <span className="text-accent-gold text-sm font-medium">{formula.name}</span>
                    <p className="text-text-primary mt-1 font-serif">
                      {formula.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Trading Advice */}
        {result.tradingAdvice && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.68 }}
            className="mt-6"
          >
            <h3 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
              <span className="text-accent-jade">📊</span>
              {t.itemMatch?.result?.trading?.title || '交易员心法'}
            </h3>

            <div className="bg-gradient-to-br from-accent-jade/10 to-blue-900/10 rounded-xl p-4 border border-accent-jade/30">
              {/* Summary */}
              <p className="text-text-primary mb-4">{result.tradingAdvice.summary}</p>

              {/* Strengths */}
              {result.tradingAdvice.strengths.length > 0 && (
                <div className="mb-3">
                  <span className="text-accent-jade text-sm font-medium">利于交易：</span>
                  <ul className="mt-1 space-y-1">
                    {result.tradingAdvice.strengths.map((s, i) => (
                      <li key={i} className="text-sm text-text-primary flex items-start gap-2">
                        <span className="text-green-400">↑</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Cautions */}
              {result.tradingAdvice.cautions.length > 0 && (
                <div className="mb-3">
                  <span className="text-yellow-400 text-sm font-medium">需要注意：</span>
                  <ul className="mt-1 space-y-1">
                    {result.tradingAdvice.cautions.map((c, i) => (
                      <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                        <span className="text-yellow-400">⚠</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Best Timing */}
              <div className="mt-3 pt-3 border-t border-border">
                <span className="text-text-secondary text-sm">最佳使用时机：</span>
                <p className="text-text-primary text-sm mt-1">{result.tradingAdvice.bestTiming}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-6"
        >
          <h3 className="font-serif text-lg text-text-primary mb-4">
            {t.itemMatch?.result?.recommendations?.title || '使用建议'}
          </h3>

          {/* Do Now */}
          <div className="bg-gradient-to-br from-accent-gold/10 to-accent-jade/5 rounded-xl p-4 border border-accent-gold/20 mb-4">
            <h4 className="text-accent-gold text-sm font-medium mb-2">
              {t.itemMatch?.result?.recommendations?.doNow || '立即可做'}
            </h4>
            <ul className="space-y-2">
              {result.recommendations.doNow.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-text-primary">
                  <span className="text-accent-gold">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* How to Use */}
          {result.recommendations.howToUse.map((usage, i) => (
            <div key={i} className="bg-bg-secondary rounded-xl p-4 mb-3">
              <h4 className="text-text-primary font-medium mb-2">{usage.scenario}</h4>
              <div className="space-y-2">
                <div>
                  <span className="text-text-secondary text-sm">建议：</span>
                  <ul className="text-sm text-text-primary mt-1">
                    {usage.tips.map((tip, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <span className="text-accent-jade">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
                {usage.avoid.length > 0 && (
                  <div>
                    <span className="text-text-secondary text-sm">注意：</span>
                    <ul className="text-sm text-red-400/80 mt-1">
                      {usage.avoid.map((av, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span>✗</span>
                          {av}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Pairing */}
          {result.recommendations.pairing.length > 0 && (
            <div className="bg-bg-secondary rounded-xl p-4 mb-3">
              <h4 className="text-text-primary font-medium mb-2">
                {t.itemMatch?.result?.recommendations?.pairing || '搭配建议'}
              </h4>
              <ul className="text-sm text-text-primary space-y-1">
                {result.recommendations.pairing.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-accent-jade">+</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Alternatives */}
          {result.recommendations.alternatives.length > 0 && (
            <div className="bg-bg-secondary rounded-xl p-4">
              <h4 className="text-text-primary font-medium mb-2">
                {t.itemMatch?.result?.recommendations?.alternatives || '替代推荐'}
              </h4>
              <ul className="text-sm text-text-primary space-y-1">
                {result.recommendations.alternatives.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-accent-gold">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>

        {/* Safety Notes */}
        {result.safetyNotes && result.safetyNotes.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg"
          >
            <p className="text-sm text-yellow-400">
              {result.safetyNotes.join('；')}
            </p>
          </motion.div>
        )}

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-6 text-xs text-text-secondary/50 text-center"
        >
          {result.disclaimer}
        </motion.p>

        {/* New Analysis Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8"
        >
          <Button
            variant="primary"
            fullWidth
            onClick={() => router.push('/item/upload')}
          >
            {t.itemMatch?.result?.btnNewAnalysis || '测算新物品'}
          </Button>
          <Button
            variant="ghost"
            fullWidth
            onClick={() => router.push('/')}
            className="mt-2"
          >
            {t.result?.navHome || '返回首页'}
          </Button>
        </motion.div>

        {/* Timestamp */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center text-text-secondary/50 text-xs mt-6"
        >
          分析时间：{new Date(result.createdAt).toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US')}
        </motion.p>
      </div>
    </div>
  );
}
