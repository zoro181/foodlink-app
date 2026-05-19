import React, { useState } from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity,
  StyleSheet, Dimensions, FlatList,
} from 'react-native';
import { router } from 'expo-router';
import { colors, space, type as t, radius } from '@foodlink/tokens';
import { RESTAURANTS } from '../../src/data';
import { Eyebrow, Lingala, Rating, Pill } from '../../src/components/ui';

const { width: W } = Dimensions.get('window');

const CATEGORIES = [
  { id: 'all',   label: 'Tout' },
  { id: 'local', label: 'Local' },
  { id: 'street',label: 'Street' },
  { id: 'intl',  label: 'International' },
  { id: 'fusion',label: 'Fusion' },
];

const RestaurantCard = ({ item }: { item: typeof RESTAURANTS[0] }) => (
  <TouchableOpacity
    style={styles.card}
    activeOpacity={0.88}
    onPress={() => router.push(`/restaurant/${item.id}`)}
  >
    <View style={styles.cardImg}>
      <Image source={{ uri: item.photo }} style={StyleSheet.absoluteFillObject} resizeMode="cover" />
      <View style={styles.cardGradient} />
      <View style={styles.cardBadge}>
        {item.open
          ? <Pill kind="open">Ouvert</Pill>
          : <Pill kind="neutral">Fermé</Pill>}
      </View>
    </View>
    <View style={styles.cardBody}>
      <View style={styles.cardRow}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Rating value={item.rating} count={item.reviews} />
      </View>
      <Text style={styles.cardTagline}>{item.tagline}</Text>
      <View style={styles.cardMeta}>
        <Text style={styles.cardMetaText}>{item.neighborhood}</Text>
        <Text style={styles.cardDot}>·</Text>
        <Text style={styles.cardMetaText}>{item.eta}</Text>
        <Text style={styles.cardDot}>·</Text>
        <Text style={styles.cardMetaText}>
          Livraison {item.deliveryFee.toLocaleString('fr-FR')} FCFA
        </Text>
      </View>
    </View>
  </TouchableOpacity>
);

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = activeCategory === 'all'
    ? RESTAURANTS
    : RESTAURANTS.filter(r => r.cuisine.toLowerCase() === activeCategory);

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Eyebrow>Brazzaville</Eyebrow>
          <Text style={styles.headerTitle}>Ce soir.</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>M</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        stickyHeaderIndices={[1]}
      >
        {/* Hero phrase */}
        <View style={styles.hero}>
          <Lingala size={48}>Bolingo na bilei.</Lingala>
          <Text style={styles.heroSub}>Une histoire de goût.</Text>
        </View>

        {/* Category filter — sticky */}
        <View style={styles.categories}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catScroll}>
            {CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setActiveCategory(cat.id)}
                style={[styles.catPill, activeCategory === cat.id && styles.catPillActive]}
              >
                <Text style={[styles.catPillText, activeCategory === cat.id && styles.catPillTextActive]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Section label */}
        <View style={styles.sectionLabel}>
          <Eyebrow>{filtered.length} restaurant{filtered.length > 1 ? 's' : ''}</Eyebrow>
        </View>

        {/* Restaurant list */}
        {filtered.map(item => <RestaurantCard key={item.id} item={item} />)}

        <View style={{ height: space[8] }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: space[4], paddingTop: 60, paddingBottom: space[3],
  },
  headerTitle: { fontSize: t.h2, fontWeight: '600', color: colors.fg, marginTop: 2 },
  avatar: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: colors.bg, fontWeight: '700', fontSize: 16 },
  scroll: { paddingTop: 0 },
  hero: { paddingHorizontal: space[4], paddingVertical: space[5] },
  heroSub: { color: colors.fgMute, fontSize: t.body, marginTop: 4, fontStyle: 'italic' },
  categories: { backgroundColor: colors.bg, paddingVertical: space[2] },
  catScroll: { paddingHorizontal: space[4], gap: space[2] },
  catPill: {
    paddingHorizontal: space[4], paddingVertical: space[2],
    borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border,
  },
  catPillActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  catPillText: { color: colors.fgSoft, fontSize: t.bodySm, fontWeight: '500' },
  catPillTextActive: { color: colors.bg },
  sectionLabel: { paddingHorizontal: space[4], paddingTop: space[4], paddingBottom: space[2] },
  card: { marginHorizontal: space[4], marginBottom: space[4], borderRadius: radius.md, overflow: 'hidden', backgroundColor: colors.bgElevated },
  cardImg: { width: '100%', height: 180, position: 'relative' },
  cardGradient: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(14,11,8,0.3)' },
  cardBadge: { position: 'absolute', top: space[3], left: space[3] },
  cardBody: { padding: space[4] },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  cardName: { fontSize: t.h3, fontWeight: '600', color: colors.fg, flex: 1, marginRight: space[2] },
  cardTagline: { color: colors.fgMute, fontSize: t.bodySm, marginBottom: space[2] },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cardMetaText: { color: colors.fgDim, fontSize: t.caption },
  cardDot: { color: colors.fgDim, fontSize: t.caption },
});
