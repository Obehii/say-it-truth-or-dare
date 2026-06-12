import { useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getDailyFreeQuestion } from './questionOfTheDay';
import { track } from './analytics';

const NOTIF_KEY = 'notifications_enabled';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

async function scheduleDailyNotification() {
  await Notifications.cancelAllScheduledNotificationsAsync();
  const question = getDailyFreeQuestion();
  await Notifications.scheduleNotificationAsync({
    content: { title: 'say it.', body: question.text },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 9,
      minute: 0,
    },
  });
}

export async function getNotificationsEnabled(): Promise<boolean> {
  const val = await AsyncStorage.getItem(NOTIF_KEY);
  return val === 'true';
}

export async function enableNotifications(): Promise<boolean> {
  const { status: existing } = await Notifications.getPermissionsAsync();
  let granted = existing === 'granted';

  if (!granted && existing === 'undetermined') {
    const { status } = await Notifications.requestPermissionsAsync();
    granted = status === 'granted';
  }

  if (granted) {
    await AsyncStorage.setItem(NOTIF_KEY, 'true');
    await scheduleDailyNotification();
    track('notification_opted_in');
  }

  return granted;
}

export async function disableNotifications(): Promise<void> {
  await AsyncStorage.setItem(NOTIF_KEY, 'false');
  await Notifications.cancelAllScheduledNotificationsAsync();
}

export function useNotifications() {
  useEffect(() => {
    if (Platform.OS === 'web') return;
    // Only reschedule on launch if the user previously opted in
    getNotificationsEnabled().then((enabled) => {
      if (enabled) scheduleDailyNotification();
    });
  }, []);
}
