import { PremiumPack } from '@/types';
import { Colors } from '@/constants/colors';

export const PREMIUM_PACKS: PremiumPack[] = [
  {
    id: 'risky',
    label: 'risky',
    subtitle: "say the thing you've been not saying",
    color: Colors.risky,
  },
  {
    id: 'whatAreWe',
    label: 'what are we?',
    subtitle: "define it or don't",
    color: Colors.whatAreWe,
  },
  {
    id: 'exposeMe',
    label: 'expose me',
    subtitle: "answer honestly… or don't",
    color: Colors.exposeMe,
  },
  {
    id: 'lateNight',
    label: 'late night',
    subtitle: 'the conversations that change things',
    color: Colors.lateNight,
  },
  {
    id: 'realTalk',
    label: 'real talk',
    subtitle: 'no softening it',
    color: Colors.realTalk,
  },
  {
    id: 'overthinking',
    label: 'overthinking',
    subtitle: 'you were going to spiral anyway',
    color: Colors.overthinkingPack,
  },
  {
    id: 'fallInLove',
    label: 'fall in love',
    subtitle: "for people who are already halfway there",
    color: Colors.fallInLove,
  },
];
