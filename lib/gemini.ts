import { GeminiRequest, GeminiResponse, AnalysisResult, ConcernType } from '@/types';
import { getSystemPrompt } from './prompts';

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export async function analyzeImages(
  images: string[], // base64 encoded images
  concern: ConcernType,
  birthInfo?: { type: string; data: Record<string, unknown> } | null
): Promise<AnalysisResult> {
  if (!API_KEY) {
    throw new Error('Gemini API key is not configured');
  }

  const systemPrompt = getSystemPrompt(concern, birthInfo);

  // Build the parts array with text and images
  const parts: GeminiRequest['contents'][0]['parts'] = [
    { text: systemPrompt },
  ];

  // Add images
  for (const imageBase64 of images) {
    parts.push({
      inline_data: {
        mime_type: 'image/jpeg',
        data: imageBase64,
      },
    });
  }

  const request: GeminiRequest = {
    contents: [{ parts }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.7,
      maxOutputTokens: 2048,
    },
  };

  try {
    console.log('Calling Gemini API...', API_URL);
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    console.log('Gemini API response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Gemini API error response:', errorData);
      throw new Error(
        `API request failed: ${response.status} ${response.statusText}. ${
          errorData.error?.message || ''
        }`
      );
    }

    const data: GeminiResponse = await response.json();

    if (!data.candidates || data.candidates.length === 0) {
      throw new Error('No response from Gemini API');
    }

    const textContent = data.candidates[0].content.parts[0].text;

    // Parse the JSON response
    const parsedResult = parseGeminiResponse(textContent, concern, images.length);

    return parsedResult;
  } catch (error) {
    console.error('Gemini API error:', error);
    throw error;
  }
}

interface GeminiParsedResponse {
  convergeIndex: number;
  keywords: string[];
  summary: string;
  imageDescription: string;
  blessingWord: string;
  observations: Array<{
    content: string;
    category: string;
    importance: string;
  }>;
  suggestions: Array<{
    title: string;
    description: string;
    relatedObservations: number[];
  }>;
  luckyItems?: Array<{
    element: string;
    item: string;
    reason: string;
    placement: string;
  }>;
}

function parseGeminiResponse(
  text: string,
  concern: ConcernType,
  imageCount: number
): AnalysisResult {
  try {
    const json: GeminiParsedResponse = JSON.parse(text);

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
      observations: (json.observations || []).map((obs, index) => ({
        id: `obs-${index}`,
        content: obs.content,
        category: validateCategory(obs.category),
        importance: validateImportance(obs.importance),
      })),
      suggestions: (json.suggestions || []).map((sug, index) => ({
        id: `sug-${index}`,
        title: sug.title,
        description: sug.description,
        relatedObservations: (sug.relatedObservations || []).map(
          (i) => `obs-${i}`
        ),
        completed: false,
      })),
      luckyItems: (json.luckyItems || []).map((item) => ({
        element: validateElement(item.element),
        item: item.item || '开运摆件',
        reason: item.reason || '调和五行，聚气纳福',
        placement: item.placement || '置于桌面适当位置',
      })),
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

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
