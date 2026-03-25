# Architecture Document
# English Treasure Quest

**Version:** 1.0
**Date:** 2026-03-07

---

## 1. System Overview

```
┌─────────────────────────────────────────────────────────┐
│                      Browser / Tablet                    │
│                                                         │
│   ┌─────────────────────────────────────────────────┐   │
│   │           React Frontend (TypeScript)           │   │
│   │   Game UI · Quiz Engine · Audio · Animation     │   │
│   └──────────────────────┬──────────────────────────┘   │
│                          │ HTTP/REST                     │
└──────────────────────────┼──────────────────────────────┘
                           │
              ┌────────────▼────────────┐
              │   Python FastAPI Backend │
              │   /api/v1/...           │
              └────────────┬────────────┘
                           │
              ┌────────────▼────────────┐
              │      PostgreSQL DB       │
              │  profiles · progress    │
              │  words · quiz-results   │
              └─────────────────────────┘
```

---

## 2. Project Folder Structure

```
english-tutor-game/
├── docs/                          # PRD, Architecture, UI/UX docs
├── frontend/                      # React application
│   ├── public/
│   │   ├── assets/
│   │   │   ├── images/            # World backgrounds, character art
│   │   │   ├── audio/             # Word pronunciations, SFX, music
│   │   │   └── icons/
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.tsx
│   │   │   ├── router.tsx         # React Router config
│   │   │   └── store.ts           # Zustand global state
│   │   ├── pages/
│   │   │   ├── Home/              # Main treasure map screen
│   │   │   ├── World/             # World selection + quiz list
│   │   │   ├── Quiz/              # Active quiz screen
│   │   │   ├── Results/           # End-of-round results + stars
│   │   │   ├── Profile/           # Child profile setup
│   │   │   └── Settings/          # Theme selector, parental controls
│   │   ├── components/
│   │   │   ├── TreasureMap/       # Interactive map component
│   │   │   ├── QuizCard/          # Base quiz card wrapper
│   │   │   ├── quizzes/
│   │   │   │   ├── PictureToWord/ # Quiz type 1
│   │   │   │   ├── PictureToSpeech/ # Quiz type 2
│   │   │   │   ├── AudioToWord/   # Quiz type 3
│   │   │   │   ├── AudioToPicture/ # Quiz type 4
│   │   │   │   └── SentenceBuilder/ # Quiz type 5
│   │   │   ├── RewardAnimation/   # Stars, coins, celebrations
│   │   │   ├── AudioPlayer/       # Plays word audio
│   │   │   ├── SpeechInput/       # Microphone + speech recognition
│   │   │   └── ThemeProvider/     # CSS theme context
│   │   ├── hooks/
│   │   │   ├── useQuiz.ts         # Quiz state machine
│   │   │   ├── useAudio.ts        # Audio playback
│   │   │   ├── useSpeech.ts       # Web Speech API wrapper
│   │   │   ├── useProgress.ts     # Progress read/write
│   │   │   └── useTheme.ts        # Theme switching
│   │   ├── services/
│   │   │   ├── api.ts             # Axios/fetch API client
│   │   │   ├── progressService.ts # Save/load progress
│   │   │   └── audioService.ts    # Audio file management
│   │   ├── data/
│   │   │   └── worlds.ts          # Static world/word data (fallback)
│   │   ├── types/
│   │   │   └── index.ts           # Shared TypeScript types
│   │   └── styles/
│   │       ├── themes/
│   │       │   ├── treasure.css
│   │       │   ├── space.css
│   │       │   └── jungle.css
│   │       └── global.css
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── backend/                       # Python FastAPI application
│   ├── app/
│   │   ├── main.py                # FastAPI app entry point
│   │   ├── config.py              # Settings (env vars)
│   │   ├── database.py            # SQLAlchemy engine + session
│   │   ├── models/
│   │   │   ├── profile.py         # ChildProfile model
│   │   │   ├── progress.py        # Progress model
│   │   │   ├── word.py            # Word/Vocabulary model
│   │   │   └── quiz_result.py     # QuizResult model
│   │   ├── schemas/
│   │   │   ├── profile.py         # Pydantic schemas
│   │   │   ├── progress.py
│   │   │   ├── word.py
│   │   │   └── quiz_result.py
│   │   ├── routers/
│   │   │   ├── profiles.py        # /api/v1/profiles
│   │   │   ├── progress.py        # /api/v1/progress
│   │   │   ├── words.py           # /api/v1/words
│   │   │   └── quizzes.py         # /api/v1/quizzes
│   │   ├── services/
│   │   │   ├── quiz_service.py    # Quiz generation logic
│   │   │   └── progress_service.py # Progress calculation
│   │   └── seed/
│   │       └── seed_data.py       # Initial word/world data
│   ├── requirements.txt
│   ├── .env.example
│   └── alembic/                   # DB migrations
│       ├── alembic.ini
│       └── versions/
│
└── docker-compose.yml             # Local dev environment
```

---

## 3. Frontend Architecture

### 3.1 State Management

Using **Zustand** (lightweight, no boilerplate):

```typescript
// Global store slices:
- sessionStore    → current child profile, theme
- quizStore       → active quiz state, current question, score
- progressStore   → unlocked worlds, stars per world
- audioStore      → current audio state, queue
```

### 3.2 Routing

```
/                   → TreasureMap (Home)
/world/:worldId     → World screen (quiz list)
/quiz/:worldId/:quizType → Active quiz
/results            → End-of-round results
/profile            → Profile setup
/settings           → Theme + parental controls
```

