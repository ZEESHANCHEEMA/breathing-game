import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, FEATURE_COSTS } from '@/src/config/theme';
import { useAppState } from '@/src/hooks/useAppState';
import { PHASE_LABELS, getPractice } from '@/src/data/practices';

export default function SessionScreen() {
  const { practiceId } = useLocalSearchParams<{ practiceId?: string }>();
  const practice = getPractice(Number(practiceId || 1));
  const { completeSession, credits } = useAppState();

  const [phaseIndex, setPhaseIndex] = useState(0);
  const [phaseLeft, setPhaseLeft] = useState(practice.phases[0].seconds);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(true);
  const startedAt = useRef(Date.now());
  const scale = useSharedValue(0.85);

  const phase = practice.phases[phaseIndex];

  useEffect(() => {
    const target =
      phase.type === 'inhale' ? 1.45 : phase.type === 'exhale' ? 0.82 : 1.12;
    scale.value = withTiming(target, {
      duration: phase.seconds * 1000,
      easing: Easing.inOut(Easing.ease),
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => undefined);
  }, [phase, phaseIndex, scale]);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAt.current) / 1000));
      setPhaseLeft((left) => {
        if (left > 1) return left - 1;
        setPhaseIndex((index) => {
          const next = (index + 1) % practice.phases.length;
          setPhaseLeft(practice.phases[next].seconds);
          return next;
        });
        return 0;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [practice.phases, running]);

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  async function finish() {
    setRunning(false);
    const duration = Math.max(1, Math.floor((Date.now() - startedAt.current) / 1000));
    const result = await completeSession({
      practiceId: practice.id,
      duration,
    });
    if (!result.ok) {
      Alert.alert('Not enough credits', result.message);
      router.back();
      return;
    }
    Alert.alert(
      'Session saved',
      `${practice.name} · ${duration}s · −${FEATURE_COSTS.BREATHING_EXERCISE} credits`,
      [{ text: 'Done', onPress: () => router.back() }],
    );
  }

  return (
    <LinearGradient colors={['#0B1020', '#1A1040']} style={styles.flex}>
      <SafeAreaView style={styles.flex}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.link}>Close</Text>
          </Pressable>
          <Text style={styles.credits}>{credits} credits</Text>
        </View>

        <View style={styles.center}>
          <Text style={styles.practice}>{practice.name}</Text>
          <Animated.View style={[styles.circle, circleStyle]}>
            <Text style={styles.phase}>{PHASE_LABELS[phase.type]}</Text>
            <Text style={styles.count}>{phaseLeft}</Text>
          </Animated.View>
          <Text style={styles.elapsed}>{elapsed}s</Text>
        </View>

        <Pressable style={styles.finish} onPress={finish}>
          <Text style={styles.finishText}>Finish & save</Text>
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  link: { color: colors.blue, fontSize: 16, fontWeight: '600' },
  credits: { color: colors.muted },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  practice: { color: colors.muted, marginBottom: 28, fontSize: 16 },
  circle: {
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phase: { color: colors.white, fontSize: 22, fontWeight: '600' },
  count: { color: colors.white, fontSize: 64, fontWeight: '700' },
  elapsed: { color: colors.muted, marginTop: 28, fontSize: 16 },
  finish: {
    margin: 24,
    backgroundColor: colors.blue,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  finishText: { color: colors.white, fontSize: 17, fontWeight: '700' },
});
