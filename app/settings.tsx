import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
  Modal,
  Pressable,
  Switch,
} from 'react-native';
import * as StoreReview from 'expo-store-review';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/ScreenContainer';
import { Colors } from '@/constants/colors';
import { useLanguage, LanguageCode } from '@/i18n/LanguageContext';
import { UI } from '@/i18n/ui';
import {
  getNotificationsEnabled,
  enableNotifications,
  disableNotifications,
} from '@/lib/useNotifications';

const LANGUAGES: { code: LanguageCode; native: string }[] = [
  { code: 'en', native: 'English' },
  { code: 'es', native: 'Español' },
];

export default function SettingsScreen() {
  const { language, setLanguage } = useLanguage();
  const t = UI[language];
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);
  const [notificationsOn, setNotificationsOn] = useState(false);

  const currentLanguage = LANGUAGES.find((l) => l.code === language);

  useEffect(() => {
    getNotificationsEnabled().then(setNotificationsOn);
  }, []);

  const handleNotificationToggle = async (value: boolean) => {
    if (value) {
      const granted = await enableNotifications();
      setNotificationsOn(granted);
    } else {
      await disableNotifications();
      setNotificationsOn(false);
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.nav}>
        <TouchableOpacity onPress={() => router.back()} hitSlop={12}>
          <Text style={styles.navIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.navTitle}>settings</Text>
        <View style={styles.navSpacer} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Language */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>language</Text>
          <TouchableOpacity style={styles.row} onPress={() => setShowLanguagePicker(true)}>
            <Text style={styles.rowLabel}>app language</Text>
            <View style={styles.rowRight}>
              <Text style={styles.rowValue}>{currentLanguage?.native}</Text>
              <Text style={styles.rowChevron}>›</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.notifications}</Text>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>{t.dailyQuestion}</Text>
            <Switch
              value={notificationsOn}
              onValueChange={handleNotificationToggle}
              trackColor={{ false: Colors.surfaceElevated, true: Colors.brand }}
              thumbColor={Colors.white}
            />
          </View>
        </View>

        {/* Connect */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>connect</Text>
          <TouchableOpacity style={styles.row} onPress={() => Linking.openURL('https://www.tiktok.com/@sayit.app0')}>
            <Text style={styles.rowLabel}>follow us on tiktok</Text>
            <Text style={styles.rowChevron}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.row} onPress={() => StoreReview.requestReview()}>
            <Text style={styles.rowLabel}>rate the app</Text>
            <Text style={styles.rowChevron}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.row} onPress={() => Linking.openURL('mailto:poppleeapp@gmail.com?subject=say%20it%20feedback')}>
            <Text style={styles.rowLabel}>send feedback</Text>
            <Text style={styles.rowChevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Legal */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>legal</Text>
          <TouchableOpacity style={styles.row} onPress={() => Linking.openURL('https://popplee.com/term-of-use/')}>
            <Text style={styles.rowLabel}>terms of use</Text>
            <Text style={styles.rowChevron}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.row} onPress={() => Linking.openURL('https://popplee.com/privacy-policy/')}>
            <Text style={styles.rowLabel}>privacy policy</Text>
            <Text style={styles.rowChevron}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.row} onPress={() => Linking.openURL('mailto:poppleeapp@gmail.com')}>
            <Text style={styles.rowLabel}>contact us</Text>
            <Text style={styles.rowChevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* App info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>app</Text>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>version</Text>
            <Text style={styles.rowValue}>2.0.0</Text>
          </View>
        </View>

        <Text style={styles.tagline}>say it.</Text>

      </ScrollView>

      {/* Language picker modal */}
      <Modal
        visible={showLanguagePicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowLanguagePicker(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setShowLanguagePicker(false)} />
        <View style={styles.sheet}>
          <View style={styles.sheetHandle} />
          <Text style={styles.sheetTitle}>app language</Text>
          {LANGUAGES.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={styles.sheetRow}
              onPress={() => {
                setLanguage(lang.code);
                setShowLanguagePicker(false);
              }}
            >
              <Text style={styles.sheetRowLabel}>{lang.native}</Text>
              {language === lang.code && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </Modal>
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
    paddingBottom: 16,
  },
  navIcon: {
    fontSize: 28,
    color: Colors.textMuted,
    lineHeight: 34,
  },
  navTitle: {
    fontSize: 16,
    fontWeight: '400',
    color: Colors.text,
    letterSpacing: 1,
  },
  navSpacer: { width: 28 },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 48,
    gap: 28,
  },
  section: { gap: 2 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textDim,
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rowLabel: {
    fontSize: 16,
    color: Colors.text,
  },
  rowValue: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  rowChevron: {
    fontSize: 20,
    color: Colors.textMuted,
  },
  tagline: {
    fontSize: 13,
    color: Colors.textDim,
    textAlign: 'center',
    paddingTop: 8,
  },

  // Modal sheet
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 12,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.surfaceElevated,
    alignSelf: 'center',
    marginBottom: 20,
  },
  sheetTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textDim,
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  sheetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sheetRowLabel: {
    fontSize: 17,
    color: Colors.text,
  },
  checkmark: {
    fontSize: 16,
    color: Colors.brand,
    fontWeight: '600',
  },
});
