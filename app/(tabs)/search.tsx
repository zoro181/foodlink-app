import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { colors, space, type as t, radius } from '@foodlink/tokens';
import { RESTAURANTS } from '../../src/data';
import { Eyebrow, Rating } from '../../src/components/ui';

const TAGS = ['Mwambé', 'Poulet braisé', 'Saka-saka', 'Burgers', 'Dim sum', 'Ramen', 'Végétarien'];

export default function SearchScreen() {
  const [query, setQuery] = useState('');

  const results = query.length > 1
    ? RESTAURANTS.filter(r =>
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.tagline.toLowerCase().includes(query.toLowerCase()) ||
        r.cuisine.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Eyebrow>Chercher</Eyebrow>
        <TextInput
          style={styles.input}
          placeholder="Plat, restaurant, quartier…"
          placeholderTextColor={colors.fgDim}
          value={query}
          onChangeText={setQuery}
          autoFocus={false}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {query.length < 2 ? (
          <>
            <View style={styles.section}>
              <Eyebrow>Populaire ce soir</Eyebrow>
            </View>
            <View style={styles.tags}>
              {TAGS.map(tag => (
                <TouchableOpacity key={tag} style={styles.tag} onPress={() => setQuery(tag)}>
                  <Text style={styles.tagText}>{tag}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        ) : (
          <>
            <View style={styles.section}>
              <Eyebrow>{results.length} résultat{results.length !== 1 ? 's' : ''}</Eyebrow>
            </View>
            {results.map(r => (
              <TouchableOpacity
                key={r.id}
                style={styles.resultRow}
                onPress={() => router.push(`/restaurant/${r.id}`)}
              >
                <Image source={{ uri: r.photo }} style={styles.resultImg} />
                <View style={styles.resultBody}>
                  <Text style={styles.resultName}>{r.name}</Text>
                  <Text style={styles.resultSub}>{r.tagline}</Text>
                  <Rating value={r.rating} count={r.reviews} />
                </View>
              </TouchableOpacity>
            ))}
            {results.length === 0 && (
              <Text style={styles.empty}>Aucun résultat pour « {query} »</Text>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: space[4], paddingTop: 60, paddingBottom: space[3] },
  input: {
    marginTop: space[3],
    backgroundColor: colors.bgElevated,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xs,
    paddingHorizontal: space[4],
    paddingVertical: space[3],
    color: colors.fg,
    fontSize: t.body,
  },
  scroll: { paddingBottom: space[8] },
  section: { paddingHorizontal: space[4], paddingTop: space[5], paddingBottom: space[3] },
  tags: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: space[4], gap: space[2] },
  tag: {
    paddingHorizontal: space[3], paddingVertical: space[2],
    borderWidth: 1, borderColor: colors.border, borderRadius: radius.pill,
  },
  tagText: { color: colors.fgSoft, fontSize: t.bodySm },
  resultRow: {
    flexDirection: 'row', marginHorizontal: space[4], marginBottom: space[3],
    backgroundColor: colors.bgElevated, borderRadius: radius.md, overflow: 'hidden',
  },
  resultImg: { width: 80, height: 80 },
  resultBody: { flex: 1, padding: space[3], gap: 4 },
  resultName: { color: colors.fg, fontSize: t.body, fontWeight: '600' },
  resultSub: { color: colors.fgMute, fontSize: t.bodySm },
  empty: { color: colors.fgMute, textAlign: 'center', marginTop: space[8], fontSize: t.body },
});
