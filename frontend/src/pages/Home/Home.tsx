import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { WORLDS } from '../../data/worlds';
import { useProgressStore, useSessionStore } from '../../app/store';
import styles from './Home.module.css';

export default function Home() {
  const navigate = useNavigate();
  const { worldProgress } = useProgressStore();
  const { profile } = useSessionStore();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.playerInfo}>
          <span className={styles.avatar}>{profile?.avatar ?? '🧒'}</span>
          <span className={styles.name}>{profile?.name ?? 'Explorer'}</span>
        </div>
        <div className={styles.starsCount}>
          ⭐ {Object.values(worldProgress).reduce((sum, w) => sum + w.stars, 0)}
        </div>
        <button className={styles.settingsBtn} onClick={() => navigate('/settings')}>
          ⚙️
        </button>
      </header>

      <main className={styles.mapArea}>
        <h1 className={styles.title}>Choose Your Adventure!</h1>

        <div className={styles.worldGrid}>
          {WORLDS.map((world, i) => {
            const progress = worldProgress[world.id];
            const isUnlocked = progress?.unlocked ?? i === 0;

            return (
              <motion.button
                key={world.id}
                className={`${styles.worldCard} ${!isUnlocked ? styles.locked : ''}`}
                whileHover={isUnlocked ? { scale: 1.05 } : {}}
                whileTap={isUnlocked ? { scale: 0.95 } : {}}
                onClick={() => isUnlocked && navigate(`/world/${world.id}`)}
              >
                <span className={styles.worldIcon}>{world.icon}</span>
                <span className={styles.worldName}>{world.name}</span>
                <div className={styles.worldStars}>
                  {[1, 2, 3].map((s) => (
                    <span key={s} className={(progress?.stars ?? 0) >= s ? styles.starFilled : styles.starEmpty}>
                      ⭐
                    </span>
                  ))}
                </div>
                {!isUnlocked && <div className={styles.lockOverlay}>🔒</div>}
              </motion.button>
            );
          })}
        </div>
      </main>

      {!profile && (
        <motion.div
          className={styles.profilePrompt}
          initial={{ y: 100 }}
          animate={{ y: 0 }}
        >
          <p>What is your name?</p>
          <button onClick={() => navigate('/profile')} className={styles.profileBtn}>
            Set Up My Profile
          </button>
        </motion.div>
      )}
    </div>
  );
}
