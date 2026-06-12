import { Category } from '@/types';
import { Colors } from '@/constants/colors';

export const CATEGORIES: Category[] = [
  {
    id: 'wmlt',
    label: "who's most likely to",
    description: 'point at someone and own it',
    color: Colors.wmlt,
    questionCount: 50,
  },
  {
    id: 'wyr',
    label: 'would you rather',
    description: "there's no safe answer",
    color: Colors.wyr,
    questionCount: 50,
  },
  {
    id: 'hotSeat',
    label: 'hot seat',
    description: 'one person. all the questions.',
    color: Colors.hotSeat,
    questionCount: 50,
  },
  {
    id: 'quick',
    label: 'quick questions',
    description: 'no time to overthink it',
    color: Colors.quick,
    questionCount: 50,
  },
  {
    id: 'flirty',
    label: 'flirty',
    description: 'say less, imply more',
    color: Colors.flirty,
    questionCount: 130,
  },
  {
    id: 'icebreakers',
    label: 'icebreakers',
    description: 'good for any room',
    color: Colors.icebreakers,
    questionCount: 30,
  },
];
