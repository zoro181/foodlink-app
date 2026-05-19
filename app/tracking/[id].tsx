import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { colors, space, type as t, radius } from '@foodlink/tokens';
import { Eyebrow } from '../../src/components/ui';

const STEPS = [
  { id: 'confirmed', label: 'Commande confirmée',    done: true  },
  { id: 'prep',      label: 'En préparation',        done: true  },
  { id: 'ready',     label: 'Prête · livreur en route', done: true  },
  { id: 'delivery',  label: 'En chemin vers toi',    done: false },
  { id: 'arrived',   label: 'Livré',                 done: false },
];

export default function TrackingScreen() {
  const [eta, setEta] = useState(18);

  useEffect(() => {
    const t = setInterval(() => setEta(prev => Math.max(0, prev - 1)), 60_000);
    return () => clearInterval(t);
  }, []);

  const currentStep = STEPS.findLast(s => s.done) ?? STEPS[0];

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Retour</Text>
        </TouchableOpacity>
        <Eyebrow>Suivi de commande</Eyebrow>
      </View>

      {/* ETA */}
      <View style={styles.etaCard}>
        <Text style={styles.etaNum}>{eta}</Text>
        <Text style={styles.etaUnit}>minutes</Text>
        <Text style={styles.etaLabel}>Livraison estimée · {currentStep.label.toLowerCase()}</Text>
      </View>

      {/* Steps */}
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.steps}>
          {STEPS.map((step, i) => (
            <View key={step.id} style={styles.stepRow}>
              <View style={styles.stepLeft}>
                <View style={[
                  styles.stepDot,
                  step.done && styles.stepDotDone,
                  step.id === currentStep.id && styles.stepDotCurrent,
                ]} />
                {i < STEPS.length - 1 && (
                  <View style={[styles.stepLine, step.done && styles.stepLineDone]} />
                )}
              </View>
              <Text style={[styles.stepLabel, step.done && styles.stepLabelDone]}>
                {step.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Driver info */}
        <View style={styles.driverCard}>
          <View style={styles.driverAvatar}>
            <Text style={styles.driverAvatarText}>P</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.driverName}>Pascal M.</Text>
            <Text style={styles.driverSub}>Livreur · Brazzaville Centre</Text>
          </View>
          <TouchableOpacity style={styles.callBtn}>
            <Text style={styles.callBtnText}>Appeler</Text>
          </TouchableOpacity>
        </View>

        {/* Order summary */}
        <View style={styles.orderCard}>
          <Eyebrow>Ta commande</Eyebrow>
          {[
            { name: 'Mwambé au poulet', resto: 'Chez Mama Léa', price: 3500 },
            { name: 'Saka-saka & poisson fumé', resto: 'Chez Mama Léa', price: 3200 },
            { name: 'Smash burger maison ×2', resto: 'Le Comptoir', price: 5600 },
          ].map((item, i) => (
            <View key={i} style={styles.orderRow}>
              <View>
                <Text style={styles.orderName}>{item.name}</Text>
                <Text style={styles.orderResto}>{item.resto}</Text>
              </View>
              <Text style={styles.orderPrice}>{item.price.toLocaleString('fr-FR')} FCFA</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: space[4], paddingTop: 52, paddingBottom: space[3], gap: space[2] },
  back: { color: colors.fgSoft, fontSize: t.body },
  etaCard: {
    margin: space[4], padding: space[6], backgroundColor: colors.bgWarm,
    borderWidth: 1, borderColor: colors.borderAccent, borderRadius: radius.md,
    alignItems: 'center',
  },
  etaNum: { fontFamily: 'Courier New', fontSize: 80, fontWeight: '600', color: colors.fg, lineHeight: 86 },
  etaUnit: { color: colors.accent, fontSize: t.body, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 2 },
  etaLabel: { color: colors.fgMute, fontSize: t.bodySm, marginTop: space[2], textAlign: 'center' },
  scroll: { paddingBottom: space[8] },
  steps: { paddingHorizontal: space[4], paddingVertical: space[4] },
  stepRow: { flexDirection: 'row', gap: space[3], minHeight: 48 },
  stepLeft: { alignItems: 'center', width: 20 },
  stepDot: {
    width: 14, height: 14, borderRadius: 7,
    backgroundColor: colors.bgElevated,
    borderWidth: 1, borderColor: colors.fgDim,
  },
  stepDotDone: { backgroundColor: colors.success, borderColor: colors.success },
  stepDotCurrent: { backgroundColor: colors.accent, borderColor: colors.accent },
  stepLine: { flex: 1, width: 1, backgroundColor: colors.border, marginVertical: 3 },
  stepLineDone: { backgroundColor: colors.success },
  stepLabel: { flex: 1, color: colors.fgDim, fontSize: t.body, paddingBottom: space[3] },
  stepLabelDone: { color: colors.fg },
  driverCard: {
    flexDirection: 'row', alignItems: 'center', gap: space[3],
    marginHorizontal: space[4], padding: space[4],
    backgroundColor: colors.bgElevated, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border, marginBottom: space[4],
  },
  driverAvatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center',
  },
  driverAvatarText: { color: colors.bg, fontWeight: '700', fontSize: 20 },
  driverName: { color: colors.fg, fontWeight: '600', fontSize: t.body },
  driverSub: { color: colors.fgMute, fontSize: t.bodySm },
  callBtn: {
    paddingHorizontal: space[4], paddingVertical: space[2],
    borderWidth: 1, borderColor: colors.accent, borderRadius: radius.pill,
  },
  callBtnText: { color: colors.accent, fontSize: t.bodySm, fontWeight: '600' },
  orderCard: {
    marginHorizontal: space[4], padding: space[4],
    backgroundColor: colors.bgElevated, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border, gap: space[3],
  },
  orderRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: space[2], borderBottomWidth: 1, borderBottomColor: colors.borderFaint,
  },
  orderName: { color: colors.fg, fontSize: t.body },
  orderResto: { color: colors.fgMute, fontSize: t.caption, marginTop: 2 },
  orderPrice: { fontFamily: 'Courier New', color: colors.fg, fontSize: t.body },
});
