import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { WORLDS } from '../../data/worlds';
import { useProgressStore } from '../../app/store';
import type { QuizType } from '../../types';
import styles from './World.module.css';

const QUIZ_TYPES: { type: QuizType; label: string; icon: string }[] = [
  { type: 'picture_to_word', label: 'See & Choose', icon: '🖼️➡️📝' },
  { type: 'audio_to_picture', label: 'Hear & Find', icon: '🔊➡️🖼️' },
  { type: 'picture_to_speech', label: 'Say It!', icon: '🖼️➡️🎙️' },
  { type: 'audio_to_word', label: 'Hear & Read', icon: '🔊➡️📝' },
];

export default function World() {
  const { worldId } = useParams<{ worldId: string }>();
  const navigate = useNavigate();
  const { worldProgress } = useProgressStore();

  const id = Number(worldId);
  const world = WORLDS.find((w) => w.id === id);
  const progress = worldProgress[id];

  if (!world) return <div>World not found</div>;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          ← Back
        </button>
        <h1 className={styles.worldTitle}>
          {world.icon} {world.name}
        </h1>
        <div className={styles.stars}>
          {[1, 2, 3].map((s) => (
            <span key={s} style={{ opacity: (progress?.stars ?? 0) >= s ? 1 : 0.3 }}>⭐</span>
          ))}
        </div>
      </header>

      <main className={styles.content}>
        <p className={styles.subtitle}>Pick a quiz to play!</p>
        <div className={styles.quizGrid}>
          {QUIZ_TYPES.map(({ type, label, icon }, i) => (
            <motion.button
              key={type}
              className={styles.quizCard}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/quiz/${id}/${type}`)}
            >
              <span className={styles.quizIcon}>{icon}</span>
              <span className={styles.quizLabel}>{label}</span>
            </motion.button>
          ))}
        </div>
      </main>
    </div>
  );
}
