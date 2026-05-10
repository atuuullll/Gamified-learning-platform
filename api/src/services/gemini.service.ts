import { env } from '../config/env.js';

interface GeminiPart {
  text?: string;
}

interface GeminiGenerateResponse {
  candidates?: Array<{
    content?: {
      parts?: GeminiPart[];
    };
  }>;
}

export interface GenerateMissionInput {
  topic: string;
  gradeLevel: number;
  numQuestions: number;
}

export async function generateMissionWithGemini({ topic, gradeLevel, numQuestions }: GenerateMissionInput) {
  if (!env.geminiApiKey) {
    throw new Error('GEMINI_API_KEY not configured');
  }

  const prompt = `
    Create a gamified learning mission for a student in Grade ${gradeLevel} about "${topic}".
    Return ONLY a JSON object with the following structure:
    {
      "title": "Mission Title",
      "description": "Short description",
      "lessonContent": "Detailed educational content about the topic...",
      "quizQuestions": [
        {
          "question": "Question text",
          "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
          "answerIndex": 0
        }
      ] (generate ${numQuestions} questions),
      "gameIdea": {
        "title": "Hands-on Activity Title",
        "materials": ["List of materials"],
        "steps": ["Step 1", "Step 2"]
      }
    }
  `;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${env.geminiApiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`Gemini API Error: ${response.statusText}`);
  }

  const result = (await response.json()) as GeminiGenerateResponse;
  const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error('No content generated');
  }

  const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
  return JSON.parse(cleanJson);
}
