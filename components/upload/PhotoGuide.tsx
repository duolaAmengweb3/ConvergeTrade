'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import { useTranslation } from '@/lib/i18n/context';

export default function PhotoGuide() {
  const t = useTranslation();

  const guidelines = [
    {
      icon: '✓',
      title: t.upload.guideFullDesk,
      description: t.upload.guideFullDeskDesc,
      good: true,
    },
    {
      icon: '✓',
      title: t.upload.guideLight,
      description: t.upload.guideLightDesc,
      good: true,
    },
    {
      icon: '✗',
      title: t.upload.guidePrivacy,
      description: t.upload.guidePrivacyDesc,
      good: false,
    },
    {
      icon: '✗',
      title: t.upload.guideData,
      description: t.upload.guideDataDesc,
      good: false,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Card variant="default" padding="md" className="mb-6">
        <h3 className="font-medium text-text-primary mb-4 flex items-center gap-2">
          <svg
            className="w-5 h-5 text-accent-gold"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          {t.upload.photoGuideTitle}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {guidelines.map((guide, index) => (
            <div
              key={index}
              className={`
                flex items-start gap-3 p-3 rounded-lg
                ${guide.good ? 'bg-accent-jade/5' : 'bg-red-500/5'}
              `}
            >
              <span
                className={`
                  flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs
                  ${
                    guide.good
                      ? 'bg-accent-jade/20 text-accent-jade'
                      : 'bg-red-500/20 text-red-400'
                  }
                `}
              >
                {guide.icon}
              </span>
              <div>
                <p className="text-sm text-text-primary font-medium">
                  {guide.title}
                </p>
                <p className="text-xs text-text-secondary mt-0.5">
                  {guide.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Privacy notice */}
      <div className="flex items-start gap-2 text-xs text-text-secondary">
        <svg
          className="w-4 h-4 flex-shrink-0 mt-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
        <p>
          {t.upload.privacyNote}
        </p>
      </div>
    </motion.div>
  );
}
