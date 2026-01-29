'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Stepper from '@/components/ui/Stepper';
import ImageUploader from '@/components/upload/ImageUploader';
import PhotoGuide from '@/components/upload/PhotoGuide';
import { useConverge } from '@/hooks/useConverge';
import { useTranslation } from '@/lib/i18n/context';

export default function UploadPage() {
  const router = useRouter();
  const { state, addImage, removeImage, clearError } = useConverge();
  const t = useTranslation();

  const steps = t.upload.steps.map((label, i) => ({ id: i + 1, label }));

  const handleNext = () => {
    if (state.images.length === 0) {
      return;
    }
    // Save images to session storage for use in later pages
    const imageData = state.images.map((img) => ({
      id: img.id,
      preview: img.preview,
    }));
    sessionStorage.setItem('converge-images', JSON.stringify(imageData));
    router.push('/concern');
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
            {t.upload.backHome}
          </Link>
          <h1 className="font-serif text-2xl text-text-primary">{t.upload.title}</h1>
        </div>

        {/* Stepper */}
        <Stepper steps={steps} currentStep={0} className="mb-8" />

        {/* Error message */}
        {state.error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 flex items-center justify-between"
          >
            <span>{state.error}</span>
            <button onClick={clearError} className="p-1 hover:bg-red-500/20 rounded">
              <svg
                className="w-4 h-4"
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
          </motion.div>
        )}

        {/* Photo guide */}
        <PhotoGuide />

        {/* Image uploader */}
        <div className="mt-6">
          <ImageUploader
            images={state.images}
            onAddImage={addImage}
            onRemoveImage={removeImage}
            maxImages={1}
          />
        </div>

        {/* Next button */}
        <div className="mt-8">
          <Button
            variant="primary"
            fullWidth
            onClick={handleNext}
            disabled={state.images.length === 0}
          >
            {t.upload.nextStep}
          </Button>
        </div>
      </div>
    </div>
  );
}
