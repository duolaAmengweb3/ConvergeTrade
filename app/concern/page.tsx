'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Stepper from '@/components/ui/Stepper';
import { ConcernType } from '@/types';
import { useTranslation } from '@/lib/i18n/context';

const concernIcons: Record<ConcernType, string> = {
  restless: '🌊',
  scattered: '💭',
  sleepless: '🌙',
  overtrading: '📈',
  chasing: '📉',
};

export default function ConcernPage() {
  const router = useRouter();
  const [selectedConcern, setSelectedConcern] = useState<ConcernType | null>(null);
  const [hasImages, setHasImages] = useState(false);
  const t = useTranslation();

  const steps = t.concern.steps.map((label, i) => ({ id: i + 1, label }));

  const concernTypes: ConcernType[] = ['restless', 'scattered', 'sleepless', 'overtrading', 'chasing'];

  useEffect(() => {
    // Check if images were uploaded
    const images = sessionStorage.getItem('converge-images');
    if (!images) {
      router.push('/upload');
      return;
    }
    setHasImages(true);
  }, [router]);

  const handleNext = () => {
    if (!selectedConcern) return;
    sessionStorage.setItem('converge-concern', selectedConcern);
    router.push('/birth');
  };

  if (!hasImages) {
    return null;
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/upload"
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
            {t.concern.backUpload}
          </Link>
          <h1 className="font-serif text-2xl text-text-primary">{t.concern.title}</h1>
          <p className="text-text-secondary mt-2">
            {t.concern.subtitle}
          </p>
        </div>

        {/* Stepper */}
        <Stepper steps={steps} currentStep={1} className="mb-8" />

        {/* Concern options */}
        <div className="space-y-3">
          {concernTypes.map((concernId, index) => {
            const concern = t.concern.concerns[concernId];
            return (
              <motion.div
                key={concernId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card
                  variant={selectedConcern === concernId ? 'selected' : 'interactive'}
                  padding="md"
                  onClick={() => setSelectedConcern(concernId)}
                  className="cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">{concernIcons[concernId]}</span>
                    <div className="flex-1">
                      <h3 className="font-medium text-text-primary mb-1">
                        {concern.title}
                      </h3>
                      <p className="text-sm text-text-secondary">
                        {concern.desc}
                      </p>
                    </div>
                    {selectedConcern === concernId && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-gold flex items-center justify-center"
                      >
                        <svg
                          className="w-4 h-4 text-bg-primary"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </motion.div>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Next button */}
        <div className="mt-8">
          <Button
            variant="primary"
            fullWidth
            onClick={handleNext}
            disabled={!selectedConcern}
          >
            {t.concern.nextStep}
          </Button>
        </div>
      </div>
    </div>
  );
}
