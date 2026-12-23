import { C, appWindow, box, frame, outline, packet, pointer, range, text, tick } from './kit.js';

/* 1 and 7: the same window about Sakib, before and after the click. */

const code = [
  [[0, 34, C.rani], [44, 58, C.white]],
  [[16, 48, C.mustard], [74, 40, C.leaf]],
  [[16, 70, C.white]],
  [[16, 30, C.leaf], [56, 52, C.mustard]],
  [[0, 24, C.rani]],
];

const workspace = `
  <g>
    ${box(850, 480, 250, 226, '#bfe6ff', 10)}
    <path d="M852,664 H1098 V696 Q1098,704 1090,704 H860 Q852,704 852,696Z" fill="${C.coral}"/>
    <path d="M852,664 H1098" ${outline(4)}/>
    ${box(880, 514, 152, 122, C.ink, 9, 5)}
    ${code.map((line, i) => line.map(([x, w, c]) => `<path d="M${898 + x},${537 + i * 19} h${w}" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`).join('')).join('')}
    <path d="M864,640 H1048 L1056,660 H856Z" fill="${C.white}" ${outline(4)}/>
    ${box(1046, 570, 40, 82, C.white, 8, 4)}
    <rect x="1053" y="581" width="26" height="22" rx="3" fill="${C.blue}"/><path d="M1055,616 h22 M1055,629 h14" stroke="${C.grey}" stroke-width="5" stroke-linecap="round"/>
    <path d="M860,480 H1090 Q1100,480 1100,490 V696 Q1100,706 1090,706 H860 Q850,706 850,696 V490 Q850,480 860,480Z" fill="none" ${outline(5)}/>
  </g>`;

const field = (y, label, value) => `
  ${text(1128, y, label, { size: 22, weight: 500 })}
  ${box(1128, y + 12, 262, 54, C.white, 8, 4)}${text(1146, y + 48, value, { size: 25 })}`;

const hero = frame(
  'hero',
  `<g id="hero-camera">
    ${appWindow(810, 190, 620, 670, 'Sakib’s portfolio', C.marigold)}
    ${text(850, 300, 'Hi, I’m Sakib', { size: 46, weight: 800 })}
    ${box(850, 326, 540, 122, '#f3f2fb', 10, 4)}
    ${text(872, 364, 'Current job', { size: 22, weight: 500 })}
    ${text(872, 402, 'Software Engineer at Nymph Solutions.', { size: 26 })}
    ${text(872, 434, 'Nearly three years of experience.', { size: 26 })}
    ${workspace}
    ${field(504, 'Based in', 'Dhaka, Bangladesh')}${field(612, 'Strongest in', 'Backend')}
    <g id="send-button">${box(850, 738, 540, 92, C.blue, 14, 6)}${text(1120, 797, 'See my work', { size: 38, anchor: 'middle', fill: C.white, weight: 800 })}</g>
    <g id="pointer" transform="translate(1236 806)">${pointer}</g>
  </g>`,
  '780 -590 680 1480',
);

const contact = frame(
  'contact',
  `<g id="contact-camera">
    ${appWindow(810, 250, 620, 610, 'Sakib’s portfolio', C.marigold)}
    ${box(850, 340, 540, 480, '#d9f5c5', 14, 5)}
    <g id="sent-tick">${tick(1120, 474, 74)}</g>
    ${text(1120, 632, 'That’s my work', { size: 54, anchor: 'middle', weight: 800 })}
    ${text(1120, 688, 'Web, mobile, backend and data.', { size: 30, anchor: 'middle', weight: 500 })}
    ${text(1120, 732, 'Message me to talk about yours.', { size: 30, anchor: 'middle', weight: 500 })}
  </g>`,
  '780 -590 680 1480',
);

/* 2: the server */

const units = ['Offline daily reports', 'Drawings', 'Approvals', 'Live cost tracking'];
const readout = [
  range(4).map((i) => `<path d="M0,${i * 11} h${[74, 58, 74, 40][i]}" ${outline(5)}/>`).join(''),
  `<path d="M0,34 V0 H74 V34Z M0,16 H30 M46,0 V34" fill="none" ${outline(4)}/>`,
  `<path d="M4,18 l14,14 l24,-30 M48,18 l10,12 l18,-24" fill="none" ${outline(6)}/>`,
  range(5).map((i) => `<rect x="${i * 16}" y="${34 - [12, 20, 16, 28, 34][i]}" width="11" height="${[12, 20, 16, 28, 34][i]}" fill="${C.ink}"/>`).join(''),
];

