import { Question } from '@/types';
import { ES_WMLT_QUESTIONS } from './wmlt';
import { ES_WYR_QUESTIONS } from './wyr';
import { ES_HOT_SEAT_QUESTIONS } from './hotSeat';
import { ES_QUICK_QUESTIONS } from './quick';
import { ES_FLIRTY_QUESTIONS } from './flirty';
import { ES_ICEBREAKER_QUESTIONS } from './icebreakers';

export const ES_QUESTIONS: Question[] = [
  ...ES_WMLT_QUESTIONS,
  ...ES_WYR_QUESTIONS,
  ...ES_HOT_SEAT_QUESTIONS,
  ...ES_QUICK_QUESTIONS,
  ...ES_FLIRTY_QUESTIONS,
  ...ES_ICEBREAKER_QUESTIONS,
];

export function getEsQuestionsByCategory(categoryId: string): Question[] {
  return ES_QUESTIONS.filter((q) => q.categoryId === categoryId);
}
