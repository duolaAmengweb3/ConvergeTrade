'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import html2canvas from 'html2canvas';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { AnalysisResult } from '@/types';
import { getShareCardText, SLOGANS, SLOGANS_EN } from '@/lib/prompts';
import { useTranslation, useI18n } from '@/lib/i18n/context';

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
  const [slogan, setSlogan] = useState('');
  const t = useTranslation();
  const { locale } = useI18n();

  useEffect(() => {
    const slogans = locale === 'en' ? SLOGANS_EN : SLOGANS;
    setSlogan(slogans[Math.floor(Math.random() * slogans.length)]);
  }, [locale]);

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
      result.summary,
      locale
    );
    navigator.clipboard.writeText(text);
  }, [result, locale]);

  const shareToTwitter = useCallback(() => {
    const text = getShareCardText(
      result.convergeIndex,
      result.keywords,
      result.summary,
      locale
    );
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  }, [result, locale]);

  const guaSymbol = getGuaSymbol(result.convergeIndex);
  const guaName = getGuaName(result.convergeIndex);

  return (
    <>
      {/* Hidden card for generation */}
      <div className="fixed -left-[9999px] -top-[9999px]">
        <div
          ref={cardRef}
          className="w-[380px] bg-[#0a0a0b] p-5 font-sans"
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

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '20px', color: '#f5f5f7', letterSpacing: '0.2em', marginBottom: '4px', fontFamily: 'serif' }}>
                {t.result.shareCard.title1}{t.result.shareCard.title2}
              </h2>
              <p style={{ fontSize: '10px', color: '#8e8e93', textTransform: 'uppercase', letterSpacing: '0.3em' }}>
                ConvergeTrade
              </p>
            </div>

            {/* User Image */}
            {result.userImage && (
              <div style={{ marginBottom: '16px', position: 'relative' }}>
                <div style={{
                  width: '100%',
                  height: '180px',
                  overflow: 'hidden',
                  border: '1px solid rgba(201, 169, 98, 0.3)',
                }}>
                  <img
                    src={result.userImage}
                    alt={t.result.shareCard.userImage}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                {/* Score Badge */}
                <div style={{
                  position: 'absolute',
                  bottom: '-20px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: '#0a0a0b',
                  border: '2px solid #c9a962',
                  borderRadius: '50%',
                  width: '56px',
                  height: '56px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#c9a962', fontFamily: 'serif', lineHeight: 1 }}>
                    {result.convergeIndex}
                  </span>
                  <span style={{ fontSize: '8px', color: '#4a9e8f', marginTop: '2px' }}>{t.result.shareCard.scoreUnit}</span>
                </div>
              </div>
            )}

            {/* If no user image, show score */}
            {!result.userImage && (
              <div style={{ textAlign: 'center', marginBottom: '20px', paddingTop: '8px' }}>
                <span style={{ fontSize: '48px', fontWeight: 'bold', color: '#c9a962', fontFamily: 'serif' }}>
                  {result.convergeIndex}
                </span>
                <span style={{ fontSize: '12px', color: '#4a9e8f', marginLeft: '4px' }}>{t.result.shareCard.scoreUnit}</span>
              </div>
            )}

            {/* Keywords - 简洁文字显示 */}
            <p style={{
              textAlign: 'center',
              fontSize: '12px',
              color: '#c9a962',
              marginBottom: '16px',
              marginTop: result.userImage ? '28px' : '0',
              letterSpacing: '0.05em',
            }}>
              {result.keywords.join('  ·  ')}
            </p>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-[#c9a962]/20" />
              <span className="text-[#c9a962]/50 text-xs text-nowrap">{t.result.shareCard.observationLabel}</span>
              <div className="flex-1 h-px bg-[#c9a962]/20" />
            </div>

            {/* Summary */}
            <p className="text-center text-[#f5f5f7]/85 text-sm leading-relaxed mb-5 px-2 font-serif">
              {result.summary}
            </p>

            {/* Slogan */}
            {slogan && (
              <div className="text-center mb-6">
                <p className="text-xs text-[#c9a962] tracking-widest font-serif italic opacity-90">
                  「 {slogan} 」
                </p>
              </div>
            )}

            {/* Footer */}
            <div className="flex justify-between items-center pt-4 border-t border-[#c9a962]/10">
              <div className="text-[10px] text-[#8e8e93]/60 tracking-wider leading-relaxed">
                <p>NO.{result.id.slice(0, 8).toUpperCase()}</p>
                <p>{new Date(result.createdAt).toLocaleDateString('zh-CN')}</p>
              </div>
              <div className="text-[10px] text-[#c9a962]/60 tracking-wider">
                converge-trade.vercel.app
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
          <span className="font-serif tracking-widest">{t.result.shareCard.btnSave}</span>
        </Button>
      </motion.div>

      {/* Share modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={t.result.shareCard.dialogTitle}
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
              {t.result.shareCard.btnSaveImage}
            </Button>
            <Button variant="secondary" onClick={copyShareText}>
              {t.result.shareCard.btnCopyText}
            </Button>
          </div>

          <div className="grid grid-cols-1">
            <Button variant="outline" onClick={shareToTwitter}>
              {t.result.shareCard.btnShareX}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
