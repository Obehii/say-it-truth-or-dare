import { QUESTIONS } from '@/data/questions';
import { PREMIUM_QUESTIONS } from '@/data/premiumQuestions';
import { ES_QUESTIONS } from '@/data/questions/es';
import { ES_PREMIUM_QUESTIONS } from '@/data/premiumQuestions/es';

// UTC day index — increments once per day, same for all users
function todayIndex(): number {
  return Math.floor(Date.now() / (1000 * 60 * 60 * 24));
}

export function getDailyFreeQuestion(language?: string) {
  const pool = language === 'es' ? ES_QUESTIONS : QUESTIONS;
  const idx = todayIndex() % pool.length;
  return pool[idx];
}

export function getDailyPremiumQuestion(language?: string) {
  const pool = language === 'es' ? ES_PREMIUM_QUESTIONS : PREMIUM_QUESTIONS;
  const idx = todayIndex() % pool.length;
  return pool[idx];
}
