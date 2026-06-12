import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';
import { usePremium } from '@/lib/PremiumContext';
import { getDailyFreeQuestion, getDailyPremiumQuestion } from '@/lib/questionOfTheDay';
import { CATEGORIES } from '@/data/categories';
import { PREMIUM_PACKS } from '@/data/premiumPacks';
import { DEV_PREMIUM_PREVIEW } from '@/lib/premium';
import { useLanguage } from '@/i18n/LanguageContext';
import { UI } from '@/i18n/ui';
import { track } from '@/lib/analytics';

export default function QotdScreen() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { isPremium } = usePremium();
  const { language } = useLanguage();
  const t = UI[language];
  const isUnlocked = isPremium || DEV_PREMIUM_PREVIEW;

  useEffect(() => { track('qotd_viewed'); }, []);

  const question = isUnlocked ? getDailyPremiumQuestion(language) : getDailyFreeQuestion(language);

  let label = '';
  let color = Colors.brand;
  let deckPath = '';

  if ('packId' in question) {
    const pack = PREMIUM_PACKS.find((p) => p.id === question.packId);
    const packId = question.packId;
    label = (t as any)[`pack${packId.charAt(0).toUpperCase() + packId.slice(1)}`] ?? pack?.label ?? packId;
    color = pack?.color ?? Colors.brand;
    deckPath = `/premium-deck/${packId}`;
  } else {
    const category = CATEGORIES.find((c) => c.id === question.categoryId);
    const catId = question.categoryId;
    label = (t as any)[`cat${catId.charAt(0).toUpperCase() + catId.slice(1)}`] ?? category?.label ?? catId;
    color = category?.color ?? Colors.brand;
    deckPath = `/deck/${catId}`;
  }

  const cardWidth = Math.min(width - 40, 480);
  const cardHeight = cardWidth * 1.45;

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 }]}>
      {/* close */}
      <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()} hitSlop={16}>
        <Text style={styles.closeIcon}>✕</Text>
      </TouchableOpacity>

      <Text style={styles.eyebrow}>{language === 'es' ? 'pregunta de hoy' : "today's question"}</Text>

      {/* card stack */}
      <View style={[styles.deckArea, { height: cardHeight + 40 }]}>
        <View style={[styles.cardBase, { width: cardWidth, height: cardHeight }, styles.cardBack2]} />
        <View style={[styles.cardBase, { width: cardWidth, height: cardHeight }, styles.cardBack1]} />
        <View style={[styles.cardBase, styles.cardFront, { width: cardWidth, height: cardHeight }]}>
          <Text style={[styles.categoryLabel, { color }]}>{label.toUpperCase()}</Text>
          <Text style={styles.questionText}>{question.text}</Text>
        </View>
      </View>

      {/* play button */}
      <TouchableOpacity
        style={styles.playBtn}
        onPress={() => router.replace(deckPath as any)}
        activeOpacity={0.85}
      >
        <Text style={styles.playBtnText}>{language === 'es' ? 'jugar este mazo' : 'play this deck'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  closeBtn: {
    alignSelf: 'flex-end',
    marginBottom: 8,
  },
  closeIcon: {
    fontSize: 18,
    color: Colors.textMuted,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.brand,
    letterSpacing: 2.5,
    textTransform: 'uppercase',
    marginBottom: 28,
  },
  deckArea: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  cardBase: {
    position: 'absolute',
    borderRadius: 24,
    backgroundColor: Colors.surface,
  },
  cardBack2: {
    transform: [{ scale: 0.9 }, { translateY: 36 }, { rotate: '2.5deg' }],
    opacity: 0.5,
  },
  cardBack1: {
    transform: [{ scale: 0.95 }, { translateY: 18 }, { rotate: '-1.5deg' }],
    opacity: 0.75,
  },
  cardFront: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 36,
    paddingVertical: 48,
    gap: 24,
    zIndex: 10,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 3.5,
  },
  questionText: {
    fontSize: 22,
    fontWeight: '400',
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 32,
  },
  playBtn: {
    width: '100%',
    backgroundColor: Colors.brand,
    borderRadius: 100,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 28,
  },
  playBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 0.3,
  },
});
