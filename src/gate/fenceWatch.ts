import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  seedFenceWatch,
  seedNamedGates,
  type FenceWatch,
  type GateWatchRow,
  type LeafState,
  type NamedGate,
  type WatchHour,
  type WatchWhy,
} from './gateKinds';

const STORAGE_KEY = 'miototo.gate.fence.watch.v1';

type FenceSnapshot = {
  ready: boolean;
  watch: FenceWatch;
};

type Listener = () => void;

let watch: FenceWatch = seedFenceWatch();
let ready = false;
let snapshot: FenceSnapshot = { ready, watch };
const listeners = new Set<Listener>();
let hydratePromise: Promise<void> | null = null;
let writeChain: Promise<void> = Promise.resolve();

function commit(next: FenceWatch, isReady: boolean) {
  watch = next;
  ready = isReady;
  snapshot = { ready, watch };
  listeners.forEach((listener) => listener());
}

function persist() {
  const payload = JSON.stringify(watch);
  writeChain = writeChain
    .then(() => AsyncStorage.setItem(STORAGE_KEY, payload))
    .then(() => undefined)
    .catch(() => undefined);
}

function makeRowId(): string {
  return `watch-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

function normalizeLeaf(value: unknown): LeafState {
  return value === 'open' ? 'open' : 'shut';
}

function normalizeHour(value: unknown): WatchHour {
  return value === 'morning' ? 'morning' : 'evening';
}

function normalizeWhy(value: unknown): WatchWhy | null {
  if (
    value === 'stock through' ||
    value === 'storm brace' ||
    value === 'repair' ||
    value === 'night lock' ||
    value === 'walk' ||
    value === 'feed run'
  ) {
    return value;
  }
  return null;
}

function normalizeGate(entry: unknown, fallback: NamedGate): NamedGate {
  if (!entry || typeof entry !== 'object') {
    return fallback;
  }
  const row = entry as Partial<NamedGate>;
  const lastWhy = normalizeWhy(row.lastWhy);
  const lastWatch =
    row.lastWatch === 'morning' || row.lastWatch === 'evening' ? row.lastWatch : null;
  return {
    ...fallback,
    leaf: normalizeLeaf(row.leaf),
    lastWatch,
    lastWhy,
  };
}

function normalizeWatch(value: unknown): FenceWatch {
  const seeded = seedFenceWatch();
  if (!value || typeof value !== 'object') {
    return seeded;
  }
  const raw = value as Partial<FenceWatch>;
  const gates = seedNamedGates().map((fallback) => {
    const found = Array.isArray(raw.gates)
      ? raw.gates.find((item) => item && typeof item === 'object' && (item as NamedGate).id === fallback.id)
      : undefined;
    return normalizeGate(found, fallback);
  });

  const rows: GateWatchRow[] = [];
  if (Array.isArray(raw.rows)) {
    for (const entry of raw.rows) {
      if (!entry || typeof entry !== 'object') {
        continue;
      }
      const row = entry as Partial<GateWatchRow>;
      const why = normalizeWhy(row.why);
      if (
        typeof row.id !== 'string' ||
        typeof row.gateId !== 'string' ||
        typeof row.gateName !== 'string' ||
        typeof row.at !== 'string' ||
        why == null
      ) {
        continue;
      }
      if (row.watch !== 'morning' && row.watch !== 'evening') {
        continue;
      }
      rows.push({
        id: row.id,
        gateId: row.gateId,
        gateName: row.gateName,
        watch: row.watch,
        leaf: normalizeLeaf(row.leaf),
        why,
        at: row.at,
      });
    }
  }

  return {
    gates,
    hourOnFence: normalizeHour(raw.hourOnFence),
    rows,
  };
}

export function subscribeFenceWatch(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getFenceSnapshot(): FenceSnapshot {
  return snapshot;
}

export function hydrateFenceWatch(): Promise<void> {
  if (!hydratePromise) {
    hydratePromise = loadFenceWatch();
  }
  return hydratePromise;
}

async function loadFenceWatch(): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      commit(seedFenceWatch(), true);
      persist();
      return;
    }
    commit(normalizeWatch(JSON.parse(raw) as unknown), true);
  } catch {
    commit(seedFenceWatch(), true);
  }
}

/** Log one named gate at morning or evening as shut or left open, with why. */
export function writeGateWatch(
  gateId: string,
  hour: WatchHour,
  leaf: LeafState,
  why: WatchWhy,
): NamedGate | null {
  const gate = watch.gates.find((row) => row.id === gateId);
  if (!gate) {
    return null;
  }
  const nextGate: NamedGate = {
    ...gate,
    leaf,
    lastWatch: hour,
    lastWhy: why,
  };
  const row: GateWatchRow = {
    id: makeRowId(),
    gateId: gate.id,
    gateName: gate.gateName,
    watch: hour,
    leaf,
    why,
    at: new Date().toISOString(),
  };
  commit(
    {
      gates: watch.gates.map((item) => (item.id === gateId ? nextGate : item)),
      hourOnFence: hour,
      rows: [row, ...watch.rows],
    },
    ready,
  );
  persist();
  return nextGate;
}

export function setHourOnFence(hour: WatchHour): void {
  if (watch.hourOnFence === hour) {
    return;
  }
  commit({ ...watch, hourOnFence: hour }, ready);
  persist();
}
