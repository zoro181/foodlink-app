import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { colors, type as typeScale, space, radius } from '@foodlink/tokens';

// Eyebrow label — uppercase tracked
export const Eyebrow = ({ children, accent }: { children: React.ReactNode; accent?: boolean }) => (
  <Text style={[styles.eyebrow, accent && { color: colors.accent }]}>{children}</Text>
);

// Lingala text — display italic accent
export const Lingala = ({ children, size = 32 }: { children: React.ReactNode; size?: number }) => (
  <Text style={[styles.lingala, { fontSize: size }]}>{children}</Text>
);

// Price — mono tabular
export const Price = ({ amount, size = typeScale.body }: { amount: number; size?: number }) => (
  <Text style={[styles.price, { fontSize: size }]}>
    {amount.toLocaleString('fr-FR').replace(/ /g, ' ')} FCFA
  </Text>
);

// Pill badge
type PillKind = 'neutral' | 'accent' | 'open' | 'ember';
export const Pill = ({ children, kind = 'neutral' }: { children: React.ReactNode; kind?: PillKind }) => {
  const pillStyles: Record<PillKind, ViewStyle> = {
    neutral: { backgroundColor: colors.bgElevated, borderWidth: 1, borderColor: colors.border },
    accent:  { backgroundColor: colors.accent },
    open:    { backgroundColor: colors.success },
    ember:   { backgroundColor: colors.ember },
  };
  const textColors: Record<PillKind, string> = {
    neutral: colors.fg,
    accent:  colors.bg,
    open:    colors.bg,
    ember:   colors.fg,
  };
  return (
    <View style={[styles.pill, pillStyles[kind]]}>
      <Text style={[styles.pillText, { color: textColors[kind] }]}>{children}</Text>
    </View>
  );
};

// Star rating
export const Rating = ({ value, count }: { value: number; count?: number }) => (
  <View style={styles.ratingRow}>
    <Text style={styles.ratingStar}>★</Text>
    <Text style={styles.ratingValue}>{String(value).replace('.', ',')}</Text>
    {count && <Text style={styles.ratingCount}>· {count}</Text>}
  </View>
);

// Primary CTA button
export const PrimaryButton = ({
  onPress,
  children,
  fullWidth,
}: {
  onPress: () => void;
  children: React.ReactNode;
  fullWidth?: boolean;
}) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.85}
    style={[styles.primaryBtn, fullWidth && { width: '100%' }]}
  >
    <Text style={styles.primaryBtnText}>{children}</Text>
  </TouchableOpacity>
);

// Ghost button
export const GhostButton = ({ onPress, children }: { onPress: () => void; children: React.ReactNode }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.ghostBtn}>
    <Text style={styles.ghostBtnText}>{children}</Text>
  </TouchableOpacity>
);

// Section divider
export const Divider = () => <View style={styles.divider} />;

const styles = StyleSheet.create({
  eyebrow: {
    fontFamily: 'System',
    fontSize: typeScale.micro,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: colors.fgMute,
  } as TextStyle,
  lingala: {
    fontFamily: 'System',
    fontStyle: 'italic',
    color: colors.accent,
    lineHeight: 36,
  } as TextStyle,
  price: {
    fontFamily: 'Courier New',
    fontWeight: '500',
    color: colors.fg,
  } as TextStyle,
  pill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  } as ViewStyle,
  pillText: {
    fontSize: typeScale.micro,
    fontWeight: '600',
    letterSpacing: 0.3,
  } as TextStyle,
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  } as ViewStyle,
  ratingStar: {
    color: colors.accent,
    fontSize: 12,
  } as TextStyle,
  ratingValue: {
    fontFamily: 'Courier New',
    fontSize: 12,
    fontWeight: '600',
    color: colors.fg,
  } as TextStyle,
  ratingCount: {
    fontSize: 12,
    color: colors.fgMute,
  } as TextStyle,
  primaryBtn: {
    backgroundColor: colors.accent,
    paddingHorizontal: space[5],
    paddingVertical: space[3],
    borderRadius: 0,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  primaryBtnText: {
    color: colors.bg,
    fontSize: typeScale.body,
    fontWeight: '600',
    letterSpacing: -0.2,
  } as TextStyle,
  ghostBtn: {
    paddingHorizontal: space[4],
    paddingVertical: space[3],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 0,
    alignItems: 'center',
  } as ViewStyle,
  ghostBtnText: {
    color: colors.fg,
    fontSize: typeScale.body,
    fontWeight: '500',
  } as TextStyle,
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: space[4],
  } as ViewStyle,
});
