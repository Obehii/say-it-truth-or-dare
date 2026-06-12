import { PremiumQuestion } from '@/types';
import { ES_RISKY_QUESTIONS } from './risky';
import { ES_WHAT_ARE_WE_QUESTIONS } from './whatAreWe';
import { ES_EXPOSE_ME_QUESTIONS } from './exposeMe';
import { ES_LATE_NIGHT_QUESTIONS } from './lateNight';
import { ES_REAL_TALK_QUESTIONS } from './realTalk';
import { ES_OVERTHINKING_QUESTIONS } from './overthinking';
import { ES_FALL_IN_LOVE_QUESTIONS } from './fallInLove';

export const ES_PREMIUM_QUESTIONS: PremiumQuestion[] = [
  ...ES_RISKY_QUESTIONS,
  ...ES_WHAT_ARE_WE_QUESTIONS,
  ...ES_EXPOSE_ME_QUESTIONS,
  ...ES_LATE_NIGHT_QUESTIONS,
  ...ES_REAL_TALK_QUESTIONS,
  ...ES_OVERTHINKING_QUESTIONS,
  ...ES_FALL_IN_LOVE_QUESTIONS,
];

export function getEsPremiumQuestionsByPack(packId: string): PremiumQuestion[] {
  return ES_PREMIUM_QUESTIONS.filter((q) => q.packId === packId);
}
