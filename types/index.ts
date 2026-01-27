// Concern types
export type ConcernType =
  | 'restless'      // 心浮手躁
  | 'scattered'     // 意散难凝
  | 'sleepless'     // 夜深不止
  | 'overtrading'   // 胜而不守
  | 'chasing';      // 亏而不止

export interface Concern {
  id: ConcernType;
  title: string;
  description: string;
  icon: string;
}

// Birth info types
export interface BirthInfo {
  type: 'datetime' | 'bazi';
  datetime?: {
    year: number;
    month: number;
    day: number;
    hour: number;
  };
  bazi?: {
    year: string;
    month: string;
    day: string;
    hour: string;
  };
}

// Analysis result types
export interface Observation {
  id: string;
  content: string;
  category: 'environment' | 'posture' | 'objects' | 'lighting' | 'organization';
  importance: 'high' | 'medium' | 'low';
}

export interface Suggestion {
  id: string;
  title: string;
  description: string;
  relatedObservations: string[];
  completed: boolean;
}

// 开运物品推荐
export interface LuckyItem {
  element: '金' | '木' | '水' | '火' | '土';
  item: string;
  reason: string;
  placement: string;
}

export interface AnalysisResult {
  id: string;
  createdAt: string;
  convergeIndex: number;
  keywords: [string, string, string];
  summary: string;
  imageDescription: string;  // 观象师对照片的描述
  blessingWord: string;      // 开运箴言
  observations: Observation[];
  suggestions: Suggestion[];
  luckyItems: LuckyItem[];   // 开运物品推荐
  concern: ConcernType;
  imageCount: number;
}

// Upload state types
export interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  compressed: boolean;
}

// App state types
export interface ConvergeState {
  step: number;
  images: UploadedImage[];
  concern: ConcernType | null;
  birthInfo: BirthInfo | null;
  isGenerating: boolean;
  result: AnalysisResult | null;
  error: string | null;
}

// Gemini API types
export interface GeminiRequest {
  contents: {
    parts: Array<{
      text?: string;
      inline_data?: {
        mime_type: string;
        data: string;
      };
    }>;
  }[];
  generationConfig?: {
    responseMimeType?: string;
    temperature?: number;
    maxOutputTokens?: number;
  };
}

export interface GeminiResponse {
  candidates: {
    content: {
      parts: {
        text: string;
      }[];
    };
    finishReason: string;
  }[];
  usageMetadata?: {
    promptTokenCount: number;
    candidatesTokenCount: number;
  };
}

// History record
export interface HistoryRecord {
  id: string;
  createdAt: string;
  convergeIndex: number;
  keywords: [string, string, string];
  summary: string;
  concern: ConcernType;
}
