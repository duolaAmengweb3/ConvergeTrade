'use client';

import { useState, useEffect, useCallback } from 'react';
import { HistoryRecord, AnalysisResult } from '@/types';
import {
  getHistory,
  getResultById,
  deleteResult,
  clearHistory as clearAllHistory,
} from '@/lib/storage';

export function useHistory() {
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  // Load history on mount
  useEffect(() => {
    const history = getHistory();
    setRecords(history);
    setLoading(false);
  }, []);

  // Refresh history
  const refresh = useCallback(() => {
    const history = getHistory();
    setRecords(history);
  }, []);

  // Get full result
  const getResult = useCallback((id: string): AnalysisResult | null => {
    return getResultById(id);
  }, []);

  // Delete a record
  const remove = useCallback(
    (id: string) => {
      deleteResult(id);
      refresh();
    },
    [refresh]
  );

  // Clear all history
  const clearHistory = useCallback(() => {
    clearAllHistory();
    setRecords([]);
  }, []);

  return {
    records,
    loading,
    refresh,
    getResult,
    remove,
    clearHistory,
  };
}
