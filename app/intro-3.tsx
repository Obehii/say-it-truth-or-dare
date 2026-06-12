import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScreenContainer } from '@/components/ScreenContainer';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Colors } from '@/constants/colors';

export default function Intro3Screen() {
  const handleGetStarted = async () => {
    try {
      await AsyncStorage.setItem('onboarding_complete', 'true');
    } catch {}
    router.replace('/categories');
  };

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.body}>
          pick a category.{'\n'}swipe through questions.{'\n'}say the thing.
        </Text>
      </View>
      <PrimaryButton
        label="let's go"
        variant="light"
        onPress={handleGetStarted}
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
    paddingHorizontal: 32,
  },
  body: {
    fontSize: 18,
    fontWeight: '300',
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 32,
  },
  button: {
    marginBottom: 16,
  },
});
