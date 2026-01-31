'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Stepper from '@/components/ui/Stepper';
import { useTranslation } from '@/lib/i18n/context';
import { compressImage, createImagePreview } from '@/lib/image';

interface UploadedImage {
  id: string;
  preview: string;
  compressed: boolean;
}

export default function PalmUploadPage() {
  const router = useRouter();
  const t = useTranslation();
  const [image, setImage] = useState<UploadedImage | null>(null);
  const [handType, setHandType] = useState<'left' | 'right'>('right');
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const steps = [
    { id: 1, label: t.palm?.upload?.steps?.[0] || '上传手相' },
    { id: 2, label: t.palm?.upload?.steps?.[1] || '生辰信息' },
    { id: 3, label: t.palm?.upload?.steps?.[2] || '相术解读' },
  ];

  const handleAddImage = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) return;

    setIsUploading(true);
    try {
      const originalSize = file.size;
      const compressedFile = await compressImage(file);
      const preview = await createImagePreview(compressedFile);
      const compressed = compressedFile.size < originalSize;

      setImage({
        id: Date.now().toString(),
        preview,
        compressed,
      });
    } catch (error) {
      console.error('Failed to process image:', error);
    } finally {
      setIsUploading(false);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files[0]) handleAddImage(files[0]);
  }, [handleAddImage]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files[0]) handleAddImage(files[0]);
    e.target.value = '';
  }, [handleAddImage]);

  const handleNext = () => {
    if (!image) return;

    // Save data to session storage
    sessionStorage.setItem('palm-image', JSON.stringify({
      preview: image.preview,
    }));
    sessionStorage.setItem('palm-hand-type', handType);

    router.push('/palm/birth');
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-4"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t.common?.back || '返回'}
          </Link>
          <h1 className="font-serif text-2xl text-text-primary">
            {t.palm?.upload?.title || '上传手掌照片'}
          </h1>
          <p className="text-text-secondary mt-2">
            {t.palm?.upload?.subtitle || '拍下你的手掌，解读先天命格与交易潜质'}
          </p>
        </div>

        {/* Stepper */}
        <Stepper steps={steps} currentStep={0} className="mb-8" />

        {/* Hand Type Selection */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <label className="block text-sm text-text-secondary mb-3">
            {t.palm?.upload?.handTypeLabel || '选择要分析的手'}
          </label>
          <div className="flex gap-4">
            <button
              onClick={() => setHandType('right')}
              className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                handType === 'right'
                  ? 'border-accent-vermilion bg-accent-vermilion/10 text-accent-vermilion'
                  : 'border-border hover:border-accent-vermilion/50 text-text-secondary'
              }`}
            >
              <span className="block text-lg mb-1">🤚</span>
              <span className="text-sm font-medium">{t.palm?.upload?.rightHand || '右手'}</span>
              <span className="block text-xs opacity-70">{t.palm?.upload?.rightHandDesc || '后天发展'}</span>
            </button>
            <button
              onClick={() => setHandType('left')}
              className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                handType === 'left'
                  ? 'border-accent-vermilion bg-accent-vermilion/10 text-accent-vermilion'
                  : 'border-border hover:border-accent-vermilion/50 text-text-secondary'
              }`}
            >
              <span className="block text-lg mb-1">✋</span>
              <span className="text-sm font-medium">{t.palm?.upload?.leftHand || '左手'}</span>
              <span className="block text-xs opacity-70">{t.palm?.upload?.leftHandDesc || '先天命格'}</span>
            </button>
          </div>
        </motion.div>

        {/* Upload Guide */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-bg-secondary rounded-xl p-4 mb-6"
        >
          <h3 className="font-medium text-text-primary mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-accent-vermilion" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {t.palm?.upload?.guide?.title || '拍摄建议'}
          </h3>
          <ul className="text-sm text-text-secondary space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-accent-vermilion">✓</span>
              {t.palm?.upload?.guide?.tip1 || '手掌正面朝上，五指自然张开'}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-vermilion">✓</span>
              {t.palm?.upload?.guide?.tip2 || '光线均匀充足，掌纹清晰可见'}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-vermilion">✓</span>
              {t.palm?.upload?.guide?.tip3 || '手掌占据画面主体位置'}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400">✗</span>
              {t.palm?.upload?.guide?.tip4 || '避免手背、握拳、模糊等无效照片'}
            </li>
          </ul>
        </motion.div>

        {/* Image Preview or Upload Area */}
        {image ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-xl overflow-hidden bg-bg-secondary border border-border"
          >
            <img
              src={image.preview}
              alt="Uploaded palm"
              className="w-full h-64 object-contain bg-bg-tertiary"
            />
            <button
              onClick={() => setImage(null)}
              className="absolute top-3 right-3 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
            >
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            {image.compressed && (
              <span className="absolute bottom-3 left-3 px-2 py-1 bg-black/50 text-white text-xs rounded">
                已压缩
              </span>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`
              relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 cursor-pointer
              ${isDragOver
                ? 'border-accent-vermilion bg-accent-vermilion/5'
                : 'border-border hover:border-accent-vermilion/50 hover:bg-bg-tertiary'
              }
            `}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="text-center">
              {isUploading ? (
                <div className="animate-spin w-12 h-12 mx-auto border-2 border-accent-vermilion border-t-transparent rounded-full mb-4" />
              ) : (
                <svg className="w-12 h-12 mx-auto text-text-secondary mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
                </svg>
              )}
              <p className="text-text-primary mb-2">
                {t.upload?.dropzone || '拖拽图片到这里，或点击选择'}
              </p>
              <p className="text-text-secondary text-sm">
                {t.upload?.supportedFormats || '支持 JPG、PNG、WebP'}
              </p>
            </div>
          </motion.div>
        )}

        {/* Next Button */}
        <div className="mt-8">
          <Button
            variant="primary"
            fullWidth
            onClick={handleNext}
            disabled={!image}
            className="!bg-accent-vermilion hover:!bg-accent-vermilion/90"
          >
            {t.palm?.upload?.nextStep || '下一步：输入生辰'}
          </Button>
        </div>

        {/* Privacy Note */}
        <p className="mt-4 text-xs text-text-secondary/70 text-center">
          {t.upload?.privacyNote || '照片仅用于本次分析，不会存储在服务器'}
        </p>
      </div>
    </div>
  );
}
