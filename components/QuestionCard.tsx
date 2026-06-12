import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';

interface QuestionCardProps {
  category: string;
  question: string;
  cardsBehind?: number;
}

export function QuestionCard({ category, question, cardsBehind = 1 }: QuestionCardProps) {
  return (
    <View style={styles.wrapper}>
      {/* Cards stacked behind */}
      {cardsBehind > 0 && (
        <View style={[styles.card, styles.cardBehind2]} />
      )}
      <View style={[styles.card, styles.cardBehind1]} />

      {/* Main card */}
      <View style={[styles.card, styles.cardFront]}>
        <Text style={styles.category}>{category}</Text>
        <Text style={styles.question}>{question}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  card: {
    position: 'absolute',
    width: '100%',
    borderRadius: 24,
    backgroundColor: Colors.surface,
  },
  cardBehind2: {
    height: '68%',
    top: '21%',
    transform: [{ scale: 0.90 }],
    opacity: 0.4,
  },
  cardBehind1: {
    height: '70%',
    top: '15%',
    transform: [{ scale: 0.95 }],
    opacity: 0.65,
  },
  cardFront: {
    height: '72%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
    gap: 28,
    zIndex: 10,
  },
  category: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  question: {
    fontSize: 22,
    fontWeight: '400',
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 34,
  },
});
