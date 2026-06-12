import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PostHogProvider } from 'posthog-react-native';
import { Colors } from '@/constants/colors';
import { PremiumProvider } from '@/lib/PremiumContext';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { useNotifications } from '@/lib/useNotifications';
import { posthog } from '@/lib/analytics';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useFonts } from 'expo-font';
import { Ionicons } from '@expo/vector-icons';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    ...Ionicons.font,
  });
  useNotifications();

  useEffect(() => {
    if (!fontsLoaded) return;
    const timer = setTimeout(() => {
      SplashScreen.hideAsync();
    }, 1800);
    return () => clearTimeout(timer);
  }, [fontsLoaded]);

  return (
    <PostHogProvider client={posthog}>
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <LanguageProvider>
        <PremiumProvider>
          <StatusBar style="light" backgroundColor="#0E0E10" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: Colors.background },
              animation: 'fade',
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="intro-1" />
            <Stack.Screen name="intro-2" />
            <Stack.Screen name="onboarding-offer" />
            <Stack.Screen name="categories" />
            <Stack.Screen name="deck/[category]" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="premium-deck/[pack]" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="settings" />
            <Stack.Screen
              name="qotd"
              options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
            />
            <Stack.Screen
              name="paywall"
              options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
            />
          </Stack>
        </PremiumProvider>
        </LanguageProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
    </PostHogProvider>
  );
}
