import { gateInk } from '../theme/gateInk';
import { leafWords, watchHourWords, whyWords, type FenceWatch } from './gateKinds';

function escapeGatePage(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function renderGateWatchPage(input: FenceWatch): string {
  const gateLines = input.gates
    .map((gate) => {
      const time = gate.lastWatch ? watchHourWords(gate.lastWatch) : 'Not logged';
      const why = gate.lastWhy ? whyWords(gate.lastWhy) : 'No reason yet';
      return `<li><span>${escapeGatePage(gate.gateName)}</span><em>${escapeGatePage(time)} · ${escapeGatePage(leafWords(gate.leaf))} · ${escapeGatePage(why)}</em></li>`;
    })
    .join('');

  const logLines =
    input.rows.length === 0
      ? '<p class="empty">No watches written yet.</p>'
      : `<ul>${input.rows
          .slice(0, 24)
          .map((row) => {
            return `<li><span>${escapeGatePage(row.gateName)}</span><em>${escapeGatePage(watchHourWords(row.watch))} · ${escapeGatePage(leafWords(row.leaf))} · ${escapeGatePage(whyWords(row.why))}</em></li>`;
          })
          .join('')}</ul>`;

  const hourLine = `Fence drawn at ${watchHourWords(input.hourOnFence).toLowerCase()}.`;

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${gateInk.field}; color: ${gateInk.mark}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { color: ${gateInk.orange}; font-size: 16px; line-height: 1.4; margin: 0 0 6px; }
  h2 { font-size: 13px; letter-spacing: 0.4px; text-transform: uppercase; color: ${gateInk.orange}; margin: 22px 0 0; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { padding: 10px 0; border-top: 1px solid rgba(255,106,0,0.35); font-size: 17px; }
  em { font-style: normal; display: block; margin-top: 2px; color: ${gateInk.mute}; font-size: 13px; }
  .empty { color: ${gateInk.mute}; }
</style>
</head>
<body>
  <h1>Gate log</h1>
  <p class="lead">${escapeGatePage(hourLine)}</p>
  <h2>Named gates</h2>
  <ul>${gateLines}</ul>
  <h2>Watches</h2>
  ${logLines}
</body>
</html>`;
}
