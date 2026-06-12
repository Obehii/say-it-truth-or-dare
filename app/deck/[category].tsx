import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  PanResponder,
  Dimensions,
  useWindowDimensions,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { ScreenContainer } from '@/components/ScreenContainer';
import { CATEGORIES } from '@/data/categories';
import { getQuestionsByCategory } from '@/data/questions';
import { getEsQuestionsByCategory } from '@/data/questions/es';
import { Colors } from '@/constants/colors';
import { shuffleArray } from '@/utils/shuffle';
import * as StoreReview from 'expo-store-review';
import { useLanguage } from '@/i18n/LanguageContext';
import { UI } from '@/i18n/ui';
import { track } from '@/lib/analytics';

const SWIPE_THRESHOLD = Dimensions.get('window').width * 0.3;

export default function DeckScreen() {
  const { width, height } = useWindowDimensions();
  const isTablet = width >= 600;
  const { language } = useLanguage();
  const t = UI[language];

  const { category: categoryId } = useLocalSearchParams<{ category: string }>();
  const category = CATEGORIES.find((c) => c.id === categoryId);
  const categoryLabel = categoryId
    ? ((t as any)[`cat${categoryId.charAt(0).toUpperCase() + categoryId.slice(1)}`] ?? category?.label ?? '')
    : (category?.label ?? '');

  const [questions] = useState(() => {
    const esQs = language === 'es' ? getEsQuestionsByCategory(categoryId ?? '') : [];
    const qs = esQs.length > 0 ? esQs : getQuestionsByCategory(categoryId ?? '');
    return shuffleArray(qs);
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const shareCardRef = useRef<View>(null);
  const position = useRef(new Animated.ValueXY()).current;
  const rotation = position.x.interpolate({
    inputRange: [-width / 2, 0, width / 2],
    outputRange: ['-6deg', '0deg', '6deg'],
    extrapolate: 'clamp',
  });
  const opacity = position.x.interpolate({
    inputRange: [-width / 2, 0, width / 2],
    outputRange: [0.6, 1, 0.6],
    extrapolate: 'clamp',
  });

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => false,
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 5 || Math.abs(g.dy) > 5,
    onPanResponderMove: (_, gesture) => {
      position.setValue({ x: gesture.dx, y: gesture.dy * 0.2 });
    },
    onPanResponderRelease: (_, gesture) => {
      if (Math.abs(gesture.dx) > SWIPE_THRESHOLD) {
        const direction = gesture.dx > 0 ? 1 : -1;
        Animated.timing(position, {
          toValue: { x: direction * width * 1.5, y: gesture.dy },
          duration: 250,
          useNativeDriver: true,
        }).start(() => {
          position.setValue({ x: 0, y: 0 });
          advanceCard();
        });
      } else {
        Animated.spring(position, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: true,
          friction: 5,
        }).start();
      }
    },
  });

  const advanceCard = () => {
    const next = currentIndex + 1;
    if (next >= questions.length) {
      setIsDone(true);
    } else {
      setCurrentIndex(next);
    }
  };

  useEffect(() => { track('deck_started', { category: categoryId ?? '' }); }, []);

  useEffect(() => {
    if (currentIndex === 10) StoreReview.requestReview();
  }, [currentIndex]);

  useEffect(() => {
    if (isDone) track('deck_completed', { category: categoryId ?? '' });
  }, [isDone]);

  const handleReset = () => {
    position.setValue({ x: 0, y: 0 });
    setCurrentIndex(0);
    setIsDone(false);
  };

  const handleShare = async () => {
    const uri = await captureRef(shareCardRef, { format: 'png', quality: 1 });
    await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: 'share this question' });
  };

  const currentQuestion = questions[currentIndex];
  const remaining = questions.length - currentIndex;

  // Card dimensions — constrained so nav + footer always visible
  const cardWidth = isTablet ? Math.min(width - 80, 520) : width - 40;
  const cardHeight = isTablet
    ? Math.min(height * 0.62, 620)   // tablet: max 62% of screen height
    : cardWidth * 1.45;               // phone: original aspect ratio

  return (
    <ScreenContainer>
      {/* Nav: back | say it. | refresh — always visible */}
      <View style={styles.nav}>
        <TouchableOpacity onPress={() => router.back()} hitSlop={12}>
          <Text style={styles.navIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.navTitle}>say it.</Text>
        <TouchableOpacity onPress={handleReset} hitSlop={12}>
          <Text style={styles.navIcon}>↺</Text>
        </TouchableOpacity>
      </View>

      {isDone ? (
        <View style={styles.doneContainer}>
          <Text style={styles.doneEmoji}>✓</Text>
          <Text style={styles.doneTitle}>{t.doneTitle}</Text>
          <Text style={styles.doneSubtitle}>{t.doneSubtitle}</Text>
          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <Text style={styles.resetButtonText}>{t.startOver}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backLink}>{t.pickDifferent}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.deckArea}>
          {remaining > 2 && (
            <View style={[styles.cardBase, { width: cardWidth, height: cardHeight }, styles.cardBack2]} />
          )}
          {remaining > 1 && (
            <View style={[styles.cardBase, { width: cardWidth, height: cardHeight }, styles.cardBack1]} />
          )}

          <Animated.View
            style={[
              styles.cardBase,
              styles.cardFront,
              {
                width: cardWidth,
                height: cardHeight,
                transform: [
                  { translateX: position.x },
                  { translateY: position.y },
                  { rotate: rotation },
                ],
                opacity,
              },
            ]}
            {...panResponder.panHandlers}
          >
            <Text style={[styles.categoryLabel, { color: category?.color ?? Colors.textMuted }]}>
              {categoryLabel.toUpperCase()}
            </Text>
            <Text style={[styles.questionText, isTablet && styles.questionTextTablet]}>
              {currentQuestion?.text}
            </Text>
            <TouchableOpacity style={styles.shareButton} onPress={handleShare} hitSlop={16}>
              <Ionicons name="share-outline" size={22} color={Colors.textDim} />
            </TouchableOpacity>
          </Animated.View>
        </View>
      )}

      {!isDone && (
        <View style={styles.footer}>
          <Text style={styles.hint}>{t.swipeToContinue}</Text>
        </View>
      )}

      {/* off-screen card used only for share capture */}
      <View
        ref={shareCardRef}
        collapsable={false}
        pointerEvents="none"
        style={[
          styles.cardBase,
          styles.cardFront,
          { width: cardWidth, height: cardHeight, position: 'absolute', left: -10000 },
        ]}
      >
        <Text style={[styles.categoryLabel, { color: category?.color ?? Colors.textMuted }]}>
          {categoryLabel.toUpperCase()}
        </Text>
        <Text style={styles.questionText}>{currentQuestion?.text}</Text>
        <View style={styles.watermark}>
          <Text style={styles.watermarkText}>say it- card game</Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 4,
  },
  navIcon: {
    fontSize: 28,
    color: Colors.textMuted,
    lineHeight: 34,
  },
  navTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    letterSpacing: 0.3,
    
  },
  deckArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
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
  questionTextTablet: {
    fontSize: 26,
    lineHeight: 38,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 24,
  },
  shareButton: {
    position: 'absolute',
    bottom: 52,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  watermark: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  watermarkText: {
    fontSize: 13,
    color: Colors.brand,
    letterSpacing: 1.5,
    fontWeight: '600',
  },
  hint: {
    fontSize: 12,
    color: Colors.textDim,
    letterSpacing: 1,
    
  },
  doneContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 16,
  },
  doneEmoji: {
    fontSize: 40,
    color: Colors.textMuted,
    marginBottom: 8,
  },
  doneTitle: {
    fontSize: 22,
    fontWeight: '300',
    color: Colors.text,
    textAlign: 'center',
    
  },
  doneSubtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    textAlign: 'center',
    
  },
  resetButton: {
    marginTop: 24,
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 28,
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.text,
    
  },
  backLink: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 8,
    
  },
});
