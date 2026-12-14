import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { leafWords, useFenceWatch, watchHourWords, whyWords } from '../gate';
import type { GateStackParamList } from '../navigation/GateNavigator';
import { gateInk } from '../theme/gateInk';

type Props = NativeStackScreenProps<GateStackParamList, 'GateList'>;

export function GateListScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { gates } = useFenceWatch();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28, paddingHorizontal: 20, paddingTop: 12 }}
    >
      <Text style={styles.lead}>
        Gate, time, and reason. Five named gates. You do not add another.
      </Text>
      {gates.map((gate) => (
        <View key={gate.id} style={styles.row}>
          <Text style={styles.name}>{gate.gateName}</Text>
          <Text style={styles.meta}>
            {gate.lastWatch ? watchHourWords(gate.lastWatch) : 'No watch yet'} · {leafWords(gate.leaf)}
          </Text>
          <Text style={styles.why}>{gate.lastWhy ? whyWords(gate.lastWhy) : 'No reason yet'}</Text>
        </View>
      ))}
      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.navigate('HourFence')}
        style={styles.link}
      >
        <Text style={styles.linkLabel}>Open fence at that time</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.navigate('GateRecord')}
        style={styles.record}
      >
        <Text style={styles.recordLabel}>Open gate log</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: gateInk.field,
  },
  lead: {
    color: gateInk.orange,
    fontSize: 15,
    lineHeight: 21,
    marginBottom: 16,
  },
  row: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,106,0,0.35)',
    paddingVertical: 14,
  },
  name: {
    color: gateInk.mark,
    fontSize: 20,
    fontWeight: '700',
  },
  meta: {
    color: gateInk.mute,
    fontSize: 14,
    marginTop: 4,
  },
  why: {
    color: gateInk.orange,
    fontSize: 15,
    marginTop: 4,
  },
  link: {
    marginTop: 16,
    paddingVertical: 10,
  },
  linkLabel: {
    color: gateInk.orange,
    fontSize: 16,
    fontWeight: '700',
  },
  record: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: gateInk.orange,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  recordLabel: {
    color: gateInk.orange,
    fontSize: 16,
    fontWeight: '700',
  },
});
