import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from '@/constants/colors';
import { usePremium } from '@/lib/PremiumContext';

const BENEFITS = [
  'all premium packs unlocked',
  'the conversations people avoid',
  'new content added regularly',
];

export default function OnboardingOfferScreen() {
  const { purchase, restorePurchases } = usePremium();
  const [isBusy, setIsBusy] = useState(false);
  const [plan, setPlan] = useState<'annual' | 'monthly'>('annual');
  const insets = useSafeAreaInsets();

  const completeOnboarding = async () => {
    await AsyncStorage.setItem('onboarding_complete', 'true');
    router.replace('/categories');
  };

  const handleSubscribe = async () => {
    setIsBusy(true);
    const success = await purchase(plan);
    setIsBusy(false);
    if (success) await completeOnboarding();
  };

  const handleRestore = async () => {
    setIsBusy(true);
    const success = await restorePurchases();
    setIsBusy(false);
    if (success) await completeOnboarding();
  };

  const isAnnual = plan === 'annual';

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.closeButton, { top: insets.top + 14 }]}
        onPress={completeOnboarding}
        hitSlop={16}
      >
        <Text style={styles.closeIcon}>✕</Text>
      </TouchableOpacity>

      <View style={styles.centeredWrap}>
        <View style={[styles.content, { paddingTop: insets.top + 60, paddingBottom: insets.bottom + 24 }]}>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>go deeper.</Text>
            <Text style={styles.subtitle}>unlock everything. go as deep as you want.</Text>
          </View>

          {/* Benefits */}
          <View style={styles.benefits}>
            {BENEFITS.map((b, i) => (
              <View key={i} style={styles.benefitRow}>
                <View style={styles.dot} />
                <Text style={styles.benefitText}>{b}</Text>
              </View>
            ))}
          </View>

          {/* Plan toggle */}
          <View style={styles.toggleWrap}>
            <TouchableOpacity
              style={[styles.toggleBtn, isAnnual && styles.toggleBtnActive]}
              onPress={() => setPlan('annual')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleLabel, isAnnual && styles.toggleLabelActive]}>annual</Text>
              {isAnnual && <Text style={styles.toggleBadge}>best value</Text>}
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleBtn, !isAnnual && styles.toggleBtnActive]}
              onPress={() => setPlan('monthly')}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleLabel, !isAnnual && styles.toggleLabelActive]}>monthly</Text>
            </TouchableOpacity>
          </View>

          {/* Price hero */}
          <View style={styles.priceHero}>
            <View style={styles.priceRow}>
              <Text style={styles.priceBig}>{isAnnual ? '$29.99' : '$4.99'}</Text>
              <Text style={styles.pricePeriod}>{isAnnual ? ' / year' : ' / mo'}</Text>
            </View>
            {isAnnual && (
              <Text style={styles.priceBreakdown}>$2.50 / month</Text>
            )}
            <View style={styles.trialBadge}>
              <Text style={styles.trialBadgeText}>3-day free trial included</Text>
            </View>
          </View>

          {/* CTA + legal */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={[styles.ctaButton, isBusy && styles.ctaButtonDisabled]}
              onPress={handleSubscribe}
              activeOpacity={0.85}
              disabled={isBusy}
            >
              {isBusy
                ? <ActivityIndicator color={Colors.background} />
                : <Text style={styles.ctaText}>subscribe</Text>
              }
            </TouchableOpacity>

            <Text style={styles.disclosure}>
              {isAnnual
                ? '$29.99/year after 3-day free trial. auto-renews annually. cancel anytime.'
                : '$4.99/month after 3-day free trial. auto-renews monthly. cancel anytime.'}
            </Text>

            <View style={styles.legalRow}>
              <TouchableOpacity onPress={handleRestore} disabled={isBusy} hitSlop={12}>
                <Text style={styles.legalText}>Restore</Text>
              </TouchableOpacity>
              <Text style={styles.legalSep}>·</Text>
              <TouchableOpacity onPress={() => Linking.openURL('https://popplee.com/term-of-use/')} hitSlop={12}>
                <Text style={styles.legalText}>Terms</Text>
              </TouchableOpacity>
              <Text style={styles.legalSep}>·</Text>
              <TouchableOpacity onPress={() => Linking.openURL('https://popplee.com/privacy-policy/')} hitSlop={12}>
                <Text style={styles.legalText}>Privacy</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    right: 24,
    zIndex: 10,
  },
  closeIcon: {
    fontSize: 18,
    color: Colors.textMuted,
  },
  centeredWrap: {
    flex: 1,
    width: '100%',
    maxWidth: 500,
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: 'space-between',
  },

  // Header
  header: {
    gap: 8,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    lineHeight: 22,
  },

  // Benefits
  benefits: {
    gap: 14,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: Colors.brand,
  },
  benefitText: {
    fontSize: 15,
    color: Colors.text,
  },

  // Plan toggle
  toggleWrap: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 100,
    padding: 4,
    gap: 4,
  },
  toggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 100,
    gap: 6,
  },
  toggleBtnActive: {
    backgroundColor: Colors.surfaceElevated,
  },
  toggleLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  toggleLabelActive: {
    color: Colors.text,
  },
  toggleBadge: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.brand,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  // Price hero
  priceHero: {
    alignItems: 'center',
    gap: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  priceBig: {
    fontSize: 64,
    fontWeight: '800',
    color: Colors.text,
    lineHeight: 68,
    letterSpacing: -2,
  },
  pricePeriod: {
    fontSize: 20,
    fontWeight: '500',
    color: Colors.textMuted,
    marginBottom: 10,
  },
  priceBreakdown: {
    fontSize: 13,
    color: Colors.textDim,
    marginTop: -4,
  },
  trialBadge: {
    backgroundColor: Colors.surface,
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginTop: 4,
  },
  trialBadgeText: {
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '500',
  },

  // Footer
  footer: {
    gap: 14,
    alignItems: 'center',
  },
  ctaButton: {
    width: '100%',
    backgroundColor: Colors.brand,
    borderRadius: 100,
    paddingVertical: 18,
    alignItems: 'center',
  },
  ctaButtonDisabled: {
    opacity: 0.55,
  },
  ctaText: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 0.3,
  },
  disclosure: {
    fontSize: 12,
    color: Colors.textDim,
    textAlign: 'center',
    lineHeight: 18,
  },
  legalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legalText: {
    fontSize: 12,
    color: Colors.textDim,
    textDecorationLine: 'underline',
  },
  legalSep: {
    fontSize: 12,
    color: Colors.textDim,
  },
});
