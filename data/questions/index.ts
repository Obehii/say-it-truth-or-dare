import { Question } from '@/types';
import { WMLT_QUESTIONS } from './wmlt';
import { WYR_QUESTIONS } from './wyr';
import { HOT_SEAT_QUESTIONS } from './hotSeat';
import { QUICK_QUESTIONS } from './quick';
import { FLIRTY_QUESTIONS } from './flirty';
import { ICEBREAKER_QUESTIONS } from './icebreakers';

export const QUESTIONS: Question[] = [
  ...WMLT_QUESTIONS,
  ...WYR_QUESTIONS,
  ...HOT_SEAT_QUESTIONS,
  ...QUICK_QUESTIONS,
  ...FLIRTY_QUESTIONS,
  ...ICEBREAKER_QUESTIONS,
];

export function getQuestionsByCategory(categoryId: string): Question[] {
  return QUESTIONS.filter((q) => q.categoryId === categoryId);
}
