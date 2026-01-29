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

export default function ItemUploadPage() {
  const router = useRouter();
  const t = useTranslation();
  const [image, setImage] = useState<UploadedImage | null>(null);
  const [itemName, setItemName] = useState('');
  const [materialHint, setMaterialHint] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const steps = [
    { id: 1, label: t.itemMatch?.upload?.steps?.[0] || '上传物品' },
    { id: 2, label: t.itemMatch?.upload?.steps?.[1] || '生辰信息' },
    { id: 3, label: t.itemMatch?.upload?.steps?.[2] || '合契分析' },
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
    sessionStorage.setItem('item-image', JSON.stringify({
      preview: image.preview,
    }));
    if (itemName) sessionStorage.setItem('item-name', itemName);
    if (materialHint) sessionStorage.setItem('item-material', materialHint);

    router.push('/item/birth');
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
            {t.itemMatch?.upload?.title || '上传物品照片'}
          </h1>
          <p className="text-text-secondary mt-2">
            {t.itemMatch?.upload?.subtitle || '拍下你想测算的物品，我们将分析它与你的五行契合度'}
          </p>
        </div>

        {/* Stepper */}
        <Stepper steps={steps} currentStep={0} className="mb-8" />

        {/* Upload Guide */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-bg-secondary rounded-xl p-4 mb-6"
        >
          <h3 className="font-medium text-text-primary mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-accent-jade" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {t.itemMatch?.upload?.guide?.title || '拍摄建议'}
          </h3>
          <ul className="text-sm text-text-secondary space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-accent-jade">✓</span>
              {t.itemMatch?.upload?.guide?.tip1 || '确保物品主体清晰可见'}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-jade">✓</span>
              {t.itemMatch?.upload?.guide?.tip2 || '光线充足，能看清材质和颜色'}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-jade">✓</span>
              {t.itemMatch?.upload?.guide?.tip3 || '单个物品为主，避免杂乱背景'}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400">✗</span>
              {t.itemMatch?.upload?.guide?.tip4 || '不要上传二维码、截图、纯文字图片'}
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
              alt="Uploaded item"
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
                ? 'border-accent-gold bg-accent-gold/5'
                : 'border-border hover:border-accent-gold/50 hover:bg-bg-tertiary'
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
                <div className="animate-spin w-12 h-12 mx-auto border-2 border-accent-gold border-t-transparent rounded-full mb-4" />
              ) : (
                <svg className="w-12 h-12 mx-auto text-text-secondary mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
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

        {/* Optional: Item Info */}
        <div className="mt-6 space-y-4">
          <div>
            <label className="block text-sm text-text-secondary mb-1">
              {t.itemMatch?.upload?.itemName || '物品名称（可选）'}
            </label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder={t.itemMatch?.upload?.itemNamePlaceholder || '如：紫水晶手串'}
              className="w-full px-4 py-2 bg-bg-secondary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-1">
              {t.itemMatch?.upload?.materialHint || '材质提示（可选）'}
            </label>
            <input
              type="text"
              value={materialHint}
              onChange={(e) => setMaterialHint(e.target.value)}
              placeholder={t.itemMatch?.upload?.materialHintPlaceholder || '如：天然水晶、黄花梨木'}
              className="w-full px-4 py-2 bg-bg-secondary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Next Button */}
        <div className="mt-8">
          <Button
            variant="primary"
            fullWidth
            onClick={handleNext}
            disabled={!image}
          >
            {t.itemMatch?.upload?.nextStep || '下一步：输入生辰'}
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
