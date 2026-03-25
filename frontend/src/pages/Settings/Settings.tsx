import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../../app/store';
import type { Theme } from '../../types';
import styles from './Settings.module.css';

const THEMES: { id: Theme; label: string; icon: string; preview: string }[] = [
  { id: 'treasure', label: 'Treasure Island', icon: '🏴‍☠️', preview: '#F5DEB3' },
  { id: 'space', label: 'Space Explorer', icon: '🚀', preview: '#0D0D2B' },
  { id: 'jungle', label: 'Jungle Safari', icon: '🌿', preview: '#1B4332' },
];

export default function Settings() {
  const navigate = useNavigate();
  const { theme, setTheme } = useSessionStore();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>← Back</button>
        <h1 className={styles.title}>Settings ⚙️</h1>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Choose Your Theme</h2>
        <div className={styles.themeGrid}>
          {THEMES.map((t) => (
            <button
              key={t.id}
              className={`${styles.themeCard} ${theme === t.id ? styles.selected : ''}`}
              style={{ background: t.preview }}
              onClick={() => setTheme(t.id)}
            >
              <span className={styles.themeIcon}>{t.icon}</span>
              <span className={styles.themeLabel}>{t.label}</span>
              {theme === t.id && <span className={styles.check}>✓</span>}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
