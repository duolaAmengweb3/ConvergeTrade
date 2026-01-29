'use client';

import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadedImage } from '@/types';
import { useTranslation } from '@/lib/i18n/context';

interface ImageUploaderProps {
  images: UploadedImage[];
  onAddImage: (file: File) => void;
  onRemoveImage: (id: string) => void;
  maxImages?: number;
}

export default function ImageUploader({
  images,
  onAddImage,
  onRemoveImage,
  maxImages = 1,
}: ImageUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const t = useTranslation();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);

      const files = Array.from(e.dataTransfer.files);
      const imageFiles = files.filter((file) =>
        file.type.startsWith('image/')
      );

      imageFiles.slice(0, maxImages - images.length).forEach(onAddImage);
    },
    [images.length, maxImages, onAddImage]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      files.slice(0, maxImages - images.length).forEach(onAddImage);
      e.target.value = '';
    },
    [images.length, maxImages, onAddImage]
  );

  const canAddMore = images.length < maxImages;

  return (
    <div className="space-y-4">
      {/* Image previews */}
      <AnimatePresence mode="popLayout">
        {images.map((image) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative rounded-xl overflow-hidden bg-bg-secondary border border-border"
          >
            <img
              src={image.preview}
              alt="Uploaded preview"
              className="w-full h-48 object-cover"
            />
            <button
              onClick={() => onRemoveImage(image.id)}
              className="absolute top-3 right-3 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
              aria-label="Remove image"
            >
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            {image.compressed && (
              <span className="absolute bottom-3 left-3 px-2 py-1 bg-black/50 text-white text-xs rounded">
                {t.upload.compressed}
              </span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Upload area */}
      {canAddMore && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`
            relative border-2 border-dashed rounded-xl p-8
            transition-all duration-300 cursor-pointer
            ${
              isDragOver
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
            <svg
              className="w-12 h-12 mx-auto text-text-secondary mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-text-primary mb-2">
              {t.upload.dropzone}
            </p>
            <p className="text-text-secondary text-sm">
              {t.upload.supportedFormats}
            </p>
          </div>
        </motion.div>
      )}

      {/* Image count indicator */}
      {images.length > 0 && (
        <p className="text-center text-accent-jade text-sm">
          {t.upload.uploaded}
        </p>
      )}
    </div>
  );
}
