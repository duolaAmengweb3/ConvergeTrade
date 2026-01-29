import { NextRequest, NextResponse } from 'next/server';
import { ConcernType } from '@/types';
import { getSystemPrompt } from '@/lib/prompts';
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
    const { images, concern, birthInfo, locale = 'zh' } = body as {
      images: string[];
      concern: ConcernType;
      birthInfo?: { type: string; data: Record<string, unknown> } | null;
      locale?: Locale;
    };

    if (!images || images.length === 0) {
      return NextResponse.json(
        { error: 'No images provided' },
        { status: 400 }
      );
    }

    const systemPrompt = getSystemPrompt(concern, birthInfo, locale);

    // Build the parts array with text and images
    const parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }> = [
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

    const geminiRequest = {
      contents: [{ parts }],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.7,
        maxOutputTokens: 4096,
      },
    };

    console.log('Server: Calling Gemini API...');
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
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

    return NextResponse.json({ text: textContent });
  } catch (error) {
    console.error('Server: API route error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
