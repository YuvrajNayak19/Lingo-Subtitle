import z from "zod";

export const WordTranslationSchema = z.object({
  id: z.number(),
  analysis_id: z.number(),
  word_or_phrase: z.string(),
  literal_translation: z.string(),
  contextual_meaning: z.string(),
  position_index: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const SubtitleAnalysisSchema = z.object({
  id: z.number(),
  title: z.string(),
  source_language: z.string(),
  target_language: z.string(),
  original_text: z.string(),
  video_url: z.string().nullable(),
  input_type: z.enum(["text", "youtube", "document"]),
  source_language_auto_detected: z.number(), // SQLite boolean (0/1)
  created_at: z.string(),
  updated_at: z.string(),
});

export const SubtitleAnalysisWithWordsSchema = SubtitleAnalysisSchema.extend({
  word_translations: z.array(WordTranslationSchema),
});

export type WordTranslation = z.infer<typeof WordTranslationSchema>;
export type SubtitleAnalysis = z.infer<typeof SubtitleAnalysisSchema>;
export type SubtitleAnalysisWithWords = z.infer<typeof SubtitleAnalysisWithWordsSchema>;
