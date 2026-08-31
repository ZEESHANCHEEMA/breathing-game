import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing, borderRadius } from '@/src/config/theme';
import { useAppState } from '@/src/hooks/useAppState';

export default function JournalScreen() {
  const { journal, addJournal } = useAppState();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  async function submit() {
    if (!title.trim() || !content.trim()) return;
    await addJournal({ title: title.trim(), content: content.trim() });
    setTitle('');
    setContent('');
  }

  return (
    <SafeAreaView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Journal</Text>
        <TextInput
          placeholder="Title"
          placeholderTextColor={colors.muted}
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />
        <TextInput
          placeholder="What is present for you right now?"
          placeholderTextColor={colors.muted}
          value={content}
          onChangeText={setContent}
          style={[styles.input, styles.area]}
          multiline
        />
        <Pressable style={styles.button} onPress={submit}>
          <Text style={styles.buttonText}>Save entry</Text>
        </Pressable>

        {journal.map((entry) => (
          <View key={entry.id} style={styles.card}>
            <Text style={styles.cardTitle}>{entry.title}</Text>
            <Text style={styles.cardMeta}>
              {new Date(entry.createdAt).toLocaleString()}
            </Text>
            <Text style={styles.cardBody}>{entry.content}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: 40 },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  input: {
    backgroundColor: colors.card,
    color: colors.text,
    borderRadius: borderRadius.md,
    padding: 14,
    marginBottom: 10,
  },
  area: { minHeight: 110, textAlignVertical: 'top' },
  button: {
    backgroundColor: colors.green,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  buttonText: { color: colors.white, fontWeight: '700', fontSize: 16 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  cardTitle: { color: colors.text, fontWeight: '700', fontSize: 16 },
  cardMeta: { color: colors.muted, marginTop: 4, fontSize: 12 },
  cardBody: { color: colors.muted, marginTop: spacing.sm, lineHeight: 20 },
});
