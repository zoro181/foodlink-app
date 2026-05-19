import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Alert,
} from 'react-native';
import { colors, space, type as t, radius } from '@foodlink/tokens';
import { Eyebrow, Divider, PrimaryButton, Price } from '../../src/components/ui';
import type { BasketItem } from '../../src/data';

const INITIAL_BASKET: BasketItem[] = [
  { restoId: 'mama-lea', restoName: 'Chez Mama Léa', dish: { id: 'd1', name: 'Mwambé au poulet', desc: 'Poulet sauce arachide, foufou de manioc', price: 3500, section: 'Plats signature', photo: '' }, qty: 1 },
  { restoId: 'mama-lea', restoName: 'Chez Mama Léa', dish: { id: 'd2', name: 'Saka-saka & poisson fumé', desc: 'Feuilles de manioc pilées, maquereau fumé', price: 3200, section: 'Plats signature', photo: '' }, qty: 1 },
  { restoId: 'comptoir',  restoName: 'Le Comptoir',  dish: { id: 'b1', name: 'Smash burger maison', desc: 'Double smash, cheddar, pickles maison', price: 2800, section: 'Burgers', photo: '' }, qty: 2 },
];

const PAYMENT_OPTIONS = [
  { id: 'airtel', label: 'Airtel Money' },
  { id: 'mtn',   label: 'MTN Mobile Money' },
  { id: 'cash',  label: 'Cash à la livraison' },
];

export default function BasketScreen() {
  const [items, setItems] = useState<BasketItem[]>(INITIAL_BASKET);
  const [payment, setPayment] = useState('airtel');

  const updateQty = (restoId: string, dishId: string, delta: number) => {
    setItems(prev =>
      prev.flatMap(item => {
        if (item.restoId !== restoId || item.dish.id !== dishId) return [item];
        const newQty = item.qty + delta;
        return newQty > 0 ? [{ ...item, qty: newQty }] : [];
      })
    );
  };

  // Group by restaurant
  const grouped = items.reduce<Record<string, BasketItem[]>>((acc, item) => {
    if (!acc[item.restoId]) acc[item.restoId] = [];
    acc[item.restoId].push(item);
    return acc;
  }, {});

  const subtotal = items.reduce((s, i) => s + i.dish.price * i.qty, 0);
  const delivery = 1000;
  const total = subtotal + delivery;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Panier</Text>
        {items.length > 0 && (
          <TouchableOpacity onPress={() => setItems([])}>
            <Text style={styles.clear}>Vider</Text>
          </TouchableOpacity>
        )}
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Ton panier est vide.</Text>
          <Text style={styles.emptySub}>Ajoute des plats depuis un restaurant.</Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {Object.entries(grouped).map(([restoId, restoItems]) => (
            <View key={restoId} style={styles.group}>
              <Eyebrow>{restoItems[0].restoName}</Eyebrow>
              {restoItems.map(item => (
                <View key={item.dish.id} style={styles.row}>
                  <View style={styles.rowInfo}>
                    <Text style={styles.rowName}>{item.dish.name}</Text>
                    <Price amount={item.dish.price * item.qty} />
                  </View>
                  <View style={styles.qtyRow}>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(restoId, item.dish.id, -1)}>
                      <Text style={styles.qtyText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.qtyNum}>{item.qty}</Text>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQty(restoId, item.dish.id, 1)}>
                      <Text style={styles.qtyText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          ))}

          <Divider />

          {/* Payment */}
          <View style={styles.paySection}>
            <Eyebrow>Paiement</Eyebrow>
            {PAYMENT_OPTIONS.map(opt => (
              <TouchableOpacity
                key={opt.id}
                style={[styles.payOption, payment === opt.id && styles.payOptionActive]}
                onPress={() => setPayment(opt.id)}
              >
                <View style={[styles.radio, payment === opt.id && styles.radioActive]} />
                <Text style={styles.payLabel}>{opt.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Divider />

          {/* Summary */}
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Sous-total</Text>
              <Price amount={subtotal} />
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Livraison</Text>
              <Price amount={delivery} />
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Price amount={total} size={18} />
            </View>
          </View>

          <View style={styles.cta}>
            <PrimaryButton onPress={() => Alert.alert('Commande envoyée', 'Tu recevras une confirmation.')} fullWidth>
              Commander · {total.toLocaleString('fr-FR')} FCFA
            </PrimaryButton>
          </View>

          <View style={{ height: space[8] }} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: space[4], paddingTop: 60, paddingBottom: space[4],
  },
  title: { fontSize: 28, fontWeight: '600', color: colors.fg },
  clear: { color: colors.ember, fontSize: t.bodySm },
  scroll: { paddingBottom: space[8] },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: space[2] },
  emptyTitle: { color: colors.fg, fontSize: t.h3, fontWeight: '600' },
  emptySub: { color: colors.fgMute, fontSize: t.body },
  group: { paddingHorizontal: space[4], paddingTop: space[5], gap: space[3] },
  row: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: space[3], borderBottomWidth: 1, borderBottomColor: colors.borderFaint,
  },
  rowInfo: { flex: 1, gap: 4 },
  rowName: { color: colors.fg, fontSize: t.body, fontWeight: '500' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  qtyBtn: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: colors.bgElevated, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: colors.border,
  },
  qtyText: { color: colors.fg, fontSize: 16, lineHeight: 20 },
  qtyNum: { color: colors.fg, fontWeight: '600', width: 20, textAlign: 'center' },
  paySection: { paddingHorizontal: space[4], gap: space[3], paddingTop: space[2] },
  payOption: {
    flexDirection: 'row', alignItems: 'center', gap: space[3],
    padding: space[3], borderRadius: radius.xs,
    borderWidth: 1, borderColor: colors.border,
  },
  payOptionActive: { borderColor: colors.accent, backgroundColor: colors.bgWarm },
  radio: {
    width: 18, height: 18, borderRadius: 9,
    borderWidth: 1, borderColor: colors.fgMute,
  },
  radioActive: { borderColor: colors.accent, backgroundColor: colors.accent },
  payLabel: { color: colors.fg, fontSize: t.body },
  summary: { paddingHorizontal: space[4], gap: space[2], paddingTop: space[2] },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryLabel: { color: colors.fgMute, fontSize: t.body },
  totalRow: { marginTop: space[2] },
  totalLabel: { color: colors.fg, fontSize: t.h3, fontWeight: '600' },
  cta: { paddingHorizontal: space[4], paddingTop: space[5] },
});
