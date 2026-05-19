import React, { useState } from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity,
  StyleSheet, Dimensions, Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { colors, space, type as t, radius } from '@foodlink/tokens';
import { Eyebrow, Rating, Pill, Price, PrimaryButton } from '../../src/components/ui';
import { RESTAURANTS, DISHES } from '../../src/data';

const { width: W } = Dimensions.get('window');

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const resto = RESTAURANTS.find(r => r.id === id);
  const dishes = DISHES[id] ?? [];
  const [basket, setBasket] = useState<Record<string, number>>({});

  if (!resto) {
    router.back();
    return null;
  }

  const addDish = (dishId: string) => {
    setBasket(prev => ({ ...prev, [dishId]: (prev[dishId] ?? 0) + 1 }));
  };

  const basketCount = Object.values(basket).reduce((a, b) => a + b, 0);

  // Group dishes by section
  const sections = [...new Set(dishes.map(d => d.section))];

  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false} bounces stickyHeaderIndices={[]}>
        {/* Cover */}
        <View style={styles.cover}>
          <Image source={{ uri: resto.photo }} style={StyleSheet.absoluteFillObject} resizeMode="cover" />
          <View style={styles.coverOverlay} />
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backText}>← Retour</Text>
          </TouchableOpacity>
          <View style={styles.coverInfo}>
            <View style={styles.coverRow}>
              {resto.open ? <Pill kind="open">Ouvert</Pill> : <Pill kind="neutral">Fermé</Pill>}
              <Text style={styles.coverCuisine}>{resto.cuisine}</Text>
            </View>
            <Text style={styles.coverName}>{resto.name}</Text>
            <Text style={styles.coverTagline}>{resto.tagline}</Text>
          </View>
        </View>

        {/* Meta strip */}
        <View style={styles.metaStrip}>
          <Rating value={resto.rating} count={resto.reviews} />
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.meta}>{resto.neighborhood}</Text>
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.meta}>{resto.eta}</Text>
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.meta}>{resto.distance}</Text>
        </View>

        {/* Menu */}
        {sections.map(section => (
          <View key={section}>
            <View style={styles.sectionHeader}>
              <Eyebrow>{section}</Eyebrow>
            </View>
            {dishes.filter(d => d.section === section).map(dish => (
              <View key={dish.id} style={styles.dishRow}>
                <View style={styles.dishInfo}>
                  {dish.tag && (
                    <Pill kind={dish.tag === 'Nouveau' ? 'ember' : 'accent'}>{dish.tag}</Pill>
                  )}
                  <Text style={styles.dishName}>{dish.name}</Text>
                  <Text style={styles.dishDesc}>{dish.desc}</Text>
                  <Price amount={dish.price} />
                </View>
                <View style={styles.dishRight}>
                  <Image source={{ uri: dish.photo }} style={styles.dishImg} />
                  <TouchableOpacity
                    style={[styles.addBtn, !!basket[dish.id] && styles.addBtnActive]}
                    onPress={() => addDish(dish.id)}
                  >
                    <Text style={styles.addBtnText}>
                      {basket[dish.id] ? `+${basket[dish.id]}` : '+'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        ))}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Floating basket button */}
      {basketCount > 0 && (
        <View style={styles.basketFab}>
          <PrimaryButton
            onPress={() => Alert.alert('Panier', `${basketCount} article${basketCount > 1 ? 's' : ''} ajouté${basketCount > 1 ? 's' : ''}`)}
            fullWidth
          >
            Voir le panier · {basketCount} article{basketCount > 1 ? 's' : ''}
          </PrimaryButton>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  cover: { width: W, height: 280, position: 'relative' },
  coverOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(14,11,8,0.55)',
  },
  backBtn: { position: 'absolute', top: 52, left: space[4], zIndex: 10 },
  backText: { color: colors.fg, fontSize: t.body, fontWeight: '500' },
  coverInfo: {
    position: 'absolute', bottom: space[5], left: space[4], right: space[4],
  },
  coverRow: { flexDirection: 'row', alignItems: 'center', gap: space[3], marginBottom: space[2] },
  coverCuisine: { color: colors.fgMute, fontSize: t.bodySm, textTransform: 'uppercase', letterSpacing: 1 },
  coverName: { color: colors.fg, fontSize: 32, fontWeight: '700', lineHeight: 36 },
  coverTagline: { color: colors.fgSoft, fontSize: t.body, marginTop: 4 },
  metaStrip: {
    flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap',
    paddingHorizontal: space[4], paddingVertical: space[3],
    borderBottomWidth: 1, borderBottomColor: colors.border,
    gap: 4,
  },
  meta: { color: colors.fgMute, fontSize: t.bodySm },
  metaDot: { color: colors.fgDim, fontSize: t.bodySm },
  sectionHeader: { paddingHorizontal: space[4], paddingTop: space[5], paddingBottom: space[2] },
  dishRow: {
    flexDirection: 'row', alignItems: 'flex-start',
    paddingHorizontal: space[4], paddingVertical: space[4],
    borderBottomWidth: 1, borderBottomColor: colors.borderFaint,
    gap: space[3],
  },
  dishInfo: { flex: 1, gap: space[1] },
  dishName: { color: colors.fg, fontSize: t.body, fontWeight: '600' },
  dishDesc: { color: colors.fgMute, fontSize: t.bodySm },
  dishRight: { alignItems: 'center', gap: space[2] },
  dishImg: { width: 80, height: 80, borderRadius: radius.sm },
  addBtn: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: colors.bgElevated, borderWidth: 1, borderColor: colors.accent,
    alignItems: 'center', justifyContent: 'center',
  },
  addBtnActive: { backgroundColor: colors.accent },
  addBtnText: { color: colors.fg, fontSize: 18, fontWeight: '600', lineHeight: 22 },
  basketFab: {
    position: 'absolute', bottom: 24, left: space[4], right: space[4],
  },
});
