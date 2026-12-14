import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  FenceLineView,
  WATCH_WHYS,
  leafWords,
  logGateWatch,
  useFenceWatch,
  watchHourWords,
  whyWords,
} from '../gate';
import type { LeafState, WatchHour, WatchWhy } from '../gate';
import type { GateStackParamList } from '../navigation/GateNavigator';
import { gateInk } from '../theme/gateInk';

type Props = NativeStackScreenProps<GateStackParamList, 'FenceLog'>;

export function FenceLogScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { gates, hourOnFence } = useFenceWatch();
  const [selectedId, setSelectedId] = useState<string>(gates[0]?.id ?? 'north-lane');
  const [hour, setHour] = useState<WatchHour>('morning');
  const [leaf, setLeaf] = useState<LeafState>('shut');
  const [why, setWhy] = useState<WatchWhy>('night lock');
  const [notice, setNotice] = useState<string | null>(null);

  const selected = gates.find((gate) => gate.id === selectedId) ?? gates[0] ?? null;
  const morning = hourOnFence === 'morning';

  function onLog() {
    if (!selected) {
      setNotice('Choose a named gate first.');
      return;
    }
    const written = logGateWatch(selected.id, hour, leaf, why);
    if (!written) {
      setNotice('That gate is not on this fence.');
      return;
    }
    setNotice(
      `${written.gateName} logged ${watchHourWords(hour).toLowerCase()}: ${leafWords(leaf).toLowerCase()} — ${whyWords(why).toLowerCase()}.`,
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
    >
      <FenceLineView
        gates={gates}
        selectedId={selectedId}
        sky={morning ? gateInk.morningSky : gateInk.eveningSky}
        band={morning ? gateInk.dawnBand : gateInk.duskBand}
      />
      <View style={styles.content}>
        <Text style={styles.count}>
          {gates.filter((gate) => gate.leaf === 'open').length} left open ·{' '}
          {gates.filter((gate) => gate.leaf === 'shut').length} shut
        </Text>
        <Text style={styles.notice}>
          {notice ??
            'Named gates on a fence. Log one at morning or evening as shut or left open, and write why. An open gate is drawn swung out.'}
        </Text>

        <Text style={styles.choiceLabel}>Gate</Text>
        <View style={styles.choices}>
          {gates.map((gate) => {
            const on = gate.id === selectedId;
            return (
              <Pressable
                key={gate.id}
                accessibilityRole="button"
                accessibilityLabel={gate.gateName}
                onPress={() => setSelectedId(gate.id)}
                style={[styles.pick, on ? styles.pickOn : styles.pickOff]}
              >
                <Text style={[styles.pickText, on ? styles.pickTextOn : styles.pickTextOff]}>
                  {gate.gateName}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.choiceLabel}>Time</Text>
        <View style={styles.choices}>
          {(['morning', 'evening'] as const).map((value) => {
            const on = hour === value;
            return (
              <Pressable
                key={value}
                accessibilityRole="button"
                onPress={() => setHour(value)}
                style={[styles.pick, on ? styles.pickOn : styles.pickOff]}
              >
                <Text style={[styles.pickText, on ? styles.pickTextOn : styles.pickTextOff]}>
                  {watchHourWords(value)}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.choiceLabel}>Leaf</Text>
        <View style={styles.choices}>
          {(['shut', 'open'] as const).map((value) => {
            const on = leaf === value;
            return (
              <Pressable
                key={value}
                accessibilityRole="button"
                onPress={() => setLeaf(value)}
                style={[styles.pick, on ? styles.pickOn : styles.pickOff]}
              >
                <Text style={[styles.pickText, on ? styles.pickTextOn : styles.pickTextOff]}>
                  {leafWords(value)}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.choiceLabel}>Why</Text>
        <View style={styles.choices}>
          {WATCH_WHYS.map((value) => {
            const on = why === value;
            return (
              <Pressable
                key={value}
                accessibilityRole="button"
                onPress={() => setWhy(value)}
                style={[styles.pick, on ? styles.pickOn : styles.pickOff]}
              >
                <Text style={[styles.pickText, on ? styles.pickTextOn : styles.pickTextOff]}>
                  {whyWords(value)}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable accessibilityRole="button" onPress={onLog} style={styles.log}>
          <Text style={styles.logLabel}>Log this watch</Text>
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
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: gateInk.field,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  count: {
    color: gateInk.orange,
    fontSize: 16,
    fontWeight: '700',
  },
  notice: {
    color: gateInk.mute,
    fontSize: 15,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 16,
  },
  choiceLabel: {
    color: gateInk.mark,
    fontSize: 13,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    marginBottom: 8,
    marginTop: 8,
  },
  choices: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  pick: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
  },
  pickOn: {
    backgroundColor: gateInk.orange,
    borderColor: gateInk.orange,
  },
  pickOff: {
    backgroundColor: 'transparent',
    borderColor: gateInk.rail,
  },
  pickText: {
    fontSize: 14,
    fontWeight: '600',
  },
  pickTextOn: {
    color: gateInk.field,
  },
  pickTextOff: {
    color: gateInk.mark,
  },
  log: {
    marginTop: 12,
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
    marginTop: 12,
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
