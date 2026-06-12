import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import * as StoreReview from 'expo-store-review';
import { ScreenContainer } from '@/components/ScreenContainer';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Colors } from '@/constants/colors';

export default function RateScreen() {
  const goNext = () => router.push('/onboarding-offer');

  const handleRate = async () => {
    await StoreReview.requestReview();
    goNext();
  };

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.title}>enjoying it so far?</Text>
        <Text style={styles.subtitle}>a quick rating helps more people find the app.</Text>
      </View>
      <View style={styles.footer}>
        <PrimaryButton label="rate the app" variant="brand" onPress={handleRate} />
        <TouchableOpacity onPress={goNext} hitSlop={12}>
          <Text style={styles.skip}>maybe later</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 36,
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '300',
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 38,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 16,
    alignItems: 'center',
  },
  skip: {
    fontSize: 14,
    color: Colors.textDim,
  },
});
