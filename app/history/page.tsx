'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Modal from '@/components/ui/Modal';
import { useHistory } from '@/hooks/useHistory';
import { ConcernType } from '@/types';
import { useTranslation, useI18n } from '@/lib/i18n/context';

export default function HistoryPage() {
  const router = useRouter();
  const { records, loading, getResult, remove, clearHistory } = useHistory();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showClearModal, setShowClearModal] = useState(false);
  const t = useTranslation();
  const { locale } = useI18n();

  const concernLabels: Record<ConcernType, string> = {
    restless: t.concern.concerns.restless.title,
    scattered: t.concern.concerns.scattered.title,
    sleepless: t.concern.concerns.sleepless.title,
    overtrading: t.concern.concerns.overtrading.title,
    chasing: t.concern.concerns.chasing.title,
  };

  const handleViewResult = (id: string) => {
    const result = getResult(id);
    if (result) {
      sessionStorage.setItem('converge-result-id', id);
      router.push('/result');
    }
  };

  const handleDelete = () => {
    if (deleteId) {
      remove(deleteId);
      setDeleteId(null);
    }
  };

  const handleClearAll = () => {
    clearHistory();
    setShowClearModal(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-accent-gold border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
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
              {t.history.backHome}
            </Link>
            <h1 className="font-serif text-2xl text-text-primary">{t.history.title}</h1>
          </div>
          {records.length > 0 && (
            <button
              onClick={() => setShowClearModal(true)}
              className="text-sm text-text-secondary hover:text-red-400 transition-colors"
            >
              {t.history.btnClearAll}
            </button>
          )}
        </div>

        {/* Records list */}
        {records.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-bg-secondary flex items-center justify-center">
              <svg
                className="w-8 h-8 text-text-secondary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-text-secondary mb-6">{t.history.empty}</p>
            <Link href="/upload">
              <Button variant="primary">{t.history.btnStart}</Button>
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {records.map((record, index) => (
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    variant="interactive"
                    padding="md"
                    onClick={() => handleViewResult(record.id)}
                    className="cursor-pointer group"
                  >
                    <div className="flex items-start gap-4">
                      {/* Index circle */}
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent-gold/10 flex items-center justify-center">
                        <span className="text-lg font-semibold text-accent-gold tabular-nums">
                          {record.convergeIndex}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        {/* Keywords */}
                        <div className="flex flex-wrap gap-1 mb-2">
                          {record.keywords.map((keyword, i) => (
                            <span
                              key={i}
                              className="text-xs px-2 py-0.5 bg-bg-tertiary text-text-secondary rounded"
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>

                        {/* Summary */}
                        <p className="text-sm text-text-primary line-clamp-2">
                          {record.summary}
                        </p>

                        {/* Meta */}
                        <div className="flex items-center gap-3 mt-2 text-xs text-text-secondary">
                          <span>{concernLabels[record.concern]}</span>
                          <span>·</span>
                          <span>
                            {new Date(record.createdAt).toLocaleDateString(
                              locale === 'zh' ? 'zh-CN' : 'en-US'
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Delete button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteId(record.id);
                        }}
                        className="flex-shrink-0 p-2 rounded-lg text-text-secondary hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all"
                      >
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
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Delete confirmation modal */}
        <Modal
          isOpen={!!deleteId}
          onClose={() => setDeleteId(null)}
          title={t.history.deleteDialog.title}
          size="sm"
        >
          <p className="text-text-secondary mb-6">{t.history.deleteDialog.message}</p>
          <div className="flex gap-3">
            <Button
              variant="ghost"
              fullWidth
              onClick={() => setDeleteId(null)}
            >
              {t.common.cancel}
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={handleDelete}
              className="!bg-red-500 hover:!bg-red-600"
            >
              {t.common.delete}
            </Button>
          </div>
        </Modal>

        {/* Clear all confirmation modal */}
        <Modal
          isOpen={showClearModal}
          onClose={() => setShowClearModal(false)}
          title={t.history.clearDialog.title}
          size="sm"
        >
          <p className="text-text-secondary mb-6">
            {t.history.clearDialog.message}
          </p>
          <div className="flex gap-3">
            <Button
              variant="ghost"
              fullWidth
              onClick={() => setShowClearModal(false)}
            >
              {t.common.cancel}
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={handleClearAll}
              className="!bg-red-500 hover:!bg-red-600"
            >
              {t.history.btnClearAll}
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
}
