import type { World, Word } from '../types';

export const WORLDS: World[] = [
  { id: 1, name: 'Animals', theme: 'jungle', orderIndex: 1, unlockStarsRequired: 0, icon: '🦁' },
  { id: 2, name: 'Colors & Shapes', theme: 'treasure', orderIndex: 2, unlockStarsRequired: 6, icon: '🌈' },
  { id: 3, name: 'Food & Drinks', theme: 'treasure', orderIndex: 3, unlockStarsRequired: 12, icon: '🍎' },
];

export const WORDS_BY_WORLD: Record<number, Word[]> = {
  1: [
    { id: 'w1-1', worldId: 1, englishWord: 'Cat', hebrewTranslation: 'חתול', imageUrl: '/assets/images/words/cat.png', audioUrl: '/assets/audio/words/cat.mp3', difficultyLevel: 1, category: 'animals' },
    { id: 'w1-2', worldId: 1, englishWord: 'Dog', hebrewTranslation: 'כלב', imageUrl: '/assets/images/words/dog.png', audioUrl: '/assets/audio/words/dog.mp3', difficultyLevel: 1, category: 'animals' },
    { id: 'w1-3', worldId: 1, englishWord: 'Lion', hebrewTranslation: 'אריה', imageUrl: '/assets/images/words/lion.png', audioUrl: '/assets/audio/words/lion.mp3', difficultyLevel: 1, category: 'animals' },
    { id: 'w1-4', worldId: 1, englishWord: 'Bird', hebrewTranslation: 'ציפור', imageUrl: '/assets/images/words/bird.png', audioUrl: '/assets/audio/words/bird.mp3', difficultyLevel: 1, category: 'animals' },
    { id: 'w1-5', worldId: 1, englishWord: 'Fish', hebrewTranslation: 'דג', imageUrl: '/assets/images/words/fish.png', audioUrl: '/assets/audio/words/fish.mp3', difficultyLevel: 1, category: 'animals' },
    { id: 'w1-6', worldId: 1, englishWord: 'Elephant', hebrewTranslation: 'פיל', imageUrl: '/assets/images/words/elephant.png', audioUrl: '/assets/audio/words/elephant.mp3', difficultyLevel: 1, category: 'animals' },
    { id: 'w1-7', worldId: 1, englishWord: 'Rabbit', hebrewTranslation: 'ארנב', imageUrl: '/assets/images/words/rabbit.png', audioUrl: '/assets/audio/words/rabbit.mp3', difficultyLevel: 1, category: 'animals' },
    { id: 'w1-8', worldId: 1, englishWord: 'Frog', hebrewTranslation: 'צפרדע', imageUrl: '/assets/images/words/frog.png', audioUrl: '/assets/audio/words/frog.mp3', difficultyLevel: 1, category: 'animals' },
  ],
  2: [
    { id: 'w2-1', worldId: 2, englishWord: 'Red', hebrewTranslation: 'אדום', imageUrl: '/assets/images/words/red.png', audioUrl: '/assets/audio/words/red.mp3', difficultyLevel: 1, category: 'colors' },
    { id: 'w2-2', worldId: 2, englishWord: 'Blue', hebrewTranslation: 'כחול', imageUrl: '/assets/images/words/blue.png', audioUrl: '/assets/audio/words/blue.mp3', difficultyLevel: 1, category: 'colors' },
    { id: 'w2-3', worldId: 2, englishWord: 'Green', hebrewTranslation: 'ירוק', imageUrl: '/assets/images/words/green.png', audioUrl: '/assets/audio/words/green.mp3', difficultyLevel: 1, category: 'colors' },
    { id: 'w2-4', worldId: 2, englishWord: 'Yellow', hebrewTranslation: 'צהוב', imageUrl: '/assets/images/words/yellow.png', audioUrl: '/assets/audio/words/yellow.mp3', difficultyLevel: 1, category: 'colors' },
    { id: 'w2-5', worldId: 2, englishWord: 'Circle', hebrewTranslation: 'עיגול', imageUrl: '/assets/images/words/circle.png', audioUrl: '/assets/audio/words/circle.mp3', difficultyLevel: 1, category: 'shapes' },
    { id: 'w2-6', worldId: 2, englishWord: 'Square', hebrewTranslation: 'ריבוע', imageUrl: '/assets/images/words/square.png', audioUrl: '/assets/audio/words/square.mp3', difficultyLevel: 1, category: 'shapes' },
    { id: 'w2-7', worldId: 2, englishWord: 'Triangle', hebrewTranslation: 'משולש', imageUrl: '/assets/images/words/triangle.png', audioUrl: '/assets/audio/words/triangle.mp3', difficultyLevel: 1, category: 'shapes' },
    { id: 'w2-8', worldId: 2, englishWord: 'Star', hebrewTranslation: 'כוכב', imageUrl: '/assets/images/words/star.png', audioUrl: '/assets/audio/words/star.mp3', difficultyLevel: 1, category: 'shapes' },
  ],
  3: [
    { id: 'w3-1', worldId: 3, englishWord: 'Apple', hebrewTranslation: 'תפוח', imageUrl: '/assets/images/words/apple.png', audioUrl: '/assets/audio/words/apple.mp3', difficultyLevel: 1, category: 'food' },
    { id: 'w3-2', worldId: 3, englishWord: 'Banana', hebrewTranslation: 'בננה', imageUrl: '/assets/images/words/banana.png', audioUrl: '/assets/audio/words/banana.mp3', difficultyLevel: 1, category: 'food' },
    { id: 'w3-3', worldId: 3, englishWord: 'Milk', hebrewTranslation: 'חלב', imageUrl: '/assets/images/words/milk.png', audioUrl: '/assets/audio/words/milk.mp3', difficultyLevel: 1, category: 'drinks' },
    { id: 'w3-4', worldId: 3, englishWord: 'Bread', hebrewTranslation: 'לחם', imageUrl: '/assets/images/words/bread.png', audioUrl: '/assets/audio/words/bread.mp3', difficultyLevel: 1, category: 'food' },
    { id: 'w3-5', worldId: 3, englishWord: 'Orange', hebrewTranslation: 'תפוז', imageUrl: '/assets/images/words/orange.png', audioUrl: '/assets/audio/words/orange.mp3', difficultyLevel: 1, category: 'food' },
    { id: 'w3-6', worldId: 3, englishWord: 'Cake', hebrewTranslation: 'עוגה', imageUrl: '/assets/images/words/cake.png', audioUrl: '/assets/audio/words/cake.mp3', difficultyLevel: 1, category: 'food' },
    { id: 'w3-7', worldId: 3, englishWord: 'Water', hebrewTranslation: 'מים', imageUrl: '/assets/images/words/water.png', audioUrl: '/assets/audio/words/water.mp3', difficultyLevel: 1, category: 'drinks' },
    { id: 'w3-8', worldId: 3, englishWord: 'Pizza', hebrewTranslation: 'פיצה', imageUrl: '/assets/images/words/pizza.png', audioUrl: '/assets/audio/words/pizza.mp3', difficultyLevel: 1, category: 'food' },
  ],
};
