'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import GeneratingAnimation from '@/components/generating/GeneratingAnimation';
import { analyzeImages, InvalidSceneError } from '@/lib/gemini';
import { saveFullResult } from '@/lib/storage';
import { ConcernType, AnalysisResult } from '@/types';
import { useTranslation, useI18n } from '@/lib/i18n/context';

export default function GeneratingPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isInvalidScene, setIsInvalidScene] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const t = useTranslation();
  const { locale } = useI18n();
  const [animationComplete, setAnimationComplete] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    // Prevent double execution in React strict mode
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;

    // Validate session data
    const images = sessionStorage.getItem('converge-images');
    const concern = sessionStorage.getItem('converge-concern');

    console.log('Session data:', { hasImages: !!images, concern });

    if (!images || !concern) {
      console.error('Missing session data, redirecting to upload');
      router.push('/upload');
      return;
    }

    // Start analysis
    const runAnalysis = async () => {
      try {
        const imageData = JSON.parse(images) as Array<{ id: string; preview: string }>;
        const birthStr = sessionStorage.getItem('converge-birth');
        const birthInfo = birthStr ? JSON.parse(birthStr) : null;

        console.log('Starting analysis with', imageData.length, 'images');

        // Extract base64 from data URLs
        const base64Images = imageData.map((img) => {
          const base64 = img.preview.split(',')[1];
          return base64;
        });

        // Call Gemini API with locale
        const analysisResult = await analyzeImages(
          base64Images,
          concern as ConcernType,
          birthInfo,
          locale
        );

        console.log('Analysis complete:', analysisResult.id);

        // 保存用户上传的第一张图片到结果中（用于分享卡片）
        analysisResult.userImage = imageData[0]?.preview;

        // Save result
        saveFullResult(analysisResult);
        setResult(analysisResult);
        setAnalysisComplete(true);

        // Store result ID for result page
        sessionStorage.setItem('converge-result-id', analysisResult.id);
      } catch (err) {
        console.error('Analysis failed:', err);
        if (err instanceof InvalidSceneError) {
          setIsInvalidScene(true);
          setError(err.reason);
        } else {
          setError(err instanceof Error ? err.message : '分析失败，请重试');
        }
      }
    };

    runAnalysis();
  }, [router]);

  // Navigate when both animation and analysis are complete
  useEffect(() => {
    if (analysisComplete && animationComplete && result) {
      console.log('Both complete, navigating to result');
      // Clear session data
      sessionStorage.removeItem('converge-images');
      sessionStorage.removeItem('converge-concern');
      sessionStorage.removeItem('converge-birth');
      // Navigate to result
      router.push('/result');
    }
  }, [analysisComplete, animationComplete, result, router]);

  const handleAnimationComplete = useCallback(() => {
    console.log('Animation complete, analysis complete:', analysisComplete);
    setAnimationComplete(true);
  }, [analysisComplete]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <div className={`w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center ${
            isInvalidScene ? 'bg-accent-gold/10' : 'bg-red-500/10'
          }`}>
            {isInvalidScene ? (
              <svg
                className="w-8 h-8 text-accent-gold"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            ) : (
              <svg
                className="w-8 h-8 text-red-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            )}
          </div>
          <h1 className="font-serif text-2xl text-text-primary mb-2">
            {isInvalidScene ? t.generating.invalidScene : t.generating.analysisFailed}
          </h1>
          <p className="text-text-secondary mb-4">{error}</p>
          {isInvalidScene && (
            <p className="text-text-secondary/60 text-sm mb-6">
              {t.generating.invalidSceneHint}
            </p>
          )}
          <button
            onClick={() => router.push('/upload')}
            className="px-6 py-3 bg-accent-gold text-bg-primary rounded-lg hover:bg-accent-gold/90 transition-colors"
          >
            {t.generating.btnReupload}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <GeneratingAnimation onComplete={handleAnimationComplete} />
      {/* Show waiting message if animation is done but analysis is still running */}
      {animationComplete && !analysisComplete && (
        <p className="text-text-secondary mt-4 animate-pulse">
          {t.generating.analyzing}
        </p>
      )}
    </div>
  );
}
