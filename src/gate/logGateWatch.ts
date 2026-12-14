import { writeGateWatch } from './fenceWatch';
import type { LeafState, NamedGate, WatchHour, WatchWhy } from './gateKinds';

export function logGateWatch(
  gateId: string,
  hour: WatchHour,
  leaf: LeafState,
  why: WatchWhy,
): NamedGate | null {
  return writeGateWatch(gateId, hour, leaf, why);
}
