import { Tabs } from 'expo-router';
import { Platform, Text, View } from 'react-native';
import { colors, space, type as typeScale } from '@foodlink/tokens';

type TabIconProps = { focused: boolean; label: string; symbol: string };
const TabIcon = ({ focused, label, symbol }: TabIconProps) => (
  <View style={{ alignItems: 'center', gap: 3, paddingTop: 4 }}>
    <Text style={{ fontSize: 20, color: focused ? colors.accent : colors.fgMute }}>{symbol}</Text>
    <Text style={{
      fontSize: typeScale.micro,
      fontWeight: '500',
      letterSpacing: 0.5,
      color: focused ? colors.accent : colors.fgMute,
    }}>{label}</Text>
  </View>
);

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(14, 11, 8, 0.92)',
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingTop: space[2],
          paddingBottom: Platform.OS === 'ios' ? 28 : space[2],
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} label="Découvrir" symbol="⌂" /> }}
      />
      <Tabs.Screen
        name="search"
        options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} label="Chercher" symbol="◎" /> }}
      />
      <Tabs.Screen
        name="basket"
        options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} label="Panier" symbol="⊡" /> }}
      />
      <Tabs.Screen
        name="loyalty"
        options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} label="Moninga" symbol="✦" /> }}
      />
    </Tabs>
  );
}
