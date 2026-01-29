import { AnalysisResult, ConcernType } from '@/types';
import { Locale } from './i18n';

export async function analyzeImages(
  images: string[], // base64 encoded images
  concern: ConcernType,
  birthInfo?: { type: string; data: Record<string, unknown> } | null,
  locale: Locale = 'zh'
): Promise<AnalysisResult> {
  try {
    console.log('Calling server API route...');

    // Call our own API route instead of Gemini directly
    // This way the request goes: Browser -> Vercel Server -> Gemini
    // Avoiding geo-restrictions on the client side
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        images,
        concern,
        birthInfo,
        locale,
      }),
    });

    console.log('Server API response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Server API error response:', errorData);
      throw new Error(
        `API request failed: ${response.status}. ${
          errorData.error || errorData.message || ''
        }`
      );
    }

    const data = await response.json();

    if (!data.text) {
      throw new Error('No response from server');
    }

    // Parse the JSON response
    const parsedResult = parseGeminiResponse(data.text, concern, images.length);

    return parsedResult;
  } catch (error) {
    console.error('Analysis error:', error);
    throw error;
  }
}

// 无效场景图错误
export class InvalidSceneError extends Error {
  constructor(public reason: string) {
    super(`无效的场景图：${reason}`);
    this.name = 'InvalidSceneError';
  }
}

interface GeminiParsedResponse {
  isValidScene?: boolean;
  invalidReason?: string;
  convergeIndex: number;
  keywords: string[];
  summary: string;
  imageDescription: string;
  blessingWord: string;
  fiveElementAnalysis?: {
    wood: number;
    fire: number;
    earth: number;
    metal: number;
    water: number;
    dominant: string;
    lacking: string;
    analysis: string;
  };
  layoutScore?: {
    mingTang: number;
    backSupport: number;
    leftDragon: number;
    rightTiger: number;
    organization: number;
    lighting: number;
  };
  observations: Array<{
    content: string;
    category: string;
    importance: string;
    impact?: string;
  }>;
  suggestions: Array<{
    title: string;
    description: string;
    relatedObservations: number[];
    priority?: string;
    effort?: string;
  }>;
  luckyItems?: Array<{
    element: string;
    item: string;
    reason: string;
    placement: string;
    taboo?: string;
  }>;
  tradingAdvice?: string;
}

function parseGeminiResponse(
  text: string,
  concern: ConcernType,
  imageCount: number
): AnalysisResult {
  try {
    const json: GeminiParsedResponse = JSON.parse(text);

    // 检查是否为无效场景图
    if (json.isValidScene === false) {
      throw new InvalidSceneError(
        json.invalidReason || '请上传桌面或室内环境的照片，而非二维码、截图等其他图片'
      );
    }

    // Validate and transform the response
    const result: AnalysisResult = {
      id: generateId(),
      createdAt: new Date().toISOString(),
      convergeIndex: Math.min(100, Math.max(0, json.convergeIndex || 50)),
      keywords: [
        json.keywords?.[0] || '待观察',
        json.keywords?.[1] || '需调整',
        json.keywords?.[2] || '可改善',
      ],
      summary: json.summary || '请重新分析以获取结果',
      imageDescription: json.imageDescription || '已分析您上传的桌面照片',
      blessingWord: json.blessingWord || '静心观势，顺势而为',
      fiveElementAnalysis: json.fiveElementAnalysis ? {
        wood: Math.min(100, Math.max(0, json.fiveElementAnalysis.wood || 50)),
        fire: Math.min(100, Math.max(0, json.fiveElementAnalysis.fire || 50)),
        earth: Math.min(100, Math.max(0, json.fiveElementAnalysis.earth || 50)),
        metal: Math.min(100, Math.max(0, json.fiveElementAnalysis.metal || 50)),
        water: Math.min(100, Math.max(0, json.fiveElementAnalysis.water || 50)),
        dominant: json.fiveElementAnalysis.dominant || '土',
        lacking: json.fiveElementAnalysis.lacking || '水',
        analysis: json.fiveElementAnalysis.analysis || '五行分布尚可，略有偏颇',
      } : undefined,
      layoutScore: json.layoutScore ? {
        mingTang: Math.min(100, Math.max(0, json.layoutScore.mingTang || 50)),
        backSupport: Math.min(100, Math.max(0, json.layoutScore.backSupport || 50)),
        leftDragon: Math.min(100, Math.max(0, json.layoutScore.leftDragon || 50)),
        rightTiger: Math.min(100, Math.max(0, json.layoutScore.rightTiger || 50)),
        organization: Math.min(100, Math.max(0, json.layoutScore.organization || 50)),
        lighting: Math.min(100, Math.max(0, json.layoutScore.lighting || 50)),
      } : undefined,
      observations: (json.observations || []).map((obs, index) => ({
        id: `obs-${index}`,
        content: obs.content,
        category: validateCategory(obs.category),
        importance: validateImportance(obs.importance),
        impact: obs.impact,
      })),
      suggestions: (json.suggestions || []).map((sug, index) => ({
        id: `sug-${index}`,
        title: sug.title,
        description: sug.description,
        relatedObservations: (sug.relatedObservations || []).map(
          (i) => `obs-${i}`
        ),
        completed: false,
        priority: validatePriority(sug.priority),
        effort: validateEffort(sug.effort),
      })),
      luckyItems: (json.luckyItems || []).map((item) => ({
        element: validateElement(item.element),
        item: item.item || '开运摆件',
        reason: item.reason || '调和五行，聚气纳福',
        placement: item.placement || '置于桌面适当位置',
        taboo: item.taboo,
      })),
      tradingAdvice: json.tradingAdvice,
      concern,
      imageCount,
    };

    return result;
  } catch (error) {
    console.error('Failed to parse Gemini response:', error, text);
    throw new Error('无法解析分析结果，请重试');
  }
}

function validateCategory(
  category: string
): 'environment' | 'posture' | 'objects' | 'lighting' | 'organization' {
  const validCategories = [
    'environment',
    'posture',
    'objects',
    'lighting',
    'organization',
  ];
  return validCategories.includes(category)
    ? (category as ReturnType<typeof validateCategory>)
    : 'environment';
}

function validateImportance(importance: string): 'high' | 'medium' | 'low' {
  const validImportance = ['high', 'medium', 'low'];
  return validImportance.includes(importance)
    ? (importance as ReturnType<typeof validateImportance>)
    : 'medium';
}

function validateElement(element: string): '金' | '木' | '水' | '火' | '土' {
  const validElements = ['金', '木', '水', '火', '土'];
  return validElements.includes(element)
    ? (element as ReturnType<typeof validateElement>)
    : '土';
}

function validatePriority(priority?: string): 'urgent' | 'important' | 'optional' {
  const validPriorities = ['urgent', 'important', 'optional'];
  return priority && validPriorities.includes(priority)
    ? (priority as ReturnType<typeof validatePriority>)
    : 'important';
}

function validateEffort(effort?: string): 'easy' | 'medium' | 'hard' {
  const validEfforts = ['easy', 'medium', 'hard'];
  return effort && validEfforts.includes(effort)
    ? (effort as ReturnType<typeof validateEffort>)
    : 'medium';
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
