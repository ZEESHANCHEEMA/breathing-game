import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, FEATURE_COSTS, spacing, borderRadius } from '@/src/config/theme';
import { useAppState } from '@/src/hooks/useAppState';
import { PRACTICES } from '@/src/data/practices';
import { formatDuration, getCurrentStreak, getTodaySeconds } from '@/src/utils/streak';

export default function HomeScreen() {
  const { credits, sessions } = useAppState();
  const streak = getCurrentStreak(sessions);
  const todaySeconds = getTodaySeconds(sessions);

  return (
    <LinearGradient colors={[colors.bg, '#14102A']} style={styles.flex}>
      <SafeAreaView style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.kicker}>Breathing Game</Text>
          <Text style={styles.title}>Find a slower rhythm.</Text>
          <Text style={styles.subtitle}>
            Guided breathing practices. Track sessions, streaks, stress compass,
            and journal entries.
          </Text>

          <View style={styles.statsRow}>
            <Stat label="Credits" value={String(credits)} />
            <Stat label="Streak" value={`${streak}d`} />
            <Stat label="Today" value={formatDuration(todaySeconds)} />
          </View>

          <Text style={styles.section}>Choose a practice</Text>
          {PRACTICES.map((practice) => (
            <Pressable
              key={practice.id}
              style={({ pressed }) => [styles.card, pressed && styles.pressed]}
              onPress={() =>
                router.push({
                  pathname: '/session',
                  params: { practiceId: String(practice.id) },
                })
              }
            >
              <View style={styles.cardTop}>
                <Text style={styles.cardTitle}>{practice.name}</Text>
                <Text style={styles.cost}>
                  {FEATURE_COSTS.BREATHING_EXERCISE} cr
                </Text>
              </View>
              <Text style={styles.cardBody}>{practice.description}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: 40 },
  kicker: {
    color: colors.purple,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '700',
    marginTop: spacing.sm,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 22,
    marginTop: 10,
  },
  statsRow: { flexDirection: 'row', gap: 10, marginTop: spacing.lg },
  stat: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: 14,
  },
  statValue: { color: colors.text, fontSize: 20, fontWeight: '700' },
  statLabel: { color: colors.muted, marginTop: 4, fontSize: 12 },
  section: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 28,
    marginBottom: 12,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2A3560',
  },
  pressed: { opacity: 0.85 },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: { color: colors.text, fontSize: 18, fontWeight: '700' },
  cost: { color: colors.blue, fontWeight: '700' },
  cardBody: { color: colors.muted, marginTop: spacing.sm, lineHeight: 20 },
});
