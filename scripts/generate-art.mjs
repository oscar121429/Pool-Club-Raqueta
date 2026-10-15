// Genera las ilustraciones vectoriales de cada Pool (1600x900, escena de pádel en la costa).
// La acción queda a la derecha (~55-80% del ancho) para convivir con el texto de la tarjeta.
// Para usar fotos reales: sustituir <id>.svg por la imagen o actualizar data/pools.ts.
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../public/pools/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const W = 1600;
const H = 900;
const rad = (d) => (d * Math.PI) / 180;
const pt = (o, a, l) => [o[0] + Math.cos(rad(a)) * l, o[1] + Math.sin(rad(a)) * l];
const f = (n) => n.toFixed(1);
const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

// Poses: ángulos en grados (0 = derecha, 90 = abajo, -90 = arriba)
const POSES = {
  bandeja: { arm1: -70, arm2: -150, racket: -40, lean: 6, legs: 20 },
  remate: { arm1: -95, arm2: -140, racket: -80, lean: -4, legs: 14 },
  volea: { arm1: -20, arm2: 20, racket: -35, lean: 12, legs: 26 },
  vibora: { arm1: -50, arm2: 150, racket: 0, lean: 10, legs: 24 },
  derecha: { arm1: 15, arm2: 170, racket: -15, lean: 14, legs: 30 },
  reves: { arm1: 160, arm2: 20, racket: 195, lean: -12, legs: 30 },
  pared: { arm1: 40, arm2: 160, racket: 20, lean: -16, legs: 34 },
};

function player({ x, y, s, shirt, shorts, skin, hair, pose, flip = 1, ponytail = false }) {
  const p = POSES[pose];
  const hip = [x, y];
  const shoulder = [x + p.lean * s * flip, y - 72 * s];
  const head = [shoulder[0] + p.lean * 0.25 * s * flip, shoulder[1] - 26 * s];
  const a1 = flip === 1 ? p.arm1 : 180 - p.arm1;
  const a2 = flip === 1 ? p.arm2 : 180 - p.arm2;
  const ra = flip === 1 ? p.racket : 180 - p.racket;
  const hand = pt(shoulder, a1, 58 * s);
  const hand2 = pt(shoulder, a2, 50 * s);
  const rEnd = pt(hand, ra, 34 * s);
  const rHead = pt(hand, ra, 62 * s);
  const l1 = [x - p.legs * s, y + 78 * s];
  const l2 = [x + p.legs * s, y + 78 * s];
  const line = (a, b, w, c) =>
    `<path d="M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}" stroke="${c}" stroke-width="${f(w * s)}" stroke-linecap="round" fill="none"/>`;
  const shoe = (l) =>
    `<ellipse cx="${f(l[0] + 5 * s * flip)}" cy="${f(l[1] + 4 * s)}" rx="${f(13 * s)}" ry="${f(6 * s)}" fill="#f4f6fb"/>`;
  const tail = ponytail
    ? `<path d="M${f(head[0] - 12 * s * flip)} ${f(head[1] - 2 * s)}q${f(-18 * s * flip)} ${f(10 * s)} ${f(-10 * s * flip)} ${f(30 * s)}" stroke="${hair}" stroke-width="${f(7 * s)}" stroke-linecap="round" fill="none"/>`
    : '';
  return `
  <ellipse cx="${f(x)}" cy="${f(y + 84 * s)}" rx="${f(56 * s)}" ry="${f(10 * s)}" fill="#000" opacity=".4"/>
  ${line(hip, l1, 15, skin)}${line(hip, l2, 15, skin)}${shoe(l1)}${shoe(l2)}
  ${line(hip, [hip[0], hip[1] + 24 * s], 24, shorts)}
  ${line(hip, shoulder, 32, shirt)}
  ${line(shoulder, hand2, 11, skin)}
  ${line(shoulder, hand, 11, skin)}
  ${line(hand, rEnd, 4, '#e8eefc')}
  <ellipse cx="${f(rHead[0])}" cy="${f(rHead[1])}" rx="${f(15 * s)}" ry="${f(22 * s)}" transform="rotate(${f(ra + 90)} ${f(rHead[0])} ${f(rHead[1])})" fill="#10182b" stroke="#f1f5ff" stroke-width="${f(3 * s)}"/>
  ${tail}
  <circle cx="${f(head[0])}" cy="${f(head[1])}" r="${f(14 * s)}" fill="${skin}"/>
  <path d="M${f(head[0] - 14 * s)} ${f(head[1] - 2 * s)}a${f(14 * s)} ${f(14 * s)} 0 0 1 ${f(28 * s)} 0" fill="${hair}"/>
  <rect x="${f(head[0] - 14 * s)}" y="${f(head[1] - 5 * s)}" width="${f(28 * s)}" height="${f(4 * s)}" fill="${shirt}"/>`;
}