### 3.3 Quiz State Machine

Each quiz session follows this flow:

```
IDLE → LOADING → QUESTION_DISPLAY → AWAITING_ANSWER
     → EVALUATING → FEEDBACK → NEXT_QUESTION | SESSION_END
```

### 3.4 Theme System

CSS custom properties per theme:

```css
/* Example: treasure theme */
--bg-primary: #f4d03f;
--bg-world: url('/assets/images/treasure-map.png');
--color-accent: #c0392b;
--font-display: 'Bubblegum Sans', cursive;
--border-radius-card: 20px;
```

---

## 4. Backend Architecture

### 4.1 API Routes

#### Profiles
```
GET    /api/v1/profiles              → list profiles
POST   /api/v1/profiles              → create profile
GET    /api/v1/profiles/{id}         → get profile
DELETE /api/v1/profiles/{id}         → delete profile
```

#### Words & Worlds
```
GET    /api/v1/worlds                → list all worlds with metadata
GET    /api/v1/worlds/{id}/words     → get all words for a world
GET    /api/v1/words/{id}            → get single word with audio URL
```

#### Quizzes
```
POST   /api/v1/quizzes/generate      → generate a quiz set (returns questions)
POST   /api/v1/quizzes/result        → submit quiz result
```

#### Progress
```
GET    /api/v1/progress/{profile_id}           → full progress
GET    /api/v1/progress/{profile_id}/{world_id} → world-specific progress
PUT    /api/v1/progress/{profile_id}/{world_id} → update world progress
```

### 4.2 Data Models

```python
# ChildProfile
id: UUID
name: str
avatar: str          # emoji or avatar identifier
created_at: datetime

# Word
id: UUID
world_id: int
english_word: str
hebrew_translation: str
image_url: str
audio_url: str
difficulty_level: int  # 1=word, 2=phrase, 3=sentence
category: str

# WorldProgress
profile_id: UUID
world_id: int
stars: int           # 0-3
completed_quizzes: int
unlocked: bool
last_played: datetime

# QuizResult
id: UUID
profile_id: UUID
world_id: int
quiz_type: str       # picture_to_word, audio_to_picture, etc.
score: int
total: int
stars_earned: int
played_at: datetime
```

### 4.3 Quiz Generation Logic

```python
# Quiz generator takes:
- world_id: which vocabulary set
- quiz_type: which quiz format
- difficulty: word / phrase / sentence
- count: number of questions (default 10)

# Returns:
- list of QuizQuestion objects
- each with: correct item + 3 distractors (for multiple choice)
- distractors selected from same world or nearby difficulty
```

---

## 5. Database Schema

```sql
-- profiles
CREATE TABLE profiles (
    id UUID PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    avatar VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);

-- worlds
CREATE TABLE worlds (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    theme VARCHAR(50),
    order_index INT NOT NULL,
    unlock_stars_required INT DEFAULT 0
);

-- words
CREATE TABLE words (
    id UUID PRIMARY KEY,
    world_id INT REFERENCES worlds(id),
    english_word VARCHAR(200) NOT NULL,
    hebrew_translation VARCHAR(200),
    image_url VARCHAR(500),
    audio_url VARCHAR(500),
    difficulty_level INT DEFAULT 1,
    category VARCHAR(50)
);

-- world_progress
CREATE TABLE world_progress (
    profile_id UUID REFERENCES profiles(id),
    world_id INT REFERENCES worlds(id),
    stars INT DEFAULT 0,
    completed_quizzes INT DEFAULT 0,
    unlocked BOOLEAN DEFAULT FALSE,
    last_played TIMESTAMP,
    PRIMARY KEY (profile_id, world_id)
);

-- quiz_results
CREATE TABLE quiz_results (
    id UUID PRIMARY KEY,
    profile_id UUID REFERENCES profiles(id),
    world_id INT REFERENCES worlds(id),
    quiz_type VARCHAR(50),
    score INT,
    total INT,
    stars_earned INT,
    played_at TIMESTAMP DEFAULT NOW()
);
```

---

## 6. Development Environment

### docker-compose.yml services:
- `frontend` — Vite dev server (port 5173)
- `backend` — FastAPI with uvicorn (port 8000)
- `db` — PostgreSQL 15 (port 5432)

### Environment Variables (backend):
```
DATABASE_URL=postgresql://user:pass@db:5432/english_tutor
CORS_ORIGINS=http://localhost:5173
SECRET_KEY=...
```

---

## 7. Key Technical Decisions

| Decision | Choice | Reason |
|----------|--------|--------|
| Frontend framework | React + TypeScript | Strong ecosystem, component reuse, type safety |
| Build tool | Vite | Fast HMR, modern, lightweight |
| State management | Zustand | Simple, no boilerplate, works well for game state |
| Backend framework | FastAPI | Fast, async, auto-docs, Pythonic |
| Database | PostgreSQL | Reliable, good for relational progress data |
| ORM | SQLAlchemy 2.0 | Industry standard, async support |
| Migrations | Alembic | Works seamlessly with SQLAlchemy |
| Styling | CSS Modules + custom properties | Theme switching without runtime overhead |
| Animation | CSS + Framer Motion | CSS for simple, Framer for complex sequences |
| Speech | Web Speech API | Free, browser-native, no API key needed |
| Containerization | Docker Compose | Easy local dev for frontend + backend + DB |
