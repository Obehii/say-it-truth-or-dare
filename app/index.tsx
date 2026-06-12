import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScreenContainer } from '@/components/ScreenContainer';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Colors } from '@/constants/colors';
import { useLanguage } from '@/i18n/LanguageContext';
import { UI } from '@/i18n/ui';

export default function IndexScreen() {
  const { language } = useLanguage();
  const t = UI[language];

  useEffect(() => {
    AsyncStorage.getItem('onboarding_complete').then((seen) => {
      if (seen === 'true') router.replace('/categories');
    });
  }, []);

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.title}>say it.</Text>
        <Text style={styles.tagline}>{t.tagline}</Text>
      </View>
      <PrimaryButton label={t.start} variant="brand" onPress={() => router.push('/intro-1')} style={styles.button} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 28 },
  title: { fontSize: 36, fontWeight: '600', color: Colors.brand, letterSpacing: 0.5, fontFamily: 'OpenSans_600SemiBold' },
  tagline: { fontSize: 16, color: Colors.textMuted, textAlign: 'center', lineHeight: 24, fontFamily: 'OpenSans_400Regular' },
  button: { marginBottom: 16 },
});