const SKINS = ['#e8b48f', '#c98d63', '#f0c9a8', '#8d5a3b'];
const HAIR = ['#1a1209', '#3b2412', '#7a4a1e', '#0d0d0d'];
const MALE = { shirt: '#4da3ff', shorts: '#0f2a4d' };
const FEMALE = { shirt: '#ff6fb0', shorts: '#4a1233' };
const MIXED_A = { shirt: '#ffb84d', shorts: '#3d2a08' };
const MIXED_B = { shirt: '#f4f6fb', shorts: '#222b44' };
const LIME = { shirt: '#d4ff3a', shorts: '#1b2300' };

// Ambientes: cada Pool tiene su hora del día y paisaje propios.
const SKY = {
  night: { sky: ['#030611', '#12214a'], sea: ['#0a1530', '#050a18'], body: { x: 330, y: 150, r: 46, c: '#f4f1d8', moon: true }, lights: true, stars: true, palms: true, haze: '#4da3ff' },
  dawn: { sky: ['#1b2a5a', '#ffb88a'], sea: ['#e08a6a', '#3b3a6e'], body: { x: 620, y: 330, r: 90, c: '#ffe3a0' }, lights: false, stars: false, palms: true, haze: '#ffcf9a' },
  day: { sky: ['#2a78e0', '#a9dcff'], sea: ['#2fa8d8', '#0d5c8f'], body: { x: 380, y: 130, r: 64, c: '#fff7c2' }, lights: false, stars: false, palms: true, haze: '#ffffff' },
  sunset: { sky: ['#2d1450', '#ff8a4d'], sea: ['#ff9a5a', '#4a2a6a'], body: { x: 520, y: 320, r: 110, c: '#ffd27a' }, lights: false, stars: false, palms: true, haze: '#ffb070' },
  dusk: { sky: ['#0b1236', '#8a3a92'], sea: ['#6a3a8a', '#150f33'], body: { x: 300, y: 200, r: 40, c: '#f4f1d8', moon: true }, lights: true, stars: true, palms: true, haze: '#ff8fd0' },
};

const SCENES = {
  'miercoles-masculina-4alta': { time: 'night', accent: '#4da3ff', pA: ['bandeja', MALE, 0], pB: ['volea', MALE, 2], ball: [1090, 360], seed: 11 },
  'jueves-mixta-4-3': { time: 'night', accent: '#ffb84d', pA: ['volea', MIXED_A, 1], pB: ['derecha', MIXED_B, 3], ball: [960, 470], seed: 23, ponyA: true },
  'viernes-femenina-4': { time: 'dusk', accent: '#ff6fb0', pA: ['remate', FEMALE, 2], pB: ['pared', FEMALE, 0], ball: [1150, 330], seed: 37, ponyA: true, ponyB: true },
  'sabado-0900-5': { time: 'dawn', accent: '#d4ff3a', pA: ['derecha', MIXED_B, 0], pB: ['volea', LIME, 3], ball: [1000, 500], seed: 41 },
  'sabado-1030-masculina-4': { time: 'day', accent: '#4da3ff', pA: ['vibora', MALE, 1], pB: ['reves', MALE, 3], ball: [1210, 410], seed: 53 },
  'sabado-1900-mixta-4': { time: 'sunset', accent: '#ffb84d', pA: ['pared', MIXED_A, 2], pB: ['derecha', MIXED_B, 0], ball: [1250, 470], seed: 67, ponyB: true },
  'domingo-1030-masculina-4': { time: 'day', accent: '#4da3ff', pA: ['derecha', MALE, 0], pB: ['bandeja', MALE, 3], ball: [930, 440], seed: 71 },
  'domingo-1900-masculina-3': { time: 'dusk', accent: '#d4ff3a', pA: ['remate', MALE, 3], pB: ['vibora', LIME, 1], ball: [1130, 300], seed: 83 },
};

