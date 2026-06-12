import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as StoreReview from 'expo-store-review';
import { ScreenContainer } from '@/components/ScreenContainer';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Colors } from '@/constants/colors';

const PREVIEW = [
  { text: "who's most likely to text their ex tonight?", free: true },
  { text: "would you rather always say what you think or never speak again?", free: true },
  { text: "be honest — what do you actually want from this?", free: false },
  { text: "what do you wish someone would just ask you?", free: false },
];

export default function Intro2Screen() {
  const handleNext = async () => {
    await StoreReview.requestReview();
    router.push('/onboarding-offer');
  };

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.label}>a taste of what's inside</Text>
        <View style={styles.cards}>
          {PREVIEW.map((q, i) => (
            <View key={i} style={[styles.card, !q.free && styles.cardLocked]}>
              <Text style={[styles.question, !q.free && styles.questionLocked]}>{q.text}</Text>
              {!q.free && (
                <Ionicons name="lock-closed" size={13} color={Colors.textDim} />
              )}
            </View>
          ))}
        </View>
        <Text style={styles.hint}>unlock premium to get past the surface.</Text>
      </View>
      <PrimaryButton
        label="unlock everything"
        variant="brand"
        onPress={handleNext}
        style={styles.button}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
    gap: 20,
  },
  label: {
    fontSize: 12,
    color: Colors.textDim,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  cards: {
    width: '100%',
    gap: 10,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  cardLocked: {
    opacity: 0.45,
  },
  question: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
    lineHeight: 22,
  },
  questionLocked: {
    color: Colors.textMuted,
  },
  hint: {
    fontSize: 13,
    color: Colors.textDim,
    textAlign: 'center',
    marginTop: 4,
  },
  button: {
    marginBottom: 16,
  },
});
