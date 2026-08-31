import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing, borderRadius } from '@/src/config/theme';
import { useAppState } from '@/src/hooks/useAppState';
import { getPractice } from '@/src/data/practices';
import {
  formatDuration,
  getCurrentStreak,
  getTodaySeconds,
  getTotalSeconds,
} from '@/src/utils/streak';

export default function ProgressScreen() {
  const { sessions } = useAppState();
  const streak = getCurrentStreak(sessions);
  const today = getTodaySeconds(sessions);
  const total = getTotalSeconds(sessions);

  return (
    <SafeAreaView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Progress</Text>
        <View style={styles.statsRow}>
          <Stat label="Streak" value={`${streak} days`} />
          <Stat label="Today" value={formatDuration(today)} />
          <Stat label="Total" value={formatDuration(total)} />
        </View>
        <Text style={styles.section}>Practice sessions</Text>
        {sessions.length === 0 ? (
          <Text style={styles.empty}>
            Finish a breathing session to see it here.
          </Text>
        ) : (
          sessions.map((session) => (
            <View key={session.id} style={styles.row}>
              <View>
                <Text style={styles.rowTitle}>
                  {getPractice(session.practiceId ?? 1).name}
                </Text>
                <Text style={styles.rowMeta}>
                  {new Date(session.createdAt).toLocaleString()}
                </Text>
              </View>
              <Text style={styles.rowValue}>
                {formatDuration(session.duration)}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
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
  flex: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: 40 },
  title: { color: colors.text, fontSize: 28, fontWeight: '700' },
  statsRow: { flexDirection: 'row', gap: 10, marginTop: 20 },
  stat: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: 12,
  },
  statValue: { color: colors.text, fontWeight: '700' },
  statLabel: { color: colors.muted, marginTop: 4, fontSize: 12 },
  section: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 28,
    marginBottom: 12,
  },
  empty: { color: colors.muted, lineHeight: 22 },
  row: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowTitle: { color: colors.text, fontWeight: '600' },
  rowMeta: { color: colors.muted, marginTop: 4, fontSize: 12 },
  rowValue: { color: colors.blue, fontWeight: '700' },
});
