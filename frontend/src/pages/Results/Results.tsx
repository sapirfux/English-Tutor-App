import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { useProgressStore } from '../../app/store';
import styles from './Results.module.css';

interface ResultsState {
  worldId: number;
  quizType: string;
  score: number;
  total: number;
  stars: number;
}

export default function Results() {
  const { state } = useLocation() as { state: ResultsState };
  const navigate = useNavigate();
  const { worldProgress, setWorldProgress, addStars } = useProgressStore();

  const { worldId, score, total, stars } = state ?? { worldId: 1, score: 0, total: 8, stars: 1 };

  useEffect(() => {
    const current = worldProgress[worldId] ?? { worldId, stars: 0, completedQuizzes: 0, unlocked: true };
    if (stars > current.stars) {
      setWorldProgress(worldId, {
        ...current,
        stars,
        completedQuizzes: current.completedQuizzes + 1,
      });
      addStars(stars - current.stars);

      // Unlock next world if enough stars
      const nextWorldId = worldId + 1;
      const nextProgress = worldProgress[nextWorldId];
      if (nextProgress && !nextProgress.unlocked && stars >= 2) {
        setWorldProgress(nextWorldId, { ...nextProgress, unlocked: true });
      }
    }
  }, []);

  return (
    <div className={styles.container}>
      <motion.div
        className={styles.card}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', bounce: 0.5 }}
      >
        <div className={styles.emoji}>
          {stars === 3 ? '🏆' : stars === 2 ? '🎉' : '👍'}
        </div>

        <h1 className={styles.title}>
          {stars === 3 ? 'Amazing!' : stars === 2 ? 'Great job!' : 'Good effort!'}
        </h1>

        <p className={styles.score}>
          {score} / {total} correct
        </p>

        <div className={styles.stars}>
          {[1, 2, 3].map((s) => (
            <motion.span
              key={s}
              className={styles.star}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: stars >= s ? 1 : 0.4, rotate: 0, opacity: stars >= s ? 1 : 0.3 }}
              transition={{ delay: s * 0.3, type: 'spring', bounce: 0.6 }}
            >
              ⭐
            </motion.span>
          ))}
        </div>

        <div className={styles.actions}>
          <button className={styles.btnSecondary} onClick={() => navigate(`/world/${worldId}`)}>
            More Quizzes
          </button>
          <button className={styles.btnPrimary} onClick={() => navigate('/')}>
            Back to Map
          </button>
        </div>
      </motion.div>
    </div>
  );
}
