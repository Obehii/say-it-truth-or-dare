import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { PremiumPack } from '@/types';

interface PremiumPackCardProps {
  pack: PremiumPack;
  onPress: () => void;
  unlocked?: boolean;
}

export function PremiumPackCard({ pack, onPress, unlocked = false }: PremiumPackCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.dot, { backgroundColor: pack.color }]} />
      <View style={styles.textContainer}>
        <Text style={styles.label}>{pack.label}</Text>
        <Text style={styles.subtitle}>{pack.subtitle}</Text>
      </View>
      {!unlocked && <Ionicons name="lock-closed" size={16} color={Colors.textDim} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 22,
    marginBottom: 10,
    gap: 14,
    minHeight: 80,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  textContainer: {
    flex: 1,
    gap: 3,
  },
  label: {
    fontSize: 17,
    fontWeight: '500',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textMuted,
  },
});