const server = frame(
  'server',
  `<g id="server-camera">
    <path d="M-3000,858 H2500" ${outline(8)}/>
    ${box(976, 234, 424, 620, C.ink, 20, 8)}
    ${units
      .map((name, i) => {
        const y = 262 + i * 145;
        return `<g class="unit">
          ${box(998, y, 380, 128, [C.marigold, C.coral, C.leaf, '#fff'][i], 10)}
          ${text(1022, y + 48, name, { size: 30, weight: 800 })}
          <g transform="translate(1024 ${y + 74})">${readout[i]}</g>
          <circle cx="1340" cy="${y + 90}" r="15" fill="#fff" ${outline(4)}/>
          <g class="unit-light">${tick(1340, y + 90, 17)}</g>
        </g>`;
      })
      .join('')}
    ${box(834, 590, 124, 250, C.ink, 22, 6)}
    ${box(846, 612, 100, 200, C.white, 8, 0)}
    ${text(896, 644, 'On site', { size: 23, anchor: 'middle' })}
    ${range(4).map((i) => `<path d="M862,${666 + i * 18} h${[66, 52, 66, 38][i]}" stroke="${C.grey}" stroke-width="7" stroke-linecap="round"/>`).join('')}
    ${box(858, 752, 76, 38, C.blue, 8, 0)}${text(896, 779, 'Send', { size: 21, anchor: 'middle', fill: '#fff' })}
    ${range(4).map(() => `<g class="upload" transform="translate(896 700)" opacity="0">${packet(C.blue)}</g>`).join('')}
  </g>
  <g id="courier" transform="translate(1180 830)" opacity="0">${packet(C.blue)}</g>`,
);

/* 3: five channels, one inbox */

const channels = [
  ['WhatsApp', 'Is this in stock?', 916, 232, C.leaf, C.ink],
  ['Instagram', 'What does it cost?', 1018, 312, C.rani, '#fff'],
  ['Facebook', 'Are you open today?', 1120, 232, C.blue, '#fff'],
  ['Telegram', 'Where is my order?', 1222, 312, '#fff', C.ink],
  ['Website', 'Can I book a visit?', 1324, 232, C.coral, C.ink],
];

const inbox = frame(
  'inbox',
  `<g id="inbox-camera">
    <path d="M0,858 H2500" ${outline(8)}/>
    ${channels.map(([, , x, y], i) => `<path id="wire-${i}" d="M${x},${y} C${x},${y + 150} 1120,340 1120,452" fill="none" stroke="${C.ink}" stroke-width="9"/>`).join('')}
    ${channels.map(([, , x, y, fill], i) => `<g class="message" transform="translate(${x} ${y})" opacity="0"><g transform="scale(.8)">${packet(fill === '#fff' ? C.grey : fill)}</g></g>`).join('')}
    ${channels.map(([name, , x, y, fill, color]) => `${box(x - 84, y - 30, 168, 60, fill, 14)}${text(x, y + 10, name, { size: 28, anchor: 'middle', fill: color })}`).join('')}
    ${appWindow(850, 446, 540, 400, 'One inbox', C.blue)}
    ${channels
      .map(
        ([name, message, , , fill], i) => `<g class="inbox-row">
          <circle cx="884" cy="${526 + i * 48}" r="12" fill="${fill}" ${outline(4)}/>
          ${text(910, 535 + i * 48, name, { size: 25 })}${text(1052, 535 + i * 48, message, { size: 25, weight: 500 })}
          <path d="M868,${551 + i * 48} H1372" stroke="${C.line}" stroke-width="3"/>
        </g>`,
      )
      .join('')}
    <g id="reply">${box(968, 772, 402, 54, C.blue, 14, 4)}${text(1169, 808, 'AI reply: Yes, 12 in stock', { size: 26, anchor: 'middle', fill: '#fff' })}</g>
  </g>`,
);

/* 4: the database */

const steps = ['Form', 'Files', 'Review', 'Approved'];
const tier = (y, fill) =>
  `<path d="M880,${y} V${y + 88} A240,46 0 0 0 1360,${y + 88} V${y} A240,46 0 0 1 880,${y}Z" fill="${fill}" ${outline(6)}/>`;

const database = frame(
  'database',
  `<g id="database-camera">
    ${appWindow(866, 214, 508, 206, 'Birth registration', C.mustard)}
    <path d="M930,318 H1310" ${outline(6)}/>
    ${steps.map((s, i) => `<circle cx="${930 + i * 126.6}" cy="318" r="23" fill="#fff" ${outline(5)}/><g class="step-tick">${tick(930 + i * 126.6, 318, 24)}</g>${text(930 + i * 126.6, 378, s, { size: 25, anchor: 'middle' })}`).join('')}
    <g id="record" transform="translate(1120 470)"><g transform="scale(1.15)">${packet(C.mustard)}</g></g>
    ${tier(732, C.leaf)}${tier(636, C.white)}${tier(540, C.leaf)}
    <ellipse cx="1120" cy="540" rx="240" ry="46" fill="${C.coral}" ${outline(6)}/>
    ${[610, 706, 802].map((y, r) => range(3).map((i) => `<rect class="${r === 0 && i === 2 ? 'new-row' : ''}" x="${930 + i * 134}" y="${y + (i === 1 ? 12 : 4)}" width="112" height="22" rx="6" fill="${r === 0 && i === 2 ? C.mustard : r === 1 ? C.pale : '#fff'}" ${outline(4)}/>`).join('')).join('')}
  </g>`,
);

