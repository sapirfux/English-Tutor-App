export type QuizType =
  | 'picture_to_word'
  | 'picture_to_speech'
  | 'audio_to_word'
  | 'audio_to_picture'
  | 'sentence_builder';

export type Difficulty = 'word' | 'phrase' | 'sentence';

export type Theme = 'treasure' | 'space' | 'jungle' | 'ocean';

export interface ChildProfile {
  id: string;
  name: string;
  avatar: string;
}

export interface World {
  id: number;
  name: string;
  theme: string;
  orderIndex: number;
  unlockStarsRequired: number;
  icon: string;
}

export interface Word {
  id: string;
  worldId: number;
  englishWord: string;
  hebrewTranslation: string;
  imageUrl: string;
  audioUrl: string;
  difficultyLevel: number;
  category: string;
}

export interface QuizQuestion {
  id: string;
  word: Word;
  options: Word[];
  quizType: QuizType;
}

export interface QuizResult {
  worldId: number;
  quizType: QuizType;
  score: number;
  total: number;
  starsEarned: number;
}

export interface WorldProgress {
  worldId: number;
  stars: number;
  completedQuizzes: number;
  unlocked: boolean;
}
