// Shared drawing kit: flat colour, one ink outline, real interface parts.
export const C = {
  ink: '#1b1446',
  blue: '#3350f5',
  pale: '#cfe0ff',
  marigold: '#ffb81c',
  mustard: '#ffcf3f',
  rani: '#f0387a',
  green: '#1fa35b',
  leaf: '#8fd14f',
  coral: '#ff9a6b',
  white: '#ffffff',
  grey: '#b9b5d6',
  line: '#e4e2f3',
};

export const outline = (w = 5) =>
  `stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

export const range = (n) => Array.from({ length: n }, (_, i) => i);

export const text = (x, y, value, { size = 24, fill = C.ink, anchor = 'start', weight = 700 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" style="font-weight:${weight}">${value}</text>`;

export const box = (x, y, w, h, fill, r = 10, sw = 5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${sw ? outline(sw) : ''}/>`;

/** App window with a title bar. */
export const appWindow = (x, y, w, h, title, bar, body = '') => `
  ${box(x, y, w, h, C.white, 16, 6)}
  <path d="M${x},${y + 50} L${x},${y + 16} Q${x},${y} ${x + 16},${y} L${x + w - 16},${y} Q${x + w},${y} ${x + w},${y + 16} L${x + w},${y + 50}Z" fill="${bar}" ${outline(6)}/>
  ${[C.rani, C.mustard, C.leaf].map((c, i) => `<circle cx="${x + 28 + i * 25}" cy="${y + 26}" r="8" fill="${c}" ${outline(3)}/>`).join('')}
  ${text(x + w / 2 + 20, y + 35, title, { size: 25, anchor: 'middle', fill: bar === C.blue || bar === C.ink ? C.white : C.ink })}
  ${body}`;

export const tick = (x, y, r = 20, fill = C.green) => `
  <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${outline(4)}/>
  <path d="M${x - r * 0.45},${y} l${r * 0.33},${r * 0.36} l${r * 0.6},${-r * 0.7}" fill="none" stroke="#fff" stroke-width="${r * 0.24}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** The message that travels through the system, centred on 0,0. */
export const packet = (color = C.blue) => `
  <rect x="-32" y="-22" width="64" height="44" rx="6" fill="#fff" ${outline(4)}/>
  <path d="M-30,-19 L0,6 L30,-19" fill="${color}" ${outline(4)}/>`;

export const pointer = `<path d="M0,0 L0,62 L16,48 L27,74 L41,68 L30,43 L51,42Z" fill="#fff" ${outline(5)}/>`;

/** Fits a wide and a tall framing onto the same drawing. */
export const frame = (id, body, tall = '820 -400 600 1290') => `
  <svg class="art" id="art-${id}" aria-hidden="true" focusable="false" viewBox="0 0 1600 900" data-wide="0 0 1600 900" data-tall="${tall}" preserveAspectRatio="xMidYMax meet">${body}</svg>`;
