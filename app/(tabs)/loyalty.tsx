import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors, space, type as t, radius } from '@foodlink/tokens';
import { Eyebrow, Lingala, Divider } from '../../src/components/ui';
import { LOYALTY_TIERS } from '../../src/data';

const USER_POINTS = 8_240;
const CURRENT_TIER = LOYALTY_TIERS[1]; // Moninga
const NEXT_TIER    = LOYALTY_TIERS[2]; // Bolingo
const TO_NEXT      = NEXT_TIER.min - USER_POINTS;
const PROGRESS     = (USER_POINTS - CURRENT_TIER.min) / (NEXT_TIER.min - CURRENT_TIER.min);

const HISTORY = [
  { id: 'h1', label: 'Mwambé au poulet — Chez Mama Léa', points: +350, date: '18 mai' },
  { id: 'h2', label: 'Smash burger — Le Comptoir',        points: +280, date: '16 mai' },
  { id: 'h3', label: 'Ramen tonkotsu — Wok & Lin',        points: +380, date: '14 mai' },
  { id: 'h4', label: 'Bonus parrainage',                  points: +500, date: '10 mai' },
];

export default function LoyaltyScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Eyebrow>Programme fidélité</Eyebrow>
        <Text style={styles.title}>Moninga.</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Tier card */}
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <View>
              <Eyebrow accent>Ton niveau</Eyebrow>
              <Lingala size={40}>{CURRENT_TIER.lingala}</Lingala>
            </View>
            <View style={styles.pointsBox}>
              <Text style={styles.pointsNum}>{USER_POINTS.toLocaleString('fr-FR')}</Text>
              <Text style={styles.pointsLabel}>points</Text>
            </View>
          </View>

          {/* Progress bar */}
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${Math.min(PROGRESS * 100, 100)}%` }]} />
          </View>
          <Text style={styles.progressLabel}>
            Encore {TO_NEXT.toLocaleString('fr-FR')} points pour{' '}
            <Text style={{ color: colors.ember }}>{NEXT_TIER.lingala}</Text>
          </Text>
        </View>

        {/* Tiers */}
        <View style={styles.section}>
          <Eyebrow>Les niveaux</Eyebrow>
        </View>
        {LOYALTY_TIERS.map((tier, i) => {
          const active = tier.id === CURRENT_TIER.id;
          return (
            <View key={tier.id} style={[styles.tierRow, active && styles.tierRowActive]}>
              <View style={[styles.tierDot, { backgroundColor: tier.color }]} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.tierName, active && { color: tier.color }]}>{tier.lingala}</Text>
                <Text style={styles.tierRange}>
                  {tier.min === 0 ? '0' : tier.min.toLocaleString('fr-FR')}
                  {tier.max < Infinity ? ` – ${tier.max.toLocaleString('fr-FR')}` : '+'} pts
                </Text>
              </View>
              {active && <Text style={[styles.tierBadge, { color: tier.color }]}>Tu es ici</Text>}
            </View>
          );
        })}

        <Divider />

        {/* History */}
        <View style={styles.section}>
          <Eyebrow>Historique</Eyebrow>
        </View>
        {HISTORY.map(h => (
          <View key={h.id} style={styles.histRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.histLabel}>{h.label}</Text>
              <Text style={styles.histDate}>{h.date}</Text>
            </View>
            <Text style={styles.histPoints}>+{h.points}</Text>
          </View>
        ))}

        <View style={{ height: space[8] }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: space[4], paddingTop: 60, paddingBottom: space[4] },
  title: { fontSize: 36, fontWeight: '600', color: colors.fg, marginTop: 4, fontStyle: 'italic' },
  scroll: { paddingBottom: space[8] },
  card: {
    marginHorizontal: space[4], padding: space[5],
    backgroundColor: colors.bgWarm,
    borderWidth: 1, borderColor: colors.borderAccent,
    borderRadius: radius.md,
    marginBottom: space[5],
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: space[5] },
  pointsBox: { alignItems: 'flex-end' },
  pointsNum: { fontFamily: 'Courier New', fontSize: 32, fontWeight: '600', color: colors.fg },
  pointsLabel: { color: colors.fgMute, fontSize: t.bodySm },
  progressTrack: { height: 3, backgroundColor: colors.border, borderRadius: 2, marginBottom: space[2] },
  progressFill: { height: 3, backgroundColor: colors.accent, borderRadius: 2 },
  progressLabel: { color: colors.fgMute, fontSize: t.bodySm },
  section: { paddingHorizontal: space[4], paddingTop: space[4], paddingBottom: space[3] },
  tierRow: {
    flexDirection: 'row', alignItems: 'center', gap: space[3],
    paddingHorizontal: space[4], paddingVertical: space[3],
    borderBottomWidth: 1, borderBottomColor: colors.borderFaint,
  },
  tierRowActive: { backgroundColor: colors.bgElevated },
  tierDot: { width: 10, height: 10, borderRadius: 5 },
  tierName: { color: colors.fg, fontWeight: '600', fontSize: t.body },
  tierRange: { color: colors.fgMute, fontSize: t.bodySm, marginTop: 2 },
  tierBadge: { fontSize: t.caption, fontWeight: '600' },
  histRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: space[4], paddingVertical: space[3],
    borderBottomWidth: 1, borderBottomColor: colors.borderFaint,
  },
  histLabel: { color: colors.fg, fontSize: t.body },
  histDate: { color: colors.fgMute, fontSize: t.caption, marginTop: 2 },
  histPoints: { fontFamily: 'Courier New', color: colors.success, fontWeight: '600', fontSize: t.body },
});