const palm = (x, y, s, flip, color) => {
  const top = [x + 70 * s * flip, y - 330 * s];
  const fronds = [-160, -125, -90, -55, -20, 15, 195]
    .map((a) => {
      const e = pt(top, a, 120 * s);
      return `<path d="M${f(top[0])} ${f(top[1])}Q${f((top[0] + e[0]) / 2)} ${f(top[1] - 55 * s)} ${f(e[0])} ${f(e[1] + 40 * s)}Q${f((top[0] + e[0]) / 2)} ${f(top[1] - 20 * s)} ${f(top[0])} ${f(top[1])}Z" fill="${color}"/>`;
    })
    .join('');
  return `<path d="M${f(x)} ${f(y)}Q${f(x + 10 * s * flip)} ${f(y - 170 * s)} ${f(top[0])} ${f(top[1])}" stroke="${color}" stroke-width="${f(14 * s)}" fill="none" stroke-linecap="round"/>${fronds}`;
};

const floodlight = (x, accent) => `
  <rect x="${x - 5}" y="110" width="10" height="460" fill="#0a0f1f"/>
  <rect x="${x - 55}" y="96" width="110" height="26" rx="5" fill="#141c34"/>
  ${[-36, -12, 12, 36].map((d) => `<circle cx="${x + d}" cy="109" r="7" fill="#fff6cf"/>`).join('')}
  <path d="M${x - 50} 122L${x - 330} 640H${x + 330}L${x + 50} 122Z" fill="url(#beam)"/>
  <circle cx="${x}" cy="109" r="120" fill="url(#lamp)"/>`;