/* 6: the stack */

const layers = [
  ['Cloud', 'GCP, Docker, CI/CD', C.white, C.ink],
  ['Data', 'PostgreSQL, Redis, MongoDB', C.leaf, C.ink],
  ['Backend', 'Python, FastAPI, Node.js', C.blue, '#fff'],
  ['Integrations', 'WhatsApp API, WebRTC', C.mustard, C.ink],
  ['Frontend', 'React, Next.js, TypeScript', C.coral, C.ink],
  ['Mobile', 'Flutter, SwiftUI', C.white, C.ink],
];

const stack = frame(
  'stack',
  `<g id="stack-camera">
    ${layers
      .map(([name, tech, fill, color], i) => {
        const y = 776 - i * 78;
        return `<g class="layer">
          <path d="M836,${y} L884,${y - 42} H1402 L1354,${y}Z" fill="${fill}" ${outline(6)}/>
          <path d="M1354,${y} L1402,${y - 42} V${y + 36} L1354,${y + 78}Z" fill="${C.ink}" ${outline(6)}/>
          <rect x="836" y="${y}" width="518" height="78" fill="${fill}" ${outline(6)}/>
          ${text(860, y + 49, name, { size: 30, fill: color, weight: 800 })}
          ${text(1334, y + 48, tech, { size: 24, fill: color, anchor: 'end', weight: 500 })}
        </g>`;
      })
      .join('')}
    <g id="response" transform="translate(1120 346)"><g transform="scale(1.2)">${packet(C.leaf)}</g></g>
  </g>`,
);

/* 5: the other projects, as windows people can open */

const glyphs = {
  'TMG Consulting': `<path d="M8,8 h48 v22 h-34 l-8,8 v-8 h-6Z" fill="${C.pale}" ${outline(3)}/><path d="M94,26 h-44 v20 h32 l8,8 v-8 h4Z" fill="${C.blue}" ${outline(3)}/>`,
  NeuString: [18, 30, 24, 42, 48].map((h, i) => `<rect x="${10 + i * 17}" y="${54 - h}" width="12" height="${h}" fill="${i % 2 ? C.rani : C.marigold}" ${outline(3)}/>`).join(''),
  'NBR Phonebook': range(3).map((i) => `<circle cx="18" cy="${12 + i * 19}" r="6.5" fill="${C.leaf}" ${outline(3)}/><path d="M34,${12 + i * 19} h${[56, 42, 50][i]}" ${outline(4)}/>`).join(''),
  Nogorangon: `<path d="M20,54 V28 L50,8 L80,28 V54Z" fill="${C.mustard}" ${outline(3)}/><path d="M42,54 V36 H58 V54 M8,54 H92" fill="${C.white}" ${outline(3)}/>`,
  Websites: `<rect x="8" y="8" width="84" height="16" fill="${C.rani}" ${outline(3)}/><rect x="8" y="32" width="36" height="22" fill="${C.pale}" ${outline(3)}/><path d="M54,36 h36 M54,48 h24" ${outline(4)}/>`,
  'Rental app': `<rect x="18" y="12" width="64" height="42" rx="4" fill="${C.white}" ${outline(3)}/><path d="M18,24 h64 M34,6 v10 M66,6 v10" ${outline(4)}/><rect x="52" y="33" width="16" height="13" fill="${C.leaf}" ${outline(3)}/>`,
  'VO Learn': `<rect x="26" y="8" width="58" height="42" rx="5" fill="${C.pale}" ${outline(3)}/><rect x="16" y="14" width="58" height="42" rx="5" fill="${C.mustard}" ${outline(3)}/>${text(45, 45, 'Aa', { size: 28, anchor: 'middle', weight: 800 })}`,
  Careflow: `<path d="M50,56 C10,34 18,6 36,8 C44,9 48,14 50,20 C52,14 56,9 64,8 C82,6 90,34 50,56Z" fill="${C.rani}" ${outline(3)}/><path d="M50,24 v18 M41,33 h18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
  Doublegrip: `<rect x="10" y="8" width="80" height="46" rx="5" fill="${C.ink}"/><path d="M42,20 L62,31 L42,42Z" fill="#fff"/><circle cx="78" cy="18" r="4.5" fill="${C.rani}"/>`,
};
const bars = [C.marigold, C.leaf, C.pale];

const windows = `<ul class="windows">${Object.entries(glyphs)
  .map(
    ([name, art], i) =>
      `<li><button type="button" data-project="${name}" style="--bar:${bars[(i + Math.floor(i / 3)) % 3]}"><svg viewBox="0 0 100 62" aria-hidden="true">${art}</svg><span>${name}</span></button></li>`,
  )
  .join('')}</ul>`;

export const scenes = { hero, server, inbox, database, windows, stack, contact };
