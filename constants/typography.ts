import { StyleSheet } from 'react-native';
import { Colors } from './colors';

export const Typography = StyleSheet.create({
  appTitle: {
    fontSize: 32,
    fontWeight: '300',
    color: Colors.text,
    letterSpacing: 2,
  },
  headline: {
    fontSize: 22,
    fontWeight: '300',
    color: Colors.text,
    lineHeight: 32,
    textAlign: 'center',
  },
  question: {
    fontSize: 22,
    fontWeight: '400',
    color: Colors.text,
    lineHeight: 34,
    textAlign: 'center',
  },
  category: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    color: Colors.textMuted,
    lineHeight: 24,
    textAlign: 'center',
  },
  button: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: Colors.text,
  },
  cardSubtitle: {
    fontSize: 13,
    color: Colors.textMuted,
  },
});
