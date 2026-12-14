import { gateInk } from '../theme/gateInk';
import { FenceLineView } from './FenceLineView';
import type { NamedGate, WatchHour } from './gateKinds';

type Props = {
  gates: readonly NamedGate[];
  hourOnFence: WatchHour;
};

export function HourFenceView({ gates, hourOnFence }: Props) {
  const morning = hourOnFence === 'morning';
  return (
    <FenceLineView
      gates={gates}
      selectedId={null}
      sky={morning ? gateInk.morningSky : gateInk.eveningSky}
      band={morning ? gateInk.dawnBand : gateInk.duskBand}
    />
  );
}
