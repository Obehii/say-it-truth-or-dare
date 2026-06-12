# CLAUDE.md

## Project Overview

App name: say it

say it is a mobile app built with Expo + React Native.

It is a social question game that starts fun and can get real.
NOT just a deep question app — it leads with entertainment and earns the emotional depth.

Built for:
- groups of friends
- couples and talking stages
- bored people who want something to do
- anyone who wants a real conversation without forcing it

---

## Core Product Direction

The app should feel:
- fun first, real underneath
- addictive and replayable
- casual enough to open when bored
- intimate when it needs to be
- modern, minimal, Gen Z native

Tone:
- casual and direct
- never robotic or therapy-speak
- slightly charged, occasionally uncomfortable
- lowercase throughout — no shouting

Avoid:
- sounding like a wellness app
- overly deep or dramatic framing
- generic party game energy (cheap, loud)
- cringe phrasing or clichés

---

## App Structure

### v1 (shipped)
- free categories only
- no authentication
- no subscriptions
- local/static data

### v2 (current)
- premium packs (locked content)
- paywall integration (RevenueCat — not yet live)
- brand color system
- improved UI polish

---

## Free Categories

These must ALWAYS remain accessible. Do NOT restrict or break them.

| ID | Label | Vibe |
|---|---|---|
| `wmlt` | who's most likely to | group game, pointing at people |
| `wyr` | would you rather | binary choice, no safe answer |
| `hotSeat` | hot seat | one person answers everything |
| `quick` | quick questions | fast, low-stakes, daily driver |
| `flirty` | flirty | charged, playful tension |
| `talkingStage` | talking stage | early unspoken feelings |
| `whatIf` | what if | imaginative, hypothetical scenarios |

Free categories open directly into the deck screen.

---

## Premium Packs (Locked)

Premium packs must:
- be visible in the UI
- be marked as locked
- NOT be accessible without payment
- trigger the paywall screen when tapped

| ID | Label | Vibe |
|---|---|---|
| `spicy` | spicy | things you think but don't say |
| `exposeMe` | expose me | patterns, blind spots, self-awareness |
| `lateNight` | late night | the conversations that change things |
| `whatAreWe` | what are we? | defining the situation |
| `whenItFeelsOff` | when it feels off | naming what's wrong |
| `fallInLove` | fall in love | for people already halfway there |
| `realTalk` | real talk | no softening it |
| `overthinking` | overthinking | the spiral, but make it a game |

Each pack has: `id`, `label`, `subtitle`, `color`, `locked state`.

---

## Question Style Guide

Free categories — write questions that are:
- short (under 15 words where possible)
- natural, conversational, never robotic
- specific enough to spark a real answer
- range from fun → chaotic → lightly charged

Premium packs — write questions that are:
- slightly longer and more layered
- emotionally honest without being dramatic
- the kind of thing you'd think but not say first
- uncomfortable in a way that feels earned

**WMLT format:** "who's most likely to [thing]?" — group prompt, one line
**WYR format:** "would you rather [A] or [B]?" — both options in one sentence
**All others:** direct questions, lowercase, no trailing "?"s that feel formal

Never:
- start with "Have you ever considered..."
- use therapy language ("process", "unpack", "journey")
- make it feel like a worksheet

---

## Branding

### Colors

Brand color system lives in `constants/colors.ts`.

The `Colors.brand` key controls the primary accent across the whole app (logo, CTA button). To preview options, swap the single `brand` value:

- `'#6366F1'` — Indigo (current default)
- `'#FF6B6B'` — Coral Red
- `'#F43F5E'` — Rose

Purple (`#9F7AEA`) is reserved for premium/depth content — Overthinking pack, Talking Stage category. Do not use it as the primary brand color.

Category colors are per-category and defined in `constants/colors.ts`. Do not reuse category colors for UI chrome.

### Name treatment

The app name renders as `say it.` — always lowercase, always with the period. This is intentional and should not be changed.

---

## UI Guidelines

Design style:
- dark theme (`#0E0E10` background)
- minimal — no clutter, no decorative elements
- soft, clean spacing
- brand color only on logo and primary CTA

Cards:
- simple dark surface (`Colors.surface`)
- readable, centered text
- slightly rounded corners (24px)
- category label in small caps above question text

Premium cards:
- visually distinct but still minimal
- lock indicator — subtle, not aggressive
- should feel desirable

---

## Navigation Behavior

Free categories → `router.push('/deck/[categoryId]')`

Premium packs:
- if `isPremium || DEV_PREMIUM_PREVIEW` → `router.push('/premium-deck/[packId]')`
- otherwise → `router.push('/paywall')`

Do NOT open premium content without the gate.

---

## Code Guidelines

- keep code clean and modular
- reuse components — no duplication
- separate data from UI at all times
- category/question content lives in `/data/` only, never hardcoded in components

Key files:
- `/data/categories.ts` — free category definitions
- `/data/premiumPacks.ts` — premium pack definitions
- `/data/questions.ts` — free questions (20 per category)
- `/data/premiumQuestions.ts` — premium questions (20 per pack)
- `/constants/colors.ts` — all color tokens including `Colors.brand`
- `/lib/premium.ts` — premium gate logic
- `/components/CategoryCard.tsx` — free card
- `/components/PremiumPackCard.tsx` — premium card

---

## Premium Architecture

RevenueCat will be added in a future version. Code must stay wired for it.

Do NOT hardcode payment logic into UI. Route all premium access through:
- `usePremium()` hook → `isPremium`
- `DEV_PREMIUM_PREVIEW` flag for testing
- `handlePremiumPackPress()` in `categories.tsx`

When RevenueCat is added, only `lib/premium.ts` and `lib/PremiumContext.tsx` should need updating.

---

## Paywall

Currently a placeholder screen. No real payment logic yet.

Navigation flow is ready. Keep it easy to plug in RevenueCat entitlement checks later.

---

## Data Handling

All content stored locally in TypeScript files.
Target scale: thousands of questions across all categories and packs.

Never hardcode content inside components.
Use `getQuestionsByCategory(id)` and `getPremiumQuestionsByPack(id)` to fetch.

---

## What NOT to Do

- Do NOT restrict free category access
- Do NOT allow premium content without the gate
- Do NOT add unnecessary libraries
- Do NOT make the app feel like a therapy tool
- Do NOT rewrite working structure without reason
- Do NOT use the old category IDs (dating, overthinking, friends, deep, self, confessions) — these have been replaced

---

## When Making Changes

1. Read the relevant files first
2. Explain what will change and why
3. Make minimal, clean updates
4. List all modified files after

---

## Goal

A clean, scalable social question game where:
- free tier is fun enough to open daily
- premium tier earns its price with real depth
- monetization can be plugged in without refactoring
- the whole thing feels like a product, not a side project
