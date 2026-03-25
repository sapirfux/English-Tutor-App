import { useQuizStore } from '../app/store';
import type { QuizQuestion, QuizType, Word } from '../types';
import { WORDS_BY_WORLD } from '../data/worlds';

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function getDistractors(correct: Word, allWords: Word[], count = 3): Word[] {
  const others = allWords.filter((w) => w.id !== correct.id);
  return shuffle(others).slice(0, count);
}

export function generateQuestions(worldId: number, quizType: QuizType, count = 8): QuizQuestion[] {
  const words = WORDS_BY_WORLD[worldId] ?? [];
  const selected = shuffle(words).slice(0, count);

  return selected.map((word) => ({
    id: `${word.id}-${quizType}`,
    word,
    options: shuffle([word, ...getDistractors(word, words)]),
    quizType,
  }));
}

export function useQuiz() {
  const { questions, currentIndex, score, isActive, startQuiz, nextQuestion, addScore, endQuiz } =
    useQuizStore();

  const currentQuestion = questions[currentIndex] ?? null;
  const isLastQuestion = currentIndex >= questions.length - 1;
  const progress = questions.length > 0 ? (currentIndex / questions.length) * 100 : 0;

  function answer(selectedWord: Word): boolean {
    const correct = selectedWord.id === currentQuestion?.word.id;
    if (correct) addScore();
    return correct;
  }

  function calculateStars(): number {
    const ratio = score / questions.length;
    if (ratio >= 0.9) return 3;
    if (ratio >= 0.6) return 2;
    return 1;
  }

  return {
    questions,
    currentQuestion,
    currentIndex,
    score,
    isActive,
    isLastQuestion,
    progress,
    startQuiz,
    nextQuestion,
    endQuiz,
    answer,
    calculateStars,
    generateQuestions,
  };
}
