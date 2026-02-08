/**
 * Lingo API Integration for Word-by-Word Translation Analysis
 */

import { GoogleGenAI } from "@google/genai";

// Map common language names to locale codes
const LANGUAGE_TO_LOCALE: Record<string, string> = {
  English: "en",
  Spanish: "es",
  French: "fr",
  German: "de",
  Italian: "it",
  Portuguese: "pt",
  Russian: "ru",
  Japanese: "ja",
  Korean: "ko",
  Chinese: "zh",
  Arabic: "ar",
  Hindi: "hi",
  Dutch: "nl",
  Swedish: "sv",
  Norwegian: "no",
  Danish: "da",
  Finnish: "fi",
  Polish: "pl",
  Turkish: "tr",
  Vietnamese: "vi",
  Thai: "th",
};

interface LingoTranslationRequest {
  content: string;
  source_locale: string;
  target_locale: string;
  context?: string;
}

interface LingoTranslationResponse {
  translated: string;
  source_locale: string;
  target_locale: string;
}

interface WordTranslation {
  word_or_phrase: string;
  literal_translation: string;
  contextual_meaning: string;
  position_index: number;
}

interface TranslationResult {
  success: boolean;
  translations: WordTranslation[];
  error?: string;
}

/**
 * Call the Lingo API to translate text
 */
async function callLingoAPI(
  request: LingoTranslationRequest,
  apiKey: string
): Promise<LingoTranslationResponse> {
  const response = await fetch(
    "https://api.lingohub.com/v1/%7Bprj_m3rwmnj7hdgs4rvff9ypub0f%7D/resources",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Lingo API error (${response.status}): ${errorText}`);
  }

  return await response.json();
}

/**
 * Split text into words and phrases for analysis
 */
function splitIntoWords(text: string): string[] {
  return text
    .split(/\s+/)
    .filter((word) => word.length > 0)
    .map((word) => word.replace(/[.,!?;:]+$/, ""));
}

/**
 * Use Gemini to generate contextual explanations for why literal translations break down
 */
async function generateContextualExplanations(
  originalText: string,
  words: string[],
  literalTranslations: string[],
  sourceLanguage: string,
  targetLanguage: string,
  geminiKey: string | undefined
): Promise<string[]> {
  if (!geminiKey) {
    return words.map(() => "Translation context differs from literal meaning.");
  }
  
  const ai = new GoogleGenAI({ apiKey: geminiKey as string });

  const prompt = `You are a language expert explaining why word-to-word translations fail to convey proper meaning.

Original sentence in ${sourceLanguage}: "${originalText}"
Target language: ${targetLanguage}

For each word/phrase below, explain in 1-2 concise sentences why its literal translation is problematic or misleading. Focus on:
- Cultural context that's lost
- Grammatical particles that don't translate directly
- Idiomatic meanings that differ from literal meanings
- Word order or sentence structure issues

Words and their literal translations:
${words.map((word, i) => `${i + 1}. "${word}" → "${literalTranslations[i]}"`).join("\n")}

Respond with ONLY a JSON array of explanations, one per word, in the same order. Each explanation should be a clear, educational sentence.

Example format:
["explanation for word 1", "explanation for word 2", ...]`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const content = response.text || "";
    const parsed = JSON.parse(content);
    
    if (Array.isArray(parsed)) {
      return parsed;
    } else if (parsed.explanations && Array.isArray(parsed.explanations)) {
      return parsed.explanations;
    }
    const firstArray = Object.values(parsed).find(v => Array.isArray(v));
    return firstArray as string[] || [];
  } catch (error) {
    console.error("Gemini API error:", error);
    return words.map(() => "Translation context differs from literal meaning.");
  }
}

/**
 * Main function to translate text word-by-word and provide contextual analysis
 */
export async function translateWithLingo(
  params: {
    text: string;
    sourceLanguage: string;
    targetLanguage: string;
  },
  lingoApiKey: string,
  geminiApiKey?: string
): Promise<TranslationResult> {
  try {
    const { text, sourceLanguage, targetLanguage } = params;

    const sourceLocale = LANGUAGE_TO_LOCALE[sourceLanguage] || "en";
    const targetLocale = LANGUAGE_TO_LOCALE[targetLanguage] || "en";

    const words = splitIntoWords(text);
    const literalTranslations: string[] = [];

    for (const word of words) {
      try {
        const result = await callLingoAPI(
          {
            content: word,
            source_locale: sourceLocale,
            target_locale: targetLocale,
            context: "Word-to-word literal translation",
          },
          lingoApiKey
        );
        literalTranslations.push(result.translated);
      } catch (error) {
        console.error(`Failed to translate word "${word}":`, error);
        literalTranslations.push(word);
      }
    }

    const explanations = await generateContextualExplanations(
      text,
      words,
      literalTranslations,
      sourceLanguage,
      targetLanguage,
      geminiApiKey
    );

    const translations: WordTranslation[] = words.map((word, index) => ({
      word_or_phrase: word,
      literal_translation: literalTranslations[index] || word,
      contextual_meaning: explanations[index] || "Translation context differs from literal meaning.",
      position_index: index,
    }));

    return {
      success: true,
      translations,
    };
  } catch (error) {
    console.error("Translation error:", error);
    return {
      success: false,
      translations: [],
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