function scene(id, c) {
  const env = SKY[c.time];
  const rand = rng(c.seed);
  const [poseA, colA, skinA] = c.pA;
  const [poseB, colB, skinB] = c.pB;
  const horizon = 400;
  const stars = env.stars
    ? [...Array(70)]
        .map(() => `<circle cx="${f(rand() * W)}" cy="${f(rand() * 300)}" r="${f(0.8 + rand() * 1.8)}" fill="#fff" opacity="${f(0.3 + rand() * 0.6)}"/>`)
        .join('')
    : '';
  const city = env.lights
    ? [...Array(46)]
        .map(() => `<circle cx="${f(rand() * W)}" cy="${f(horizon - 4 + rand() * 18)}" r="${f(1.2 + rand() * 1.6)}" fill="#ffd98a" opacity="${f(0.4 + rand() * 0.5)}"/>`)
        .join('')
    : '';
  const sparkle = [...Array(26)]
    .map(() => {
      const y = horizon + 8 + rand() * 90;
      const x = env.body.x + (rand() - 0.5) * (40 + (y - horizon) * 2.4);
      return `<rect x="${f(x)}" y="${f(y)}" width="${f(20 + rand() * 50)}" height="3" rx="1.5" fill="${env.body.c}" opacity="${f(0.15 + rand() * 0.35)}"/>`;
    })
    .join('');
  const mesh = [...Array(40)]
    .map((_, i) => `<path d="M${i * 42} 330V520" stroke="#fff" stroke-opacity=".07" stroke-width="2"/>`)
    .join('');
  const meshH = [...Array(5)]
    .map((_, i) => `<path d="M0 ${340 + i * 40}H${W}" stroke="#fff" stroke-opacity=".07" stroke-width="2"/>`)
    .join('');
  const vlines = [...Array(9)]
    .map((_, i) => {
      const x0 = 560 + i * 110;
      const x1 = -500 + i * 330;
      return `<path d="M${x0} 560L${x1} ${H}" stroke="${c.accent}" stroke-opacity=".28" stroke-width="3"/>`;
    })
    .join('');
  const hlines = [0, 1, 2, 3].map((i) => `<path d="M0 ${650 + i * i * 22 + i * 30}H${W}" stroke="${c.accent}" stroke-opacity=".3" stroke-width="${3 + i}"/>`).join('');
  const netMesh = [...Array(24)]
    .map((_, i) => `<path d="M${720 + i * 34} 610V680" stroke="#fff" stroke-opacity=".28" stroke-width="1.5"/>`)
    .join('');
  const palmColor = c.time === 'day' ? '#0b3d2e' : '#050a14';
  const body = env.body.moon
    ? `<circle cx="${env.body.x}" cy="${env.body.y}" r="${env.body.r}" fill="${env.body.c}"/><circle cx="${env.body.x + 14}" cy="${env.body.y - 8}" r="${env.body.r * 0.86}" fill="${env.sky[0]}" opacity=".35"/>`
    : `<circle cx="${env.body.x}" cy="${env.body.y}" r="${env.body.r}" fill="${env.body.c}"/>`;
  const lights = env.lights ? floodlight(180, c.accent) + floodlight(1450, c.accent) : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${id}">
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${env.sky[0]}"/><stop offset="1" stop-color="${env.sky[1]}"/></linearGradient>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${env.sea[0]}"/><stop offset="1" stop-color="${env.sea[1]}"/></linearGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c3f7a"/><stop offset="1" stop-color="#0a1630"/></linearGradient>
  <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${env.haze}" stop-opacity=".6"/><stop offset="1" stop-color="${env.haze}" stop-opacity="0"/></radialGradient>
  <radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6cf" stop-opacity=".7"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient>
  <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cf" stop-opacity=".22"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></linearGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
${stars}
<circle cx="${env.body.x}" cy="${env.body.y}" r="${env.body.r * 4}" fill="url(#glow)"/>
${body}
<rect y="${horizon}" width="${W}" height="180" fill="url(#sea)"/>
${sparkle}${city}
<path d="M0 ${horizon}H${W}" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>
${env.palms ? palm(90, 600, 1.15, 1, palmColor) + palm(1510, 610, 1.25, -1, palmColor) + palm(1330, 590, 0.8, 1, palmColor) : ''}
${lights}
<rect y="320" width="${W}" height="220" fill="#08101f" opacity=".42"/>
${mesh}${meshH}
<rect y="320" width="${W}" height="220" fill="url(#glass)"/>
<path d="M0 320H${W}M0 540H${W}" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>
<path d="M0 540H${W}V${H}H0Z" fill="url(#floor)"/>
${vlines}${hlines}
<path d="M0 640H${W}" stroke="#fff" stroke-opacity=".55" stroke-width="6"/>
${netMesh}
<path d="M720 610H1500V620H720Z" fill="#f4f6fb" opacity=".9"/>
<path d="M720 604V690M1500 604V690" stroke="#e8eefc" stroke-width="8"/>
${player({ x: 930, y: 590, s: 1.0, ...colB, skin: SKINS[skinB], hair: HAIR[skinB], pose: poseB, flip: -1, ponytail: !!c.ponyB })}
${player({ x: 1170, y: 735, s: 1.5, ...colA, skin: SKINS[skinA], hair: HAIR[skinA], pose: poseA, ponytail: !!c.ponyA })}
<path d="M${c.ball[0] - 230} ${c.ball[1] + 110}Q${c.ball[0] - 110} ${c.ball[1] + 14} ${c.ball[0] - 14} ${c.ball[1]}" stroke="#d4ff3a" stroke-opacity=".4" stroke-width="6" fill="none" stroke-linecap="round"/>
<circle cx="${c.ball[0]}" cy="${c.ball[1]}" r="15" fill="#d4ff3a"/>
<path d="M${c.ball[0] - 11} ${c.ball[1] - 5}Q${c.ball[0]} ${c.ball[1] + 4} ${c.ball[0] + 11} ${c.ball[1] - 5}" stroke="#7a9a10" stroke-width="2" fill="none"/>
<circle cx="${c.ball[0] - 5}" cy="${c.ball[1] - 5}" r="4" fill="#fff" opacity=".6"/>
</svg>`;
}

for (const [id, c] of Object.entries(SCENES)) {
  writeFileSync(new URL(`${id}.svg`, OUT), scene(id, c));
}
console.log(`Generadas ${Object.keys(SCENES).length} ilustraciones en public/pools`);
