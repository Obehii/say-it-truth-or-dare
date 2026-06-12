import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/colors';

interface Props {
  question: string;
  onPress: () => void;
}

export function QuestionOfTheDayCard({ question, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Text style={styles.label}>today's question</Text>
      <Text style={styles.question}>{question}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginBottom: 28,
    borderLeftWidth: 3,
    borderLeftColor: Colors.brand,
    gap: 10,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.brand,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  question: {
    fontSize: 14,
    color: Colors.text,
    lineHeight: 21,
    fontWeight: '500',
  },
});
