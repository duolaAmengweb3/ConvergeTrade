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

  return (
    <>
      {/* Hidden card for generation */}
      <div className="fixed -left-[9999px] -top-[9999px]">
        <div
          ref={cardRef}
          className="w-[400px] bg-bg-primary p-1"
        >
          {/* Golden Border Containter */}
          <div className="border border-accent-gold/50 p-6 relative overflow-hidden h-full">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #c9a962 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

            {/* Decorative Corners */}
            <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-accent-gold" />
            <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-accent-gold" />
            <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-accent-gold" />
            <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-accent-gold" />

            {/* Content */}
            <div className="text-center relative z-10">

              {/* Header */}
              <div className="mb-8 pt-4">
                <div className="w-12 h-12 mx-auto rounded-full border border-accent-gold flex items-center justify-center mb-3">
                  <span className="text-accent-gold text-2xl font-serif">卦</span>
                </div>
                <h2 className="font-serif text-2xl text-text-primary tracking-[0.3em]">
                  万象归盘
                </h2>
                <p className="text-xs text-text-secondary/60 mt-1 uppercase tracking-widest">ConvergeTrade</p>
              </div>

              {/* Main Index */}
              <div className="mb-8 relative">
                <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
                  {/* Decorative Rings */}
                  <div className="absolute inset-0 border border-dotted border-accent-gold/30 rounded-full" />
                  <div className="absolute inset-4 border border-accent-gold/50 rounded-full" />

                  <div className="flex flex-col items-center">
                    <span className="text-6xl font-serif text-accent-gold font-bold">{result.convergeIndex}</span>
                    <span className="text-xs text-accent-jade uppercase tracking-[0.2em] mt-2">Index</span>
                  </div>
                </div>
              </div>

              {/* Keywords */}
              <div className="flex flex-wrap justify-center gap-3 mb-8 px-4">
                {result.keywords.map((keyword, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-accent-gold/10 border border-accent-gold/20 text-accent-gold text-sm font-serif"
                  >
                    {keyword}
                  </span>
                ))}
              </div>

              {/* Summary line */}
              <div className="mb-8 px-4">
                <p className="text-text-primary/90 text-sm leading-relaxed border-t border-b border-border/50 py-4 font-light">
                  {result.summary}
                </p>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-end text-[10px] text-text-secondary/50 uppercase tracking-widest">
                <div>
                  <p>NO.{result.id.slice(0, 8).toUpperCase()}</p>
                  <p>{new Date(result.createdAt).toLocaleDateString('zh-CN')} // 观测</p>
                </div>
                {/* QR Code Placeholder */}
                <div className="w-12 h-12 bg-white p-0.5">
                  <div className="w-full h-full bg-bg-primary flex items-center justify-center text-[8px] text-center leading-none text-text-primary">
                    扫描<br />归盘
                  </div>
                </div>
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
