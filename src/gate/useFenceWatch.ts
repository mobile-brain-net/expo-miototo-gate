import { useSyncExternalStore } from 'react';

import { getFenceSnapshot, subscribeFenceWatch } from './fenceWatch';
import type { FenceWatch, GateWatchRow, NamedGate, WatchHour } from './gateKinds';

export function useFenceWatch(): {
  ready: boolean;
  gates: readonly NamedGate[];
  hourOnFence: WatchHour;
  rows: readonly GateWatchRow[];
  watch: FenceWatch;
} {
  const snapshot = useSyncExternalStore(subscribeFenceWatch, getFenceSnapshot, getFenceSnapshot);
  return {
    ready: snapshot.ready,
    gates: snapshot.watch.gates,
    hourOnFence: snapshot.watch.hourOnFence,
    rows: snapshot.watch.rows,
    watch: snapshot.watch,
  };
}
