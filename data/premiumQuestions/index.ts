import { PremiumQuestion } from '@/types';
import { WHAT_ARE_WE_QUESTIONS } from './whatAreWe';
import { EXPOSE_ME_QUESTIONS } from './exposeMe';
import { LATE_NIGHT_QUESTIONS } from './lateNight';
import { REAL_TALK_QUESTIONS } from './realTalk';
import { OVERTHINKING_QUESTIONS } from './overthinking';
import { FALL_IN_LOVE_QUESTIONS } from './fallInLove';
import { RISKY_QUESTIONS } from './risky';

export const PREMIUM_QUESTIONS: PremiumQuestion[] = [
  ...WHAT_ARE_WE_QUESTIONS,
  ...EXPOSE_ME_QUESTIONS,
  ...LATE_NIGHT_QUESTIONS,
  ...REAL_TALK_QUESTIONS,
  ...OVERTHINKING_QUESTIONS,
  ...FALL_IN_LOVE_QUESTIONS,
  ...RISKY_QUESTIONS,
];

export function getPremiumQuestionsByPack(packId: string): PremiumQuestion[] {
  return PREMIUM_QUESTIONS.filter((q) => q.packId === packId);
}
