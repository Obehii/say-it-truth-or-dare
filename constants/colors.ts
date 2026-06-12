// ─── BRAND COLOR OPTIONS ──────────────────────────────────────────────────────
// Swap the `brand` line to preview each option live
//
//   A — Coral Red   '#FF6B6B'  fun, social energy, game-first
//   B — Indigo      '#6366F1'  modern, Gen Z, bridges fun ↔ depth  ← current
//   C — Rose        '#F43F5E'  bold, intimate, swipe-era
// ─────────────────────────────────────────────────────────────────────────────

export const Colors = {
  // Brand accent — change this one value to switch the whole palette
  brand: '#6366F1',       // B — Indigo  (swap to '#FF6B6B' or '#F43F5E' to try others)
  brandCoralRed: '#FF6B6B',
  brandIndigo: '#6366F1',
  brandRose: '#F43F5E',

  // Backgrounds
  background: '#0E0E10',
  surface: '#1A1A1D',
  surfaceElevated: '#2A2A2E',
  surfacePressed: '#3A3A3F',
  border: '#2a2a2e',

  // Text
  text: '#F5F5F5',
  textMuted: '#A1A1AA',
  textDim: '#555560',

  // Accent (UI)
  accent: '#9F7AEA',
  accentLight: '#b794f4',
  white: '#ffffff',
  black: '#000000',

  // Legacy category accents (kept for backward compat)
  dating: '#F4A7B9',
  overthinking: '#9F7AEA',
  friends: '#7DA7F4',
  deep: '#B0B0B0',
  self: '#7DA7F4',
  confessions: '#F6C177',
  fun: '#F87171',
  family: '#F6C177',
  friendship: '#7DA7F4',

  // Free category colors
  whatIf: '#FBBF24',        // amber — fun, chaotic energy
  wmlt: '#F87171',          // red — energy, chaos
  wyr: '#7DA7F4',           // blue — calm choice
  hotSeat: '#F6C177',       // orange — heat, pressure
  quick: '#86EFAC',         // mint — fresh, fast
  flirty: '#F4A7B9',        // pink — playful tension
  rapidFire: '#FACC15',     // yellow — urgency, energy
  icebreakers: '#93C5FD',   // light blue — soft, open
  talkingStage: '#9F7AEA',  // purple — unspoken things
  tieTheKnot: '#D4AF7A',   // gold — commitment, weight of forever

  // Premium pack colors
  risky: '#F472B6',         // hot pink — charged, bold
  exposeMe: '#FBB760',      // amber
  beHonest: '#60A5FA',      // sky blue — clear, direct
  lateNight: '#818CF8',     // indigo
  whatAreWe: '#B0B0B0',     // grey — ambiguity
  whenItFeelsOff: '#94A3B8',// slate
  fallInLove: '#F9A8D4',    // soft rose
  realTalk: '#A78BFA',      // violet
  overthinkingPack: '#9F7AEA', // purple
  aboutYou: '#E879F9',      // fuchsia — personal, vibrant
} as const;

