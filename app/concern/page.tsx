'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Stepper from '@/components/ui/Stepper';
import { ConcernType, Concern } from '@/types';

const steps = [
  { id: 1, label: '上传' },
  { id: 2, label: '困扰' },
  { id: 3, label: '生辰' },
  { id: 4, label: '结果' },
];

const concerns: Concern[] = [
  {
    id: 'restless',
    title: '心浮手躁',
    description: '交易时难以平静，频繁操作，容易冲动决策',
    icon: '🌊',
  },
  {
    id: 'scattered',
    title: '意散难凝',
    description: '注意力分散，难以专注于交易分析和策略执行',
    icon: '💭',
  },
  {
    id: 'sleepless',
    title: '夜深不止',
    description: '熬夜盯盘，作息紊乱，影响判断力',
    icon: '🌙',
  },
  {
    id: 'overtrading',
    title: '胜而不守',
    description: '盈利后过度自信，不及时止盈，最终回吐利润',
    icon: '📈',
  },
  {
    id: 'chasing',
    title: '亏而不止',
    description: '亏损后不愿止损，持续加仓，越陷越深',
    icon: '📉',
  },
];

export default function ConcernPage() {
  const router = useRouter();
  const [selectedConcern, setSelectedConcern] = useState<ConcernType | null>(null);
  const [hasImages, setHasImages] = useState(false);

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
            返回上传
          </Link>
          <h1 className="font-serif text-2xl text-text-primary">选择当前困扰</h1>
          <p className="text-text-secondary mt-2">
            选择最符合你目前状态的一项，以便获得更针对性的建议
          </p>
        </div>

        {/* Stepper */}
        <Stepper steps={steps} currentStep={1} className="mb-8" />

        {/* Concern options */}
        <div className="space-y-3">
          {concerns.map((concern, index) => (
            <motion.div
              key={concern.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                variant={selectedConcern === concern.id ? 'selected' : 'interactive'}
                padding="md"
                onClick={() => setSelectedConcern(concern.id)}
                className="cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <span className="text-2xl">{concern.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-medium text-text-primary mb-1">
                      {concern.title}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {concern.description}
                    </p>
                  </div>
                  {selectedConcern === concern.id && (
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
          ))}
        </div>

        {/* Next button */}
        <div className="mt-8">
          <Button
            variant="primary"
            fullWidth
            onClick={handleNext}
            disabled={!selectedConcern}
          >
            下一步：生辰信息（可跳过）
          </Button>
        </div>
      </div>
    </div>
  );
}
