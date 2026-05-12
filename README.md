# Dietnity

Diet Coke personality quiz. 15 questions. 16 archetypes. Designed to be screenshot-worthy.

Phase 1 of 3 — Quiz only. Phases 2 (Find My Coke map) and 3 (Crack Tracker) are stubbed and ready to extend.

---

## Local dev

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Note:** Add `/public/textures/paper-grain.png` manually — a ~30KB tileable paper texture PNG. The paper grain overlay degrades gracefully if missing.

---

## Architecture

**Stack:** Next.js 14+ App Router · TypeScript · Tailwind CSS v4 · Framer Motion v12 (`motion/react`) · Vercel

```
/app
  page.tsx                     # landing (/)
  /quiz/page.tsx               # quiz flow
  /quiz/result/[type]/page.tsx # result page (16 static params)
  /api/og/route.tsx            # OG share card (edge runtime, 1080×1920)
  /map/page.tsx                # Phase 2 stub
  /log/page.tsx                # Phase 3 stub

/components
  /motion                      # 7 reusable motion primitives
  /quiz                        # quiz-specific components
  /shared                      # Nav, Footer (used by all phases)

/lib
  /quiz
    questions.ts               # 15 typed questions with trait weights
    archetypes.ts              # 16 typed archetype profiles
    scoring.ts                 # scoreAnswers() + matchArchetype()
  /brand
    tokens.ts                  # design tokens (colors, shadows, borders, spacing)
    motion.ts                  # easing curves, durations, spring configs
  auth.ts                      # Phase 1 stub: getCurrentUser() → null
  analytics.ts                 # track() wrapper (console → PostHog in Phase 2)
```

---

## Where Phase 2 (Find My Coke map) plugs in

- **Route:** `/app/map/page.tsx` — replace stub content with the map UI
- **Components:** add `/components/map/` alongside `/components/quiz/`
- **Data model sketch:**
  ```ts
  interface CokeSpot {
    id: string
    name: string
    address: string
    lat: number
    lng: number
    vessel: 'fountain' | 'can' | 'bottle'
    rating: number
    archetypeAffinities: ArchetypeId[]
    submittedBy: UserId
    createdAt: string
  }
  ```
- **Auth:** swap `getCurrentUser()` stub in `lib/auth.ts` for Clerk/Auth.js/Supabase Auth
- **Archetype reuse:** `CokeSpot.archetypeAffinities` references the taxonomy in `lib/quiz/archetypes.ts` — no new taxonomy needed

---

## Where Phase 3 (Crack Tracker) plugs in

- **Route:** `/app/log/page.tsx` — replace stub with check-in UI
- **Auth:** same as Phase 2 — wire `getCurrentUser()` in `lib/auth.ts`
- **Archetype reuse:** user's quiz result becomes their identity in the Tracker. Store `archetypeId` on the User record.
- **"Wrapped" data requirements:**
  ```ts
  interface CheckIn {
    userId: string
    date: string
    vessel: string
    timeOfDay: string
    location?: string
    mood?: string
    count: number
  }
  // Yearly Wrapped: totalCans, peakDay, favoriteVessel,
  // archetypeEvolution, longestStreak
  ```

---

## Analytics event taxonomy

All events fire through `lib/analytics.ts → track()`. Swap `console.log` for PostHog/Mixpanel in Phase 2.

| Event | When | Key props |
|-------|------|-----------|
| `quiz_started` | Quiz page mount | `totalQuestions` |
| `question_answered` | Each answer | `questionId`, `optionId`, `questionIndex` |
| `quiz_completed` | Last answer scored | `archetypeId` |
| `result_viewed` | Result page mount | `archetypeId` |
| `result_shared` | Share button tapped | `archetypeId`, `method` |
| `result_downloaded` | Download button tapped | `archetypeId` |

---

## Brand token usage

Tokens live in `/lib/brand/tokens.ts`, consumed by Tailwind v4 via `@theme` in `globals.css`.

| Token | Hex | Use |
|-------|-----|-----|
| `cream` | `#F2E8D5` | Primary background |
| `oxblood` | `#8B2231` | Primary accent |
| `silver` | `#C8C9CB` | Secondary surface |
| `ink` | `#1A1A1A` | Text, borders |
| `mustard` | `#D4A02A` | Stamps, emphasis |
| `bubblegum` | `#E89BAE` | Chaos accent |

In components: `bg-oxblood`, `text-cream`, `shadow-chunky`, `font-display`, `font-mono`.

---

## Motion primitives

| Primitive | Use for |
|-----------|---------|
| `<FadeIn>` | Body copy, supporting elements |
| `<WordsPullUp>` | Headlines, section titles |
| `<LetterStamp>` | Archetype names, result reveals |
| `<Magnet>` | Buttons, interactive stickers |
| `<ChunkyTilt>` | Every button and card |
| `<StickerSpin>` | Decorative stamps |
| `<ScrollReveal>` | Below-fold content |

All primitives respect `prefers-reduced-motion`. All easing values live in `lib/brand/motion.ts` — never hardcode bezier arrays in component files.

```tsx
import { ease, duration, spring } from '@/lib/brand/motion'

ease.pop    // [0.22, 1, 0.36, 1]   most entrances
ease.snap   // [0.7, 0, 0.84, 0]    exits
spring.stamp // stiffness:380 damping:14  sticker landings
spring.press // stiffness:600 damping:32  button presses
```

---

## Legal

Not affiliated with The Coca-Cola Company. Diet Coke and Coca-Cola are trademarks of The Coca-Cola Company.
