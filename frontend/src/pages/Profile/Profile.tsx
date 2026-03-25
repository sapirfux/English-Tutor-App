import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../../app/store';
import styles from './Profile.module.css';

const AVATARS = ['🧒', '👧', '👦', '🧑', '🦊', '🐸', '🦁', '🐧', '🦄', '🐉'];

export default function Profile() {
  const navigate = useNavigate();
  const { setProfile } = useSessionStore();
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('🧒');

  function handleSave() {
    if (!name.trim()) return;
    setProfile({ id: crypto.randomUUID(), name: name.trim(), avatar });
    navigate('/');
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Who are you? 🌟</h1>

      <div className={styles.avatarGrid}>
        {AVATARS.map((a) => (
          <button
            key={a}
            className={`${styles.avatarBtn} ${avatar === a ? styles.selected : ''}`}
            onClick={() => setAvatar(a)}
          >
            {a}
          </button>
        ))}
      </div>

      <input
        className={styles.nameInput}
        placeholder="Your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={20}
      />

      <button className={styles.saveBtn} onClick={handleSave} disabled={!name.trim()}>
        Let's Play! 🎮
      </button>
    </div>
  );
}
