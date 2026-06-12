import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/constants/colors';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'light' | 'dark' | 'brand';
  style?: ViewStyle;
}

export function PrimaryButton({ label, onPress, variant = 'dark', style }: PrimaryButtonProps) {
  const buttonStyle = variant === 'light' ? styles.lightButton : variant === 'brand' ? styles.brandButton : styles.darkButton;
  const labelStyle = variant === 'light' ? styles.lightLabel : variant === 'brand' ? styles.brandLabel : styles.darkLabel;

  return (
    <TouchableOpacity
      style={[styles.button, buttonStyle, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.label, labelStyle]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 32,
  },
  darkButton: {
    backgroundColor: Colors.surfaceElevated,
  },
  lightButton: {
    backgroundColor: Colors.white,
  },
  brandButton: {
    backgroundColor: Colors.brand,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  darkLabel: {
    color: Colors.text,
  },
  lightLabel: {
    color: Colors.black,
  },
  brandLabel: {
    color: Colors.white,
  },
});
