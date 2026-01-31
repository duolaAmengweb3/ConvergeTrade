import { NextRequest, NextResponse } from 'next/server';
import { BirthInfo } from '@/types';
import { getPalmReadingPrompt } from '@/lib/prompts/palmistry';
import { Locale } from '@/lib/i18n';

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export async function POST(request: NextRequest) {
  try {
    if (!API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key is not configured' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const {
      image,
      birthInfo,
      handType = 'right',
      locale = 'zh'
    } = body as {
      image: string;
      birthInfo?: BirthInfo;
      handType?: 'left' | 'right';
      locale?: Locale;
    };

    if (!image) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      );
    }

    // 构建 prompt
    const prompt = getPalmReadingPrompt(birthInfo || null, handType, locale);

    const parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }> = [
      { text: prompt },
      {
        inline_data: {
          mime_type: 'image/jpeg',
          data: image,
        },
      },
    ];

    const geminiRequest = {
      contents: [{ parts }],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.7,
        maxOutputTokens: 8192,
      },
    };

    console.log('Server: Calling Gemini API for palm reading...');
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(geminiRequest),
    });

    console.log('Server: Gemini API response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Server: Gemini API error response:', errorData);
      return NextResponse.json(
        { error: `API request failed: ${response.status}`, details: errorData },
        { status: response.status }
      );
    }

    const data = await response.json();

    if (!data.candidates || data.candidates.length === 0) {
      return NextResponse.json(
        { error: 'No response from Gemini API' },
        { status: 500 }
      );
    }

    const textContent = data.candidates[0].content.parts[0].text;
    console.log('Server: Gemini response text (first 500 chars):', textContent?.substring(0, 500));

    let result;

    // 清理并修复 JSON
    const cleanAndFixJson = (content: string): string => {
      let cleaned = content.trim();

      // 移除 markdown 代码块标记
      cleaned = cleaned.replace(/^```json\s*/g, '').replace(/\s*```$/g, '');
      cleaned = cleaned.replace(/^```\s*/g, '').replace(/\s*```$/g, '');

      // 修复常见的 JSON 错误
      const chars = cleaned.split('');
      const bracketStack: string[] = [];
      let inString = false;
      let escapeNext = false;

      for (let i = 0; i < chars.length; i++) {
        const char = chars[i];

        if (escapeNext) {
          escapeNext = false;
          continue;
        }

        if (char === '\\' && inString) {
          escapeNext = true;
          continue;
        }

        if (char === '"') {
          inString = !inString;
          continue;
        }

        if (inString) continue;

        if (char === '[' || char === '{') {
          bracketStack.push(char);
        } else if (char === ']' || char === '}') {
          const lastOpen = bracketStack.pop();
          if (lastOpen === '[' && char === '}') {
            chars[i] = ']';
          } else if (lastOpen === '{' && char === ']') {
            chars[i] = '}';
          }
        }
      }

      return chars.join('');
    };

    try {
      const cleanedContent = cleanAndFixJson(textContent);
      result = JSON.parse(cleanedContent);
    } catch (parseError) {
      console.error('Server: Failed to parse Gemini response');
      console.error('Server: Parse error:', parseError);
      console.error('Server: Raw response (first 2000 chars):', textContent?.substring(0, 2000));

      return NextResponse.json(
        { error: 'Failed to parse API response', details: String(parseError) },
        { status: 500 }
      );
    }

    // 添加元数据
    result.id = `palm-${Date.now()}`;
    result.createdAt = new Date().toISOString();

    return NextResponse.json(result);
  } catch (error) {
    console.error('Server: Palm reading API error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
