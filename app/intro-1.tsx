import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/ScreenContainer';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Colors } from '@/constants/colors';
import { useLanguage } from '@/i18n/LanguageContext';
import { UI } from '@/i18n/ui';

export default function Intro1Screen() {
  const { language } = useLanguage();
  const t = UI[language];
  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.title}>say it.</Text>
        <Text style={styles.body}>questions that skip the small talk.{'\n'}for groups, couples, and anyone{'\n'}done with boring convos.</Text>
      </View>
      <PrimaryButton label={t.intro1Button} variant="dark" onPress={() => router.push('/intro-2')} style={styles.button} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 28, paddingHorizontal: 40 },
  title: { fontSize: 36, fontWeight: '600', color: Colors.textDim, letterSpacing: 0.5, fontFamily: 'OpenSans_600SemiBold' },
  body: { fontSize: 17, color: Colors.text, textAlign: 'center', lineHeight: 26, fontFamily: 'OpenSans_400Regular' },
  button: { marginBottom: 16 },
});
