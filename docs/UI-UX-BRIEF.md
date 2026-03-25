# UI/UX Design Brief
# English Treasure Quest

**Version:** 1.0
**Date:** 2026-03-07

---

## 1. Design Philosophy

**Core Principle:** This is a game, not a lesson.

Every visual, sound, and interaction must reinforce the feeling of adventure and play. Children aged 3–8 should feel like they are exploring a treasure island, not sitting at a desk. Learning happens invisibly inside the game loop.

**Three Design Rules:**
1. If it can be colorful, it must be colorful
2. If it can animate, it should animate
3. If it can make a sound, give it one

---

## 2. Visual Identity

### 2.1 Color Palette (Treasure Map Theme)

| Role | Color | Hex |
|------|-------|-----|
| Background warm | Parchment yellow | `#F5DEB3` |
| Background dark | Deep ocean | `#1A3A5C` |
| Accent primary | Treasure gold | `#F4C430` |
| Accent secondary | Pirate red | `#C0392B` |
| Success | Bright green | `#27AE60` |
| Wrong answer | Soft red | `#E74C3C` |
| Neutral | Warm white | `#FDFAF3` |
| Text primary | Dark brown | `#3E2000` |
| Text light | Cream | `#FFF8E7` |

### 2.2 Typography

- **Display / Titles:** Bubblegum Sans (Google Fonts) — rounded, playful, child-friendly
- **Body / Quiz text:** Nunito — rounded, highly legible at small sizes
- **Numbers / Scores:** Fredoka One — bold, chunky, fun

Font sizes must be large. Minimum 18px for any on-screen text. Quiz answer options: 22–28px.

### 2.3 Iconography & Art Style

- Flat illustration style with thick outlines (2–3px)
- Characters: Friendly pirate animal mascot (e.g., a parrot or a fox)
- World illustrations: Hand-drawn map aesthetic, warm colors, slight texture
- Icons: Large, rounded, filled (not line icons — too thin for young children)
- Emoji-scale visual vocabulary items (large, clear images of objects)

---

## 3. Key Screens

### 3.1 Home — Treasure Map

**Purpose:** World navigation, progress display, theme immersion

**Visual:**
- Full-screen illustrated treasure map as background
- Each "world" is a location on the map (island, cave, ship, lighthouse, etc.)
- Locked worlds appear faded/greyed with a padlock icon
- Unlocked worlds glow and slightly pulse to attract attention
- A trail/path connects worlds — lights up as progress is made
- Animated elements: waves lapping, birds flying, clouds drifting slowly
- Player's mascot character stands on current world location

**UI Elements:**
- Top bar: child's name + avatar | current stars/coins collected
- Settings button (top right): gear icon, large
- No back button on home — this is the root screen

**Interaction:**
- Tap a world → world bounces + plays sound → navigate to World screen
- Locked world → gentle shake + lock sound + tooltip "Earn more stars!"

---

### 3.2 World Screen

**Purpose:** Select quiz type within a world

**Visual:**
- World-themed background (e.g., Animal world = jungle/safari colors)
- World title large at top (e.g., "ANIMALS")
- Grid of quiz type cards (2 per row on mobile, up to 3 on tablet)
- Each card shows: quiz type icon + name + star rating earned

**Quiz Type Cards:**
```
[ Picture → Word ]   [ Hear → Picture ]
[ Say the Word  ]    [ Hear → Word    ]
     [ coming soon... ]
```

**Interaction:**
- Tap a quiz card → card flips/bounces → start quiz
- Stars shown on each card from previous attempts

---

### 3.3 Quiz Screen

**Purpose:** Active quiz gameplay — the core experience

**Layout:**
- Top: progress bar (question X of Y) + score (stars earned so far)
- Center: main quiz content (image / audio trigger)
- Bottom: answer options (2–4 large tap targets)

**Design Rules:**
- Answer buttons: min height 80px, rounded corners (16px radius), bold text
- Correct answer: flash green + checkmark animation + coin collect sound
- Wrong answer: gentle red flash + wobble + audio cue (not harsh — encouraging)
- No time pressure by default (optional timer for older/advanced players)

