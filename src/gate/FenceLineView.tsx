import { Canvas, Path, Rect, Text as SkiaText, matchFont } from '@shopify/react-native-skia';
import { Fragment } from 'react';
import { Platform, StyleSheet, useWindowDimensions, View } from 'react-native';

import { gateInk } from '../theme/gateInk';
import type { NamedGate } from './gateKinds';
import {
  fenceBays,
  groundBandPath,
  hingePinPath,
  letterMMark,
  postUprightPath,
  railRunPath,
  shutLeafPath,
  swungLeafPath,
} from './gatePath';

export const FENCE_HEIGHT = 430;

type Props = {
  gates: readonly NamedGate[];
  selectedId: string | null;
  sky: string;
  band: string;
};

export function FenceLineView({ gates, selectedId, sky, band }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = FENCE_HEIGHT;
  const top = 88;
  const bottom = height - 86;
  const bays = fenceBays(width, gates.length);
  const fontFamily = Platform.select({ ios: 'Helvetica', default: 'sans-serif' }) ?? 'sans-serif';
  const nameFont = matchFont({ fontFamily, fontSize: 11, fontWeight: '700' });
  const mark = letterMMark(width / 2 - 14, 10, 28);

  return (
    <View style={[styles.wrap, { width, height }]}>
      <Canvas style={{ width, height }}>
        <Rect x={0} y={0} width={width} height={height} color={sky} />
        <Rect x={0} y={48} width={width} height={10} color={band} />
        <Path path={mark} color={gateInk.mark} />
        <Path path={groundBandPath(0, height - 78, width, 78)} color={gateInk.ground} />
        <Path path={railRunPath(12, width - 12, top + 18, 7)} color={gateInk.rail} />
        <Path path={railRunPath(12, width - 12, bottom - 28, 7)} color={gateInk.rail} />
        {gates.map((gate, index) => {
          const bay = bays[index];
          if (!bay) {
            return null;
          }
          const hingeX = gate.hinge === 'left' ? bay.left : bay.right;
          const span = bay.right - bay.left;
          const leaf =
            gate.leaf === 'open'
              ? swungLeafPath(hingeX, top + 8, bottom - 8, span, gate.hinge)
              : shutLeafPath(bay.left, bay.right, top + 8, bottom - 8);
          const leafColor = gate.leaf === 'open' ? gateInk.leafOpen : gateInk.leafShut;
          const selected = gate.id === selectedId;
          return (
            <Fragment key={gate.id}>
              {selected ? (
                <Rect
                  x={bay.left - 6}
                  y={top - 10}
                  width={span + 12}
                  height={bottom - top + 20}
                  color="rgba(255,106,0,0.18)"
                />
              ) : (
                <Rect x={0} y={0} width={0} height={0} color={sky} />
              )}
              <Path path={leaf} color={leafColor} />
              {gate.leaf === 'shut' ? (
                <Path path={railRunPath(bay.left + 4, bay.right - 4, top + 36, 4)} color={gateInk.orange} />
              ) : (
                <Rect x={0} y={0} width={0} height={0} color={sky} />
              )}
              {gate.leaf === 'shut' ? (
                <Path path={railRunPath(bay.left + 4, bay.right - 4, bottom - 46, 4)} color={gateInk.orange} />
              ) : (
                <Rect x={0} y={0} width={0} height={0} color={sky} />
              )}
              <Path path={postUprightPath(bay.left - 6, top - 12, bottom + 8, 12)} color={gateInk.post} />
              <Path path={postUprightPath(bay.right - 6, top - 12, bottom + 8, 12)} color={gateInk.post} />
              <Path path={hingePinPath(hingeX, top + 22, 5)} color={gateInk.mark} />
              <Path path={hingePinPath(hingeX, bottom - 22, 5)} color={gateInk.mark} />
              <SkiaText
                x={bay.midX - 28}
                y={height - 28}
                text={gate.gateName}
                font={nameFont}
                color={selected ? gateInk.orange : gateInk.mark}
              />
            </Fragment>
          );
        })}
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: gateInk.field,
  },
});
