import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { franc } from "franc-min";
import { translateWithLingo } from "./lib/lingo";

const app = new Hono<{ Bindings: Env }>();

// Language code mapping from franc ISO 639-3 to full names
const LANGUAGE_MAP: Record<string, string> = {
  eng: "English",
  spa: "Spanish",
  fra: "French",
  deu: "German",
  ita: "Italian",
  por: "Portuguese",
  rus: "Russian",
  jpn: "Japanese",
  kor: "Korean",
  cmn: "Chinese",
  arb: "Arabic",
  hin: "Hindi",
  nld: "Dutch",
  swe: "Swedish",
  nor: "Norwegian",
  dan: "Danish",
  fin: "Finnish",
  pol: "Polish",
  tur: "Turkish",
  vie: "Vietnamese",
  tha: "Thai",
};

function detectLanguage(text: string): string {
  const langCode = franc(text);
  return LANGUAGE_MAP[langCode] || "English";
}

// Get all analyses (without word translations)
app.get("/api/analyses", async (c) => {
  const db = c.env.DB;
  
  const analyses = await db
    .prepare("SELECT * FROM subtitle_analyses ORDER BY created_at DESC")
    .all();
  
  return c.json(analyses.results);
});

// Get a single analysis with word translations
app.get("/api/analyses/:id", async (c) => {
  const id = c.req.param("id");
  const db = c.env.DB;
  
  const analysis = await db
    .prepare("SELECT * FROM subtitle_analyses WHERE id = ?")
    .bind(id)
    .first();
  
  if (!analysis) {
    return c.json({ error: "Analysis not found" }, 404);
  }
  
  const wordTranslations = await db
    .prepare("SELECT * FROM word_translations WHERE analysis_id = ? ORDER BY position_index ASC")
    .bind(id)
    .all();
  
  const result = {
    ...analysis,
    word_translations: wordTranslations.results,
  };
  
  return c.json(result);
});

// Create a new analysis
const CreateAnalysisSchema = z.object({
  title: z.string().min(1),
  target_language: z.string().min(1),
  original_text: z.string().min(1),
  video_url: z.string().url().optional(),
  input_type: z.enum(["text", "youtube", "document"]).default("text"),
});

app.post("/api/analyses", zValidator("json", CreateAnalysisSchema), async (c) => {
  const data = c.req.valid("json");
  const db = c.env.DB;
  
  // Auto-detect source language
  const sourceLanguage = detectLanguage(data.original_text);
  
  // Insert the analysis
  const analysisResult = await db
    .prepare(
      `INSERT INTO subtitle_analyses (title, source_language, target_language, original_text, video_url, input_type, source_language_auto_detected)
       VALUES (?, ?, ?, ?, ?, ?, 1)
       RETURNING *`
    )
    .bind(
      data.title,
      sourceLanguage,
      data.target_language,
      data.original_text,
      data.video_url || null,
      data.input_type
    )
    .first();
  
  if (!analysisResult) {
    return c.json({ error: "Failed to create analysis" }, 500);
  }
  
  // Integrate Lingo API for automatic word-by-word translation
  try {
    const translations = await translateWithLingo(
      {
        text: data.original_text,
        sourceLanguage: sourceLanguage,
        targetLanguage: data.target_language,
      },
      c.env.LINGO_API_KEY,
      c.env.GEMINI_API_KEY
    );

    if (translations.success) {
      // Insert word translations
      for (const translation of translations.translations) {
        await db
          .prepare(
            `INSERT INTO word_translations 
             (analysis_id, word_or_phrase, literal_translation, contextual_meaning, position_index)
             VALUES (?, ?, ?, ?, ?)`
          )
          .bind(
            analysisResult.id,
            translation.word_or_phrase,
            translation.literal_translation,
            translation.contextual_meaning,
            translation.position_index
          )
          .run();
      }
    }
  } catch (error) {
    console.error("Lingo API error:", error);
    // Continue even if translation fails - analysis is still created
  }
  
  return c.json(analysisResult, 201);
});

// Delete an analysis
app.delete("/api/analyses/:id", async (c) => {
  const id = c.req.param("id");
  const db = c.env.DB;
  
  // Delete word translations first
  await db
    .prepare("DELETE FROM word_translations WHERE analysis_id = ?")
    .bind(id)
    .run();
  
  // Delete the analysis
  const result = await db
    .prepare("DELETE FROM subtitle_analyses WHERE id = ? RETURNING *")
    .bind(id)
    .first();
  
  if (!result) {
    return c.json({ error: "Analysis not found" }, 404);
  }
  
  return c.json({ success: true });
});

export default app;
