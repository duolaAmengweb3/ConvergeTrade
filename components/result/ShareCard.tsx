'use client';

import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import html2canvas from 'html2canvas';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { AnalysisResult } from '@/types';
import { getShareCardText } from '@/lib/prompts';

interface ShareCardProps {
  result: AnalysisResult;
}

// 根据指数获取卦象
function getGuaSymbol(value: number): string {
  if (value >= 80) return '☰'; // 乾
  if (value >= 60) return '☱'; // 兑
  if (value >= 40) return '☲'; // 离
  if (value >= 20) return '☳'; // 震
  return '☵'; // 坎
}

function getGuaName(value: number): string {
  if (value >= 80) return '乾';
  if (value >= 60) return '兑';
  if (value >= 40) return '离';
  if (value >= 20) return '震';
  return '坎';
}

export default function ShareCard({ result }: ShareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateCard = useCallback(async () => {
    if (!cardRef.current) return;

    setIsGenerating(true);

    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#0a0a0b',
        scale: 2,
        useCORS: true,
      });

      const imageUrl = canvas.toDataURL('image/png');
      setGeneratedImage(imageUrl);
      setIsModalOpen(true);
    } catch (error) {
      console.error('Failed to generate share card:', error);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const downloadImage = useCallback(() => {
    if (!generatedImage) return;

    const link = document.createElement('a');
    link.download = `converge-trade-${result.id}.png`;
    link.href = generatedImage;
    link.click();
  }, [generatedImage, result.id]);

  const copyShareText = useCallback(() => {
    const text = getShareCardText(
      result.convergeIndex,
      result.keywords,
      result.summary
    );
    navigator.clipboard.writeText(text);
  }, [result]);

  const shareToTwitter = useCallback(() => {
    const text = getShareCardText(
      result.convergeIndex,
      result.keywords,
      result.summary
    );
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  }, [result]);

  const guaSymbol = getGuaSymbol(result.convergeIndex);
  const guaName = getGuaName(result.convergeIndex);

  return (
    <>
      {/* Hidden card for generation */}
      <div className="fixed -left-[9999px] -top-[9999px]">
        <div
          ref={cardRef}
          className="w-[380px] bg-[#0a0a0b] p-5"
          style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
        >
          {/* Main Card */}
          <div
            className="relative border border-[#c9a962]/60 p-6"
            style={{ background: 'linear-gradient(180deg, #0f0f10 0%, #0a0a0b 100%)' }}
          >
            {/* Corner Decorations */}
            <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-[#c9a962]" />
            <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-[#c9a962]" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-[#c9a962]" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-[#c9a962]" />

            {/* Header with Gua */}
            <div className="text-center mb-6">
              <div className="text-4xl text-[#c9a962] mb-2">{guaSymbol}</div>
              <h2 className="text-xl text-[#f5f5f7] tracking-[0.2em] mb-1">
                万象归盘
              </h2>
              <p className="text-[10px] text-[#8e8e93] uppercase tracking-[0.3em]">
                ConvergeTrade
              </p>
            </div>

            {/* Index Circle */}
            <div className="flex justify-center mb-6">
              <div className="relative w-32 h-32">
                {/* Outer decorative ring */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    border: '1px solid rgba(201, 169, 98, 0.3)',
                  }}
                />
                {/* Progress ring background */}
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    fill="none"
                    stroke="rgba(201, 169, 98, 0.15)"
                    strokeWidth="3"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    fill="none"
                    stroke="#c9a962"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={`${(result.convergeIndex / 100) * 364} 364`}
                  />
                </svg>
                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-bold text-[#c9a962]" style={{ fontFamily: 'Georgia, serif' }}>
                    {result.convergeIndex}
                  </span>
                  <span className="text-[10px] text-[#4a9e8f] uppercase tracking-[0.15em] mt-1">
                    {guaName} · Index
                  </span>
                </div>
              </div>
            </div>

            {/* Keywords */}
            <div className="flex justify-center gap-2 mb-5">
              {result.keywords.map((keyword, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 text-xs text-[#c9a962] border border-[#c9a962]/30"
                  style={{ background: 'rgba(201, 169, 98, 0.08)' }}
                >
                  {keyword}
                </span>
              ))}
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-[#c9a962]/20" />
              <span className="text-[#c9a962]/50 text-xs">观象所得</span>
              <div className="flex-1 h-px bg-[#c9a962]/20" />
            </div>

            {/* Summary */}
            <p className="text-center text-[#f5f5f7]/85 text-sm leading-relaxed mb-5 px-2">
              {result.summary}
            </p>

            {/* Footer */}
            <div className="flex justify-between items-end pt-3 border-t border-[#c9a962]/10">
              <div className="text-[10px] text-[#8e8e93]/60 uppercase tracking-wider">
                <p>No.{result.id.slice(0, 8).toUpperCase()}</p>
                <p>{new Date(result.createdAt).toLocaleDateString('zh-CN')}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-[#c9a962]/60 tracking-wider">converge-trade.vercel.app</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Generate button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-8"
      >
        <Button
          variant="primary"
          fullWidth
          onClick={generateCard}
          loading={isGenerating}
          className="shadow-[0_0_20px_rgba(201,169,98,0.2)]"
        >
          <span className="font-serif tracking-widest">保存归盘卡片</span>
        </Button>
      </motion.div>

      {/* Share modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="归盘卡片"
        size="md"
      >
        <div className="space-y-6">
          {/* Preview */}
          {generatedImage && (
            <div className="rounded-lg overflow-hidden border border-border shadow-2xl">
              <img
                src={generatedImage}
                alt="Share card"
                className="w-full"
              />
            </div>
          )}

          {/* Actions */}
          <div className="grid grid-cols-2 gap-4">
            <Button variant="secondary" onClick={downloadImage}>
              保存图片
            </Button>
            <Button variant="secondary" onClick={copyShareText}>
              复制解读
            </Button>
          </div>

          <div className="grid grid-cols-1">
            <Button variant="outline" onClick={shareToTwitter}>
              分享到 X (Twitter)
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
