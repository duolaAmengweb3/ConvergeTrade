'use client';

import { useState, useCallback } from 'react';
import { ConvergeState, UploadedImage, ConcernType, BirthInfo, AnalysisResult } from '@/types';
import { processImage, fileToBase64, createImagePreview, validateImageFile } from '@/lib/image';
import { analyzeImages } from '@/lib/gemini';
import { saveFullResult, saveSession, clearSession } from '@/lib/storage';

const initialState: ConvergeState = {
  step: 0,
  images: [],
  concern: null,
  birthInfo: null,
  isGenerating: false,
  result: null,
  error: null,
};

export function useConverge() {
  const [state, setState] = useState<ConvergeState>(initialState);

  // Step navigation
  const nextStep = useCallback(() => {
    setState((prev) => ({ ...prev, step: prev.step + 1, error: null }));
  }, []);

  const prevStep = useCallback(() => {
    setState((prev) => ({ ...prev, step: Math.max(0, prev.step - 1), error: null }));
  }, []);

  const goToStep = useCallback((step: number) => {
    setState((prev) => ({ ...prev, step, error: null }));
  }, []);

  // Image handling
  const addImage = useCallback(async (file: File) => {
    const validation = validateImageFile(file);
    if (!validation.valid) {
      setState((prev) => ({ ...prev, error: validation.error || '无效的图片文件' }));
      return;
    }

    try {
      const processedFile = await processImage(file);
      const preview = await createImagePreview(processedFile);

      const newImage: UploadedImage = {
        id: `img-${Date.now()}`,
        file: processedFile,
        preview,
        compressed: true,
      };

      setState((prev) => ({
        ...prev,
        images: [...prev.images, newImage].slice(0, 2), // Max 2 images
        error: null,
      }));
    } catch (error) {
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : '图片处理失败',
      }));
    }
  }, []);

  const removeImage = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      images: prev.images.filter((img) => img.id !== id),
    }));
  }, []);

  // Concern selection
  const setConcern = useCallback((concern: ConcernType) => {
    setState((prev) => ({ ...prev, concern, error: null }));
  }, []);

  // Birth info
  const setBirthInfo = useCallback((birthInfo: BirthInfo | null) => {
    setState((prev) => ({ ...prev, birthInfo, error: null }));
  }, []);

  // Generate analysis
  const generateAnalysis = useCallback(async () => {
    if (state.images.length === 0) {
      setState((prev) => ({ ...prev, error: '请至少上传一张图片' }));
      return;
    }

    if (!state.concern) {
      setState((prev) => ({ ...prev, error: '请选择您的困扰' }));
      return;
    }

    setState((prev) => ({ ...prev, isGenerating: true, error: null }));

    try {
      // Convert images to base64
      const base64Images = await Promise.all(
        state.images.map((img) => fileToBase64(img.file))
      );

      // Save session data
      saveSession({
        images: base64Images,
        concern: state.concern,
        birthInfo: state.birthInfo,
      });

      // Call Gemini API
      const result = await analyzeImages(
        base64Images,
        state.concern,
        state.birthInfo
          ? {
              type: state.birthInfo.type,
              data:
                state.birthInfo.type === 'datetime'
                  ? (state.birthInfo.datetime as Record<string, unknown>)
                  : (state.birthInfo.bazi as Record<string, unknown>),
            }
          : null
      );

      // Save result
      saveFullResult(result);
      clearSession();

      setState((prev) => ({
        ...prev,
        result,
        isGenerating: false,
        step: 4, // Go to result page
      }));
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isGenerating: false,
        error: error instanceof Error ? error.message : '分析失败，请重试',
      }));
    }
  }, [state.images, state.concern, state.birthInfo]);

  // Set result directly (for loading from history)
  const setResult = useCallback((result: AnalysisResult) => {
    setState((prev) => ({ ...prev, result, step: 4 }));
  }, []);

  // Reset state
  const reset = useCallback(() => {
    clearSession();
    setState(initialState);
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  return {
    state,
    nextStep,
    prevStep,
    goToStep,
    addImage,
    removeImage,
    setConcern,
    setBirthInfo,
    generateAnalysis,
    setResult,
    reset,
    clearError,
  };
}
