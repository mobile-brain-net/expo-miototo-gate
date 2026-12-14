export type WatchHour = 'morning' | 'evening';

export type LeafState = 'shut' | 'open';

export type HingeSide = 'left' | 'right';

export type WatchWhy =
  | 'stock through'
  | 'storm brace'
  | 'repair'
  | 'night lock'
  | 'walk'
  | 'feed run';

export const WATCH_WHYS: readonly WatchWhy[] = [
  'stock through',
  'storm brace',
  'repair',
  'night lock',
  'walk',
  'feed run',
];

export type NamedGate = {
  id: string;
  gateName: string;
  hinge: HingeSide;
  leaf: LeafState;
  lastWatch: WatchHour | null;
  lastWhy: WatchWhy | null;
};

export type GateWatchRow = {
  id: string;
  gateId: string;
  gateName: string;
  watch: WatchHour;
  leaf: LeafState;
  why: WatchWhy;
  at: string;
};

export type FenceWatch = {
  gates: NamedGate[];
  hourOnFence: WatchHour;
  rows: GateWatchRow[];
};

export function seedNamedGates(): NamedGate[] {
  return [
    { id: 'north-lane', gateName: 'North lane', hinge: 'left', leaf: 'shut', lastWatch: null, lastWhy: null },
    { id: 'yard-latch', gateName: 'Yard latch', hinge: 'right', leaf: 'open', lastWatch: 'morning', lastWhy: 'walk' },
    { id: 'ditch-stile', gateName: 'Ditch stile', hinge: 'left', leaf: 'shut', lastWatch: null, lastWhy: null },
    { id: 'orchard-swing', gateName: 'Orchard swing', hinge: 'right', leaf: 'open', lastWatch: 'evening', lastWhy: 'feed run' },
    { id: 'road-bar', gateName: 'Road bar', hinge: 'left', leaf: 'shut', lastWatch: 'evening', lastWhy: 'night lock' },
  ];
}

export function seedFenceWatch(): FenceWatch {
  return {
    gates: seedNamedGates(),
    hourOnFence: 'evening',
    rows: [],
  };
}

export function watchHourWords(watch: WatchHour): string {
  return watch === 'morning' ? 'Morning' : 'Evening';
}

export function leafWords(leaf: LeafState): string {
  return leaf === 'open' ? 'Left open' : 'Shut';
}

export function whyWords(why: WatchWhy): string {
  if (why === 'stock through') {
    return 'Stock through';
  }
  if (why === 'storm brace') {
    return 'Storm brace';
  }
  if (why === 'night lock') {
    return 'Night lock';
  }
  if (why === 'feed run') {
    return 'Feed run';
  }
  if (why === 'walk') {
    return 'Walk';
  }
  return 'Repair';
}
