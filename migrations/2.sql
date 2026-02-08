
ALTER TABLE subtitle_analyses ADD COLUMN input_type TEXT DEFAULT 'text';
ALTER TABLE subtitle_analyses ADD COLUMN source_language_auto_detected BOOLEAN DEFAULT 0;
