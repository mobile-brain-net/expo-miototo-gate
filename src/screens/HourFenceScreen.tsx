import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HourFenceView, setHourOnFence, useFenceWatch, watchHourWords } from '../gate';
import type { GateStackParamList } from '../navigation/GateNavigator';
import { gateInk } from '../theme/gateInk';

type Props = NativeStackScreenProps<GateStackParamList, 'HourFence'>;

export function HourFenceScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { gates, hourOnFence } = useFenceWatch();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
    >
      <HourFenceView gates={gates} hourOnFence={hourOnFence} />
      <Text style={styles.title}>{watchHourWords(hourOnFence)} on the fence</Text>
      <Text style={styles.lead}>
        The same named gates, drawn at this hour. Morning lifts the sky. Evening drops it and keeps the
        orange band. Open leaves stay swung out. This is not a pot row.
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => setHourOnFence(hourOnFence === 'morning' ? 'evening' : 'morning')}
        style={styles.log}
      >
        <Text style={styles.logLabel}>
          Draw {hourOnFence === 'morning' ? 'evening' : 'morning'} instead
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.navigate('GateList')}
        style={styles.link}
      >
        <Text style={styles.linkLabel}>Open gates list</Text>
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
  title: {
    color: gateInk.mark,
    fontSize: 22,
    fontWeight: '800',
    paddingHorizontal: 20,
    marginTop: 14,
  },
  lead: {
    color: gateInk.mute,
    fontSize: 15,
    lineHeight: 21,
    paddingHorizontal: 20,
    marginTop: 8,
  },
  log: {
    marginHorizontal: 20,
    marginTop: 16,
    backgroundColor: gateInk.orange,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  logLabel: {
    color: gateInk.field,
    fontSize: 16,
    fontWeight: '800',
  },
  link: {
    marginHorizontal: 20,
    marginTop: 12,
    paddingVertical: 10,
  },
  linkLabel: {
    color: gateInk.orange,
    fontSize: 16,
    fontWeight: '700',
  },
  record: {
    marginHorizontal: 20,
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
