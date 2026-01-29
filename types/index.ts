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
  impact?: string;  // 对交易的具体影响
}

export interface Suggestion {
  id: string;
  title: string;
  description: string;
  relatedObservations: string[];
  completed: boolean;
  priority?: 'urgent' | 'important' | 'optional';
  effort?: 'easy' | 'medium' | 'hard';
}

// 开运物品推荐
export interface LuckyItem {
  element: '金' | '木' | '水' | '火' | '土';
  item: string;
  reason: string;
  placement: string;
  taboo?: string;  // 摆放禁忌
}

// 五行能量分析
export interface FiveElementAnalysis {
  wood: number;      // 木 0-100
  fire: number;      // 火 0-100
  earth: number;     // 土 0-100
  metal: number;     // 金 0-100
  water: number;     // 水 0-100
  dominant: string;  // 最旺元素
  lacking: string;   // 最缺元素
  analysis: string;  // 五行格局分析
}

// 风水典籍引用
export interface FengShuiWisdom {
  classic: string;        // 典籍名称
  quote: string;          // 原文引用
  interpretation: string; // 解读与应用
}

// 风水口诀
export interface FengShuiFormula {
  name: string;     // 口诀名称
  content: string;  // 口诀内容
}

// 布局评分
export interface LayoutScore {
  mingTang: number;     // 明堂开阔度 0-100
  backSupport: number;  // 靠山稳固度 0-100
  leftDragon: number;   // 青龙位能量 0-100
  rightTiger: number;   // 白虎位能量 0-100
  organization: number; // 整洁有序度 0-100
  lighting: number;     // 光线适宜度 0-100
}

export interface AnalysisResult {
  id: string;
  createdAt: string;
  convergeIndex: number;
  keywords: [string, string, string];
  summary: string;
  imageDescription: string;  // 观象师对照片的描述
  blessingWord: string;      // 开运箴言
  fengShuiWisdom?: FengShuiWisdom;            // 风水典籍引用
  formulas?: FengShuiFormula[];               // 风水口诀
  fiveElementAnalysis?: FiveElementAnalysis;  // 五行能量分析
  layoutScore?: LayoutScore;                   // 布局评分
  observations: Observation[];
  suggestions: Suggestion[];
  luckyItems: LuckyItem[];   // 开运物品推荐
  tradingAdvice?: string;    // 交易策略建议
  concern: ConcernType;
  imageCount: number;
  userImage?: string;        // 用户上传的图片 base64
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

// ==================== 择物有数类型 ====================

// 五行元素类型
export type WuxingElement = '金' | '木' | '水' | '火' | '土';

// 物品可见特征
export interface ItemVisibleFeatures {
  materialGuess: Array<'metal' | 'wood' | 'glass' | 'stone' | 'ceramic' | 'plastic' | 'crystal' | 'fabric' | 'unknown'>;
  colors: string[];
  shapeKeywords: Array<'round' | 'square' | 'sharp' | 'soft' | 'flowing' | 'long' | 'flat' | 'irregular'>;
  functionalSemantics: Array<'wearable' | 'decor' | 'lighting' | 'tool' | 'container' | 'spiritual' | 'unknown'>;
}

// 物品五行画像
export interface ItemWuxingProfile {
  primary: WuxingElement;
  secondary: WuxingElement[];
  scores: {
    metal: number;
    wood: number;
    water: number;
    fire: number;
    earth: number;
  };
  evidence: string[];
  uncertainty: number;
}

// 用户五行需求
export interface UserWuxingNeed {
  assumptionLevel: 'low' | 'medium' | 'high';
  balance: {
    metal: number;
    wood: number;
    water: number;
    fire: number;
    earth: number;
  };
  need: WuxingElement[];
  avoid: WuxingElement[];
  notes: string[];
}

// 合契结论
export interface CompatibilityResult {
  score: number;
  verdict: '相宜' | '可调' | '不宜';
  keywords: string[];
  reasoningBullets: Array<{
    claim: string;
    because: string[];
  }>;
}

// 使用建议
export interface ItemRecommendations {
  doNow: string[];
  howToUse: Array<{
    scenario: string;
    tips: string[];
    avoid: string[];
  }>;
  pairing: string[];
  alternatives: string[];
}

// 分享卡片
export interface ItemShareCard {
  title: string;
  oneLiner: string;
  score: number;
  tags: string[];
}

// 经典典籍引用
export interface ClassicReference {
  book: string;
  quote: string;
  interpretation: string;
}

// 命理口诀
export interface Formula {
  name: string;
  content: string;
}

// 交易建议
export interface TradingAdvice {
  summary: string;
  strengths: string[];
  cautions: string[];
  bestTiming: string;
}

// 择物有数完整分析结果
export interface ItemMatchResult {
  id: string;
  createdAt: string;
  isValidItem: boolean;
  invalidReason?: string;
  itemSummary: string;
  visibleFeatures: ItemVisibleFeatures;
  wuxingProfile: ItemWuxingProfile;
  classicReference?: ClassicReference;
  formulas?: Formula[];
  safetyNotes: string[];
  userWuxing: UserWuxingNeed;
  compatibility: CompatibilityResult;
  recommendations: ItemRecommendations;
  tradingAdvice?: TradingAdvice;
  shareCard: ItemShareCard;
  disclaimer: string;
  userImage?: string;
}

// 择物有数历史记录
export interface ItemMatchHistoryRecord {
  id: string;
  createdAt: string;
  itemSummary: string;
  score: number;
  verdict: '相宜' | '可调' | '不宜';
  keywords: string[];
  userImage?: string;
}
