
CREATE TABLE subtitle_analyses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  source_language TEXT NOT NULL,
  target_language TEXT NOT NULL,
  original_text TEXT NOT NULL,
  video_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE word_translations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  analysis_id INTEGER NOT NULL,
  word_or_phrase TEXT NOT NULL,
  literal_translation TEXT NOT NULL,
  contextual_meaning TEXT NOT NULL,
  position_index INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_word_translations_analysis_id ON word_translations(analysis_id);

INSERT INTO subtitle_analyses (title, source_language, target_language, original_text, video_url) VALUES
('Japanese Cooking Tutorial', 'Japanese', 'English', 'この料理はとても美味しいです。まず、野菜を切ります。', 'https://youtube.com/watch?v=example1'),
('Spanish Travel Vlog', 'Spanish', 'English', 'Hoy vamos a explorar la ciudad. ¡Qué bonito es este lugar!', 'https://youtube.com/watch?v=example2'),
('Korean Drama Scene', 'Korean', 'English', '사랑해요. 항상 곁에 있어줘서 고마워요.', 'https://youtube.com/watch?v=example3');

INSERT INTO word_translations (analysis_id, word_or_phrase, literal_translation, contextual_meaning, position_index) VALUES
(1, 'この (kono)', 'this', 'Used to indicate something close to the speaker, showing direct reference to the dish being prepared', 0),
(1, '料理 (ryouri)', 'cooking/dish', 'Refers to both the act of cooking and the prepared food itself, context determines meaning', 1),
(1, 'とても (totemo)', 'very', 'Intensifier that emphasizes the following adjective, commonly used in polite speech', 2),
(1, '美味しい (oishii)', 'delicious', 'Standard adjective for tasty food, different from umami which describes a specific taste', 3),
(1, 'まず (mazu)', 'first', 'Sequencing word meaning "first of all", used when listing steps in a process', 4),
(1, '野菜 (yasai)', 'vegetables', 'General term for vegetables, not specific to any type', 5),
(1, '切ります (kirimasu)', 'to cut', 'Polite present tense verb, the -masu ending shows formality and respect', 6),
(2, 'Hoy', 'today', 'Temporal marker setting the timeframe for the action', 0),
(2, 'vamos a', 'we are going to', 'Future construction showing intention, more immediate than simple future tense', 1),
(2, 'explorar', 'to explore', 'Infinitive verb suggesting discovery and adventure, not just visiting', 2),
(2, 'la ciudad', 'the city', 'Definite article "la" indicates a specific city already known in context', 3),
(2, '¡Qué bonito!', 'How beautiful!', 'Exclamatory phrase expressing strong positive emotion, "bonito" means pretty/beautiful', 4),
(2, 'este lugar', 'this place', '"Este" is masculine demonstrative agreeing with "lugar", showing proximity', 5),
(3, '사랑해요 (saranghaeyo)', 'I love you', 'Polite speech level (-요) making it respectful but warm, more formal than 사랑해', 0),
(3, '항상 (hangsang)', 'always', 'Emphasizes constancy and reliability in the relationship', 1),
(3, '곁에 (gyeote)', 'by my side', 'Literally means "beside" but emotionally conveys closeness and support', 2),
(3, '있어줘서 (isseojwoseo)', 'for being', 'Complex verb form: exist + do for me + because, shows gratitude for someone''s presence', 3),
(3, '고마워요 (gomawoyo)', 'thank you', 'Casual but polite thanks, less formal than 감사합니다 but still respectful', 4);
