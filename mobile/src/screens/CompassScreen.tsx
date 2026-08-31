import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing, borderRadius } from '@/src/config/theme';
import { useAppState } from '@/src/hooks/useAppState';
import {
  STRESS_COMPASS_CATEGORIES,
  STRESS_COMPASS_CATEGORY_LABELS,
} from '@/src/data/compass';

const TODAY = 1;

export default function CompassScreen() {
  const { compass, saveCompass } = useAppState();

  return (
    <SafeAreaView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Stress Compass</Text>
        <Text style={styles.subtitle}>
          Rate today from 1 (calm) to 5 (high stress) across the 10 life areas.
        </Text>
        {STRESS_COMPASS_CATEGORIES.map((category) => {
          const current =
            compass.find(
              (entry) => entry.category === category && entry.day === TODAY,
            )?.intensity ?? 0;
          return (
            <View key={category} style={styles.card}>
              <Text style={styles.label}>
                {STRESS_COMPASS_CATEGORY_LABELS[category]}
              </Text>
              <View style={styles.row}>
                {[1, 2, 3, 4, 5].map((value) => (
                  <Pressable
                    key={value}
                    onPress={() =>
                      saveCompass({ category, intensity: value, day: TODAY })
                    }
                    style={[
                      styles.chip,
                      current === value && styles.chipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        current === value && styles.chipTextActive,
                      ]}
                    >
                      {value}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: 40 },
  title: { color: colors.text, fontSize: 28, fontWeight: '700' },
  subtitle: {
    color: colors.muted,
    marginTop: spacing.sm,
    marginBottom: 20,
    lineHeight: 22,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: 14,
    marginBottom: 10,
  },
  label: { color: colors.text, fontWeight: '600', marginBottom: 10 },
  row: { flexDirection: 'row', gap: spacing.sm },
  chip: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    backgroundColor: '#243056',
  },
  chipActive: { backgroundColor: colors.purple },
  chipText: { color: colors.muted, fontWeight: '700' },
  chipTextActive: { color: colors.white },
});
