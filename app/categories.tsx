import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/ScreenContainer';
import { CategoryCard } from '@/components/CategoryCard';
import { PremiumPackCard } from '@/components/PremiumPackCard';
import { QuestionOfTheDayCard } from '@/components/QuestionOfTheDayCard';
import { CATEGORIES } from '@/data/categories';
import { PREMIUM_PACKS } from '@/data/premiumPacks';
import { Colors } from '@/constants/colors';
import { useLanguage } from '@/i18n/LanguageContext';
import { UI } from '@/i18n/ui';
import { DEV_PREMIUM_PREVIEW } from '@/lib/premium';
import { usePremium } from '@/lib/PremiumContext';
import { getDailyFreeQuestion, getDailyPremiumQuestion } from '@/lib/questionOfTheDay';

const SECTIONS = [
  { emoji: '🔥', label: 'chaos',    categoryIds: ['wmlt', 'wyr', 'quick'],   packIds: [] },
  { emoji: '💋', label: 'flirty',   categoryIds: ['flirty'],                 packIds: ['risky', 'whatAreWe'] },
  { emoji: '🌙', label: 'deep',     categoryIds: [],                         packIds: ['lateNight', 'realTalk', 'fallInLove'] },
  { emoji: '🎉', label: 'party',    categoryIds: ['hotSeat', 'icebreakers'], packIds: [] },
  { emoji: '💭', label: 'too real', categoryIds: [],                         packIds: ['exposeMe', 'overthinking'] },
];

export default function CategoriesScreen() {
  const { language } = useLanguage();
  const t = UI[language];
  const { isPremium } = usePremium();
  const isUnlocked = isPremium || DEV_PREMIUM_PREVIEW;
  const qotd = isUnlocked ? getDailyPremiumQuestion(language) : getDailyFreeQuestion(language);

  const handleQotdPress = () => {
    router.push('/qotd' as any);
  };

  const translatedCategories = CATEGORIES.map((c) => ({
    ...c,
    label: (t as any)[`cat${c.id.charAt(0).toUpperCase() + c.id.slice(1)}`] ?? c.label,
    description: (t as any)[`desc${c.id.charAt(0).toUpperCase() + c.id.slice(1)}`] ?? c.description,
  }));

  const translatedPacks = PREMIUM_PACKS.map((p) => ({
    ...p,
    label: (t as any)[`pack${p.id.charAt(0).toUpperCase() + p.id.slice(1)}`] ?? p.label,
    subtitle: (t as any)[`sub${p.id.charAt(0).toUpperCase() + p.id.slice(1)}`] ?? p.subtitle,
  }));

  const handlePremiumPackPress = (packId: string) => {
    if (isPremium || DEV_PREMIUM_PREVIEW) {
      router.push(`/premium-deck/${packId}` as any);
    } else {
      router.push('/paywall' as any);
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>say it.</Text>
        <TouchableOpacity onPress={() => router.push('/settings')} hitSlop={12}>
          <Ionicons name="settings-outline" size={22} color={Colors.textMuted} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {qotd ? <QuestionOfTheDayCard question={qotd.text} onPress={handleQotdPress} /> : null}

        {SECTIONS.map((section) => {
          const categories = section.categoryIds
            .map((id) => translatedCategories.find((c) => c.id === id))
            .filter(Boolean) as typeof translatedCategories;

          const packs = section.packIds
            .map((id) => translatedPacks.find((p) => p.id === id))
            .filter(Boolean) as typeof translatedPacks;

          return (
            <View key={section.label} style={styles.section}>
              <Text style={styles.sectionHeader}>
                {section.emoji}{'  '}{section.label}
              </Text>
              {categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onPress={() => router.push(`/deck/${category.id}`)}
                />
              ))}
              {packs.map((pack) => (
                <PremiumPackCard
                  key={pack.id}
                  pack={pack}
                  onPress={() => handlePremiumPackPress(pack.id)}
                  unlocked={isPremium || DEV_PREMIUM_PREVIEW}
                />
              ))}
            </View>
          );
        })}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.brand,
    letterSpacing: 0.3,
    fontFamily: 'OpenSans_600SemiBold',
  },
  scroll: { flex: 1 },
  list: { paddingHorizontal: 16, paddingBottom: 32, paddingTop: 8 },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 12,
    marginLeft: 4,
  },
});
