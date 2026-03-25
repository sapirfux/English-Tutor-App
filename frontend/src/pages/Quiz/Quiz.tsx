import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuiz, generateQuestions } from '../../hooks/useQuiz';
import { useAudio } from '../../hooks/useAudio';
import type { QuizType, Word } from '../../types';
import styles from './Quiz.module.css';

type AnswerState = 'idle' | 'correct' | 'wrong';

export default function Quiz() {
  const { worldId, quizType } = useParams<{ worldId: string; quizType: QuizType }>();
  const navigate = useNavigate();
  const { speak } = useAudio();
  const {
    currentQuestion,
    currentIndex,
    score,
    isLastQuestion,
    progress,
    startQuiz,
    nextQuestion,
    endQuiz,
    answer,
    calculateStars,
  } = useQuiz();

  const [answerState, setAnswerState] = useState<AnswerState>('idle');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const id = Number(worldId);

  useEffect(() => {
    if (!quizType) return;
    const questions = generateQuestions(id, quizType);
    startQuiz(questions);
  }, [id, quizType]);

  useEffect(() => {
    if (currentQuestion?.quizType === 'audio_to_picture' || currentQuestion?.quizType === 'audio_to_word') {
      speak(currentQuestion.word.englishWord);
    }
  }, [currentQuestion]);

  function handleAnswer(word: Word) {
    if (answerState !== 'idle') return;

    const correct = answer(word);
    setSelectedId(word.id);
    setAnswerState(correct ? 'correct' : 'wrong');

    if (correct) speak('Great job!');
    else speak(currentQuestion!.word.englishWord);

    setTimeout(() => {
      setAnswerState('idle');
      setSelectedId(null);
      if (isLastQuestion) {
        endQuiz();
        navigate('/results', {
          state: {
            worldId: id,
            quizType,
            score: score + (correct ? 1 : 0),
            total: 8,
            stars: calculateStars(),
          },
        });
      } else {
        nextQuestion();
      }
    }, 1200);
  }

  if (!currentQuestion) return <div className={styles.loading}>Loading...</div>;

  const { word, options, quizType: type } = currentQuestion;
  const showAudioButton = type === 'audio_to_picture' || type === 'audio_to_word';

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button className={styles.closeBtn} onClick={() => navigate(`/world/${id}`)}>✕</button>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
        </div>
        <div className={styles.score}>⭐ {score}</div>
      </header>

      <main className={styles.main}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className={styles.questionArea}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            {showAudioButton ? (
              <button className={styles.audioButton} onClick={() => speak(word.englishWord)}>
                🔊
                <span>Tap to hear!</span>
              </button>
            ) : (
              <div className={styles.imageContainer}>
                <img src={word.imageUrl} alt={word.englishWord} className={styles.wordImage} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div
          className={`${styles.optionsGrid} ${
            type === 'picture_to_speech' ? styles.singleOption : ''
          }`}
        >
          {type === 'picture_to_speech' ? (
            <button className={styles.micButton} onClick={() => speak(word.englishWord)}>
              🎙️
              <span>Say: "{word.englishWord}"</span>
            </button>
          ) : (
            options.map((opt) => {
              const isSelected = selectedId === opt.id;
              const isCorrect = opt.id === word.id;
              let cardClass = styles.optionCard;
              if (isSelected && answerState === 'correct') cardClass += ` ${styles.correct}`;
              if (isSelected && answerState === 'wrong') cardClass += ` ${styles.wrong}`;
              if (answerState !== 'idle' && isCorrect && !isSelected) cardClass += ` ${styles.reveal}`;

              return (
                <motion.button
                  key={opt.id}
                  className={cardClass}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handleAnswer(opt)}
                >
                  {type === 'audio_to_picture' ? (
                    <img src={opt.imageUrl} alt={opt.englishWord} />
                  ) : (
                    <span className={styles.optionWord}>{opt.englishWord}</span>
                  )}
                </motion.button>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
