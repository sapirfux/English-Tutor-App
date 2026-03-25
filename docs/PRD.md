# Product Requirements Document
# English Treasure Quest — Kids English Learning App

**Version:** 1.0
**Date:** 2026-03-07
**Author:** BMad Master (via Party Mode)
**Project:** english-tutor-game

---

## 1. Overview

### 1.1 Product Summary

English Treasure Quest is a gamified English language learning application targeting Hebrew-speaking children aged 3 and above. The app teaches spoken and written English through picture-based quizzes, audio exercises, and interactive games — presented inside a colorful, adventure-themed world that feels like a game, not a lesson.

### 1.2 Problem Statement

Hebrew-speaking young children (ages 3–8) have limited exposure to English in a fun, engaging format. Traditional learning tools are too lesson-like and fail to retain the attention of young learners. There is a need for an app that blends natural language acquisition with game mechanics so children learn without realizing they are studying.

### 1.3 Goals

- Teach English vocabulary, pronunciation, and reading to Hebrew-speaking children aged 3+
- Make learning feel like an adventure game, not a classroom
- Progress naturally from single words to full sentences as skill grows
- Support both listening comprehension and word recognition
- Provide a visually rich, theme-based experience that children want to return to

---

## 2. Target Users

| User Type | Description |
|-----------|-------------|
| Primary | Hebrew-speaking children aged 3–8 |
| Secondary | Parents who set up and monitor the app |
| Tertiary | Teachers / kindergarten educators |

### 2.1 User Skill Levels

| Level | Age Range | Expected Content |
|-------|-----------|-----------------|
| Beginner | 3–4 | Single words, basic nouns (animals, colors, shapes) |
| Elementary | 4–5 | Common words, simple verbs, body parts, food |
| Intermediate | 5–6 | Short phrases, adjective+noun combinations |
| Advanced | 6–8 | Simple sentences, subject+verb+object patterns |

---

## 3. Core Features

### 3.1 Quiz Types

#### Quiz Type 1: Picture → Word Selection
- User sees a picture
- User must choose the correct English word from 2–4 options
- Difficulty: Beginner–Elementary

#### Quiz Type 2: Picture → Speech (Pronunciation)
- User sees a picture
- User must say the English word aloud
- Speech is evaluated using speech recognition
- Positive reinforcement regardless, with gentle correction
- Difficulty: Beginner–Advanced

#### Quiz Type 3: Audio → Word Selection
- User hears an English word (native speaker audio)
- User must choose the matching written word from options
- Difficulty: Elementary–Intermediate

#### Quiz Type 4: Audio → Picture Selection
- User hears an English word or sentence
- User must tap the matching picture from a set of options
- Difficulty: Beginner–Intermediate

#### Quiz Type 5: Picture Scene → Sentence Builder (Advanced)
- User sees a picture of a scene (e.g., a boy eating an apple)
- User must construct a sentence by selecting words in order
- Difficulty: Intermediate–Advanced

#### Quiz Type 6: Sentence Audio → Full Match
- User hears a full sentence
- User must select the picture that matches the sentence
- Difficulty: Advanced

### 3.2 Progression System

- Content unlocks progressively based on quiz performance
- Each "world" on the treasure map = a themed vocabulary set (Animals, Food, Colors, Home, School, etc.)
- Stars earned per quiz (1–3 stars) based on accuracy and speed
- Unlock next world when current world reaches a minimum star threshold
- No failure states — children always progress, just slower if struggling

### 3.3 Treasure Map World Map

- Main navigation is a visual treasure map
- Each location on the map = a themed learning world
- Worlds are unlocked sequentially with visual animation (path lighting up)
- Map evolves visually as user progresses (e.g., treasure chest fills up)

### 3.4 Theme System

- Default theme: Treasure Map / Pirate Adventure
- Additional themes (unlockable or selectable):
  - Space Explorer
  - Jungle Safari
  - Underwater Ocean
  - Enchanted Forest
- Theme affects: background art, character, sound effects, UI decorations
- Theme selection available from the main menu

### 3.5 Reward & Motivation System

- Stars earned per quiz round
- Coins / gems collected for correct answers
- Virtual treasures unlocked at milestone completions
- Animated celebration sequences on achievements
- Daily streak system (optional, parent-configured)
- No punishing failure states — always encouraging

### 3.6 Audio System

- All English words and sentences voiced by native English speaker (pre-recorded)
- Sound effects for interactions (correct answer, wrong answer, level up)
- Background music per theme (playful, looping, non-intrusive)
- Mute/volume controls accessible at all times

### 3.7 Parental Controls (Basic)

- Parent setup screen (PIN protected)
- Set daily time limit
- View progress per child
- Multiple child profiles support
- Toggle speech recognition on/off

---

## 4. Content Scope

### 4.1 Vocabulary Worlds (MVP)

| World | Theme | Word Count |
|-------|-------|-----------|
| 1 | Animals | 20 words |
| 2 | Colors & Shapes | 20 words |
| 3 | Food & Drinks | 25 words |
| 4 | Body Parts | 20 words |
| 5 | Home & Furniture | 20 words |
| 6 | Clothes | 15 words |
| 7 | Nature & Weather | 20 words |
| 8 | Numbers 1–20 | 20 words |

### 4.2 Sentence Patterns (Advanced Worlds)

| Pattern | Example |
|---------|---------|
| This is a [noun] | "This is a cat." |
| The [noun] is [color/adjective] | "The apple is red." |
| I see a [noun] | "I see a dog." |
| I like [noun] | "I like bananas." |
| The [noun] is [verb]-ing | "The dog is running." |

---

## 5. Technical Requirements

### 5.1 Frontend

- Framework: React (with TypeScript recommended)
- UI: Fully custom, game-feel design (not a standard component library look)
- Animation: Framer Motion or CSS animations
- Speech Recognition: Web Speech API (browser-native, no extra cost)
- Text-to-Speech: Web Speech API (SpeechSynthesis) or pre-recorded audio files
- Responsive: Tablet-first, works on desktop and mobile browsers
- Offline Support: Basic caching of assets for low-connectivity use

### 5.2 Backend

- Framework: Python with FastAPI
- Database: PostgreSQL (user profiles, progress tracking)
- Auth: Simple PIN-based parental auth + anonymous child session
- API: RESTful JSON API
- Audio Storage: Static files served via CDN or directly from backend
- Image Storage: Static assets bundled with frontend or served from backend

### 5.3 Non-Functional Requirements

- Load time: Initial load under 3 seconds on average connection
- Accessibility: Large tap targets (min 48px), high contrast colors
- Security: No personal data collected from children (COPPA-aligned approach)
- Browser Support: Latest Chrome, Firefox, Safari, Edge

---

## 6. Out of Scope (MVP)

- Multiplayer or social features
- Teacher dashboard / classroom management
- In-app purchases or subscription billing
- Full offline mode
- Custom content upload by parents
- Video content

---

## 7. Success Metrics

| Metric | Target |
|--------|--------|
| Session length (avg) | > 10 minutes |
| Daily return rate | > 40% (ages 4–6) |
| Quiz completion rate | > 80% per session |
| Star rating (app store) | > 4.5 stars |
| Words learned per week | > 15 new words |

---

## 8. MVP Scope

The MVP will include:
- Worlds 1–3 (Animals, Colors & Shapes, Food)
- Quiz types 1, 2, 4 (Picture→Word, Picture→Speech, Audio→Picture)
- Default Treasure Map theme only
- Single child profile (no parental dashboard)
- React frontend + FastAPI backend fully functional
- Basic progress persistence (localStorage or simple DB)
