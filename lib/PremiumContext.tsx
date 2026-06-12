import React, { createContext, useContext, useState, useEffect } from 'react';
import { Platform, Alert } from 'react-native';
import Purchases from 'react-native-purchases';
import { RC_API_KEY_IOS, RC_API_KEY_ANDROID, RC_ENTITLEMENT_ID } from './premium';

interface PremiumContextType {
  isPremium: boolean;
  isLoading: boolean;
  purchase: (plan?: 'annual' | 'monthly') => Promise<boolean>;
  restorePurchases: () => Promise<boolean>;
}

const PremiumContext = createContext<PremiumContextType>({
  isPremium: false,
  isLoading: true,
  purchase: async () => false,
  restorePurchases: async () => false,
});

export function PremiumProvider({ children }: { children: React.ReactNode }) {
  const [isPremium, setIsPremium] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const apiKey = Platform.OS === 'ios' ? RC_API_KEY_IOS : RC_API_KEY_ANDROID;
    try {
      Purchases.configure({ apiKey });
      checkEntitlement();
    } catch {
      // Placeholder keys or Expo Go without a dev build — skip RC init gracefully
      setIsLoading(false);
    }
  }, []);

  const checkEntitlement = async () => {
    try {
      const info = await Purchases.getCustomerInfo();
      setIsPremium(info.entitlements.active[RC_ENTITLEMENT_ID] !== undefined);
    } catch {
      // RC not yet configured with real keys — default to false
    } finally {
      setIsLoading(false);
    }
  };

  const purchase = async (plan: 'annual' | 'monthly' = 'annual'): Promise<boolean> => {
    try {
      const offerings = await Purchases.getOfferings();
      const pkg = plan === 'monthly' ? offerings.current?.monthly : offerings.current?.annual;

      if (!pkg) {
        Alert.alert('Not available', 'No subscription products found. Please try again later.');
        return false;
      }

      const { customerInfo } = await Purchases.purchasePackage(pkg);
      const unlocked = customerInfo.entitlements.active[RC_ENTITLEMENT_ID] !== undefined;
      setIsPremium(unlocked);
      return unlocked;
    } catch (e: any) {
      if (e?.userCancelled) return false;
      // User may already be subscribed — force a sync with Apple before showing an error
      try {
        const info = await Purchases.restorePurchases();
        const unlocked = info.entitlements.active[RC_ENTITLEMENT_ID] !== undefined;
        if (unlocked) {
          setIsPremium(true);
          return true;
        }
      } catch {
        // ignore secondary check failure
      }
      Alert.alert('Purchase failed', e?.message ?? 'Something went wrong. Please try again.');
      return false;
    }
  };

  const restorePurchases = async (): Promise<boolean> => {
    try {
      const info = await Purchases.restorePurchases();
      const unlocked = info.entitlements.active[RC_ENTITLEMENT_ID] !== undefined;
      setIsPremium(unlocked);
      if (unlocked) {
        Alert.alert('Restored', 'Your subscription has been restored.');
      } else {
        Alert.alert('Nothing to restore', 'No active subscription found for this account.');
      }
      return unlocked;
    } catch (e: any) {
      Alert.alert('Restore failed', e?.message ?? 'Something went wrong. Please try again.');
      return false;
    }
  };

  return (
    <PremiumContext.Provider value={{ isPremium, isLoading, purchase, restorePurchases }}>
      {children}
    </PremiumContext.Provider>
  );
}

export function usePremium() {
  return useContext(PremiumContext);
}