**Picture-to-Word Quiz:**
- Large image (60% of screen height) centered
- 4 word cards below in a 2x2 grid
- Words in large, clear font

**Audio-to-Picture Quiz:**
- Big speaker button in center — tap to hear word
- 4 picture cards in a 2x2 grid below
- Auto-plays audio once on load

**Speech Quiz:**
- Large image centered
- Big microphone button at bottom
- Animated waveform while listening
- Friendly feedback: "Great job!" / "Try again!" with the correct word spoken

---

### 3.4 Results Screen

**Purpose:** End-of-quiz celebration + star award

**Visual:**
- Animated star reveal (1, 2, or 3 stars drop in with sound)
- Score shown: "8 out of 10 correct!"
- Celebration animation: confetti, mascot dancing
- Treasure chest opening (if new high score)

**Actions:**
- "Play Again" button
- "Next Quiz" button
- "Go Back to Map" button

---

### 3.5 Settings / Theme Selector

**Purpose:** Let child (or parent) choose visual theme

**Visual:**
- Grid of theme cards, each showing a preview of the map style
- Currently selected theme has a golden border + checkmark
- Theme names: Treasure Island, Space Explorer, Jungle Safari, Ocean Deep

**Interaction:**
- Tap theme → instant preview (whole app re-themes)
- Confirm button to save

---

## 4. Animation Guidelines

| Event | Animation |
|-------|-----------|
| Correct answer | Green glow + bounce + coin fly to score |
| Wrong answer | Red flash + horizontal wobble (gentle) |
| Level up / star earned | Star spins in from top + sparkle burst |
| World unlock | Path lights up with glow + chest opens |
| Button tap | Scale down 0.95 on press, spring back |
| Screen transition | Slide left/right (game-style, not fade) |
| Map load | Pan + zoom in from bird's eye to player position |
| Mascot | Idle bobbing animation on home screen |

All animations should complete in **under 600ms** to not frustrate young children.

---

## 5. Accessibility for Young Children

- **Tap targets:** Minimum 60x60px, ideally 80x80px+
- **No small text anywhere:** Minimum 18px, quiz text 22px+
- **Audio feedback on every interaction** — children may not read yet
- **No reliance on text alone** — always pair text with image or audio
- **High contrast** — avoid pastel-on-pastel combinations
- **Error states are kind** — never a harsh "WRONG!" — instead "Oops! Try again!" with mascot shrug

---

## 6. Responsive Breakpoints

| Device | Screen | Layout Notes |
|--------|--------|-------------|
| Small phone | < 375px | 2-column quiz grid, smaller images |
| Standard phone | 375–768px | Primary target — optimized layout |
| Tablet | 768–1024px | 3-column quiz grid, larger map |
| Desktop | 1024px+ | Centered max-width container (900px), map fills |

**Primary design target:** iPad Mini / Android tablet (768px wide)

---

## 7. Sound Design

| Sound | Trigger |
|-------|---------|
| Cheerful jingle | App open / home screen |
| Coin collect | Correct answer |
| Soft boing | Button tap |
| Wrong note (gentle) | Incorrect answer |
| Fanfare | Quiz complete / star earned |
| Chest open | World unlock |
| Ocean waves | Treasure map idle |
| Theme music | Per-theme ambient loop |

All sounds should be short (under 2 seconds for effects), cheerful, and non-jarring.

---

## 8. Mascot Character

**Role:** Guide, cheerleader, reaction character

**Suggested:** A friendly pirate parrot (colorful, recognizable, gender-neutral)

**Expressions needed:**
- Idle / neutral (slight bob)
- Happy / celebrating (wings up, spin)
- Encouraging (thumbs up gesture, wink)
- Surprised / wrong answer (shrug, confused look)
- Sleeping (for long idle timeout)

The mascot appears:
- Bottom-left of home screen (idle bobbing)
- Results screen (celebrating or encouraging)
- Quiz screen (small icon in corner that reacts to answers)
