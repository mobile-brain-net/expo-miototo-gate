import { Skia } from '@shopify/react-native-skia';

import type { HingeSide } from './gateKinds';

export type BuiltGatePath = ReturnType<ReturnType<typeof Skia.PathBuilder.Make>['build']>;

export function gatePath(draw: (builder: ReturnType<typeof Skia.PathBuilder.Make>) => void): BuiltGatePath {
  const builder = Skia.PathBuilder.Make();
  draw(builder);
  return builder.build();
}

export function letterMMark(x: number, y: number, size: number): BuiltGatePath {
  const sx = (u: number) => x + (u / 100) * size;
  const sy = (u: number) => y + (u / 100) * size;
  return gatePath((b) => {
    b.moveTo(sx(8), sy(92));
    b.lineTo(sx(8), sy(8));
    b.lineTo(sx(28), sy(8));
    b.lineTo(sx(50), sy(52));
    b.lineTo(sx(72), sy(8));
    b.lineTo(sx(92), sy(8));
    b.lineTo(sx(92), sy(92));
    b.lineTo(sx(74), sy(92));
    b.lineTo(sx(74), sy(40));
    b.lineTo(sx(56), sy(78));
    b.lineTo(sx(44), sy(78));
    b.lineTo(sx(26), sy(40));
    b.lineTo(sx(26), sy(92));
    b.close();
  });
}

export function postUprightPath(x: number, top: number, bottom: number, width: number): BuiltGatePath {
  return gatePath((b) => {
    b.moveTo(x, bottom);
    b.lineTo(x, top + 6);
    b.lineTo(x + 3, top);
    b.lineTo(x + width - 3, top);
    b.lineTo(x + width, top + 6);
    b.lineTo(x + width, bottom);
    b.close();
  });
}

export function railRunPath(left: number, right: number, y: number, thick: number): BuiltGatePath {
  return gatePath((b) => {
    b.moveTo(left, y + thick);
    b.lineTo(left, y);
    b.lineTo(right, y);
    b.lineTo(right, y + thick);
    b.close();
  });
}

export function shutLeafPath(left: number, right: number, top: number, bottom: number): BuiltGatePath {
  return gatePath((b) => {
    b.moveTo(left, bottom);
    b.lineTo(left, top);
    b.lineTo(right, top);
    b.lineTo(right, bottom);
    b.close();
  });
}

/** Open leaf drawn swung out from the hinge, onto the ground in front of the fence. */
export function swungLeafPath(
  hingeX: number,
  top: number,
  bottom: number,
  span: number,
  hinge: HingeSide,
): BuiltGatePath {
  const out = span * 0.72;
  const drop = (bottom - top) * 0.55;
  const dir = hinge === 'left' ? 1 : -1;
  const farX = hingeX + dir * out;
  const farTop = top + drop;
  const farBottom = bottom + drop * 0.35;
  return gatePath((b) => {
    b.moveTo(hingeX, top);
    b.lineTo(hingeX, bottom);
    b.lineTo(farX, farBottom);
    b.lineTo(farX, farTop);
    b.close();
  });
}

export function hingePinPath(cx: number, cy: number, r: number): BuiltGatePath {
  return gatePath((b) => {
    b.moveTo(cx, cy - r);
    b.lineTo(cx + r, cy);
    b.lineTo(cx, cy + r);
    b.lineTo(cx - r, cy);
    b.close();
  });
}

export function groundBandPath(left: number, y: number, width: number, height: number): BuiltGatePath {
  return gatePath((b) => {
    b.moveTo(left, y + height);
    b.lineTo(left, y);
    b.lineTo(left + width, y);
    b.lineTo(left + width, y + height);
    b.close();
  });
}

export type GateBay = {
  id: string;
  left: number;
  right: number;
  hingeX: number;
  midX: number;
};

export function fenceBays(width: number, count: number): GateBay[] {
  const pad = 18;
  const inner = width - pad * 2;
  const bayW = inner / count;
  return Array.from({ length: count }, (_, index) => {
    const left = pad + index * bayW + 10;
    const right = pad + (index + 1) * bayW - 10;
    const hingeLeft = index % 2 === 0;
    const hingeX = hingeLeft ? left : right;
    return {
      id: `bay-${index}`,
      left,
      right,
      hingeX,
      midX: (left + right) / 2,
    };
  });
}
