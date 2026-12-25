// "Where I've worked": each company is a little animated three-room scene
// that plays a story in steps. `computeScene` turns (company, frame) into
// everything the SVG + HTML overlays need to draw.

import {
  along, BOX, circ, clamp, cross, DESK, gear, GREEN, INK, MESS, MON, MUTED, P, RED, tick,
  type Prop, type Pt,
} from './draw';

/* ---------- people ---------- */

const HAIR = {
  short: 'M-17 -152 C -18 -174, 18 -176, 17 -152 C 10 -162, -10 -162, -17 -152 Z',
  long: 'M-17 -154 C -13 -172, 15 -172, 17 -154 C 8 -162, -4 -164, -17 -154 Z',
  curly: 'M-20 -150 C -26 -158, -20 -174, -10 -170 C -7 -180, 7 -180, 10 -170 C 20 -174, 26 -158, 20 -150 C 12 -160, -12 -160, -20 -150 Z',
  bun: 'M-17 -153 C -17 -172, 17 -172, 17 -153 C 9 -161, -9 -161, -17 -153 Z M-6 -176 C -6 -186, 6 -186, 6 -176 C 6 -171, -6 -171, -6 -176 Z',
};
type HairName = keyof typeof HAIR;
const HAIR_BACK: Partial<Record<HairName, string>> = { long: 'M-20 -146 C -22 -178, 22 -178, 20 -146 L 21 -118 L -21 -118 Z' };
const TORSO = 'M-20 -128 C -24 -100, -22 -76, -18 -58 L 14 -58 C 16 -80, 16 -104, 12 -128 C 4 -134, -12 -134, -20 -128 Z';

const BODY = {
  sit: { chair: 'M-30 -56 L 12 -56 M-30 -56 L -34 -126 M-26 -56 L -28 0 M8 -56 L 10 0', legs: 'M-10 -60 L 32 -60 L 34 0 L 46 0', up: 'translate(0 0)' },
  sofa: { chair: '', legs: 'M-10 -60 L 32 -60 L 34 0 L 46 0', up: 'translate(0 0)' },
  stand: { chair: '', legs: 'M-8 -66 L -10 0 L -20 0 M8 -66 L 10 0 L 20 0', up: 'translate(0 -8)' },
};
type BodyName = keyof typeof BODY;

const ARM: Record<string, [string, number, number]> = {
  type: ['M8 -120 C 22 -102, 38 -94, 52 -92', 54, -92], type2: ['M8 -120 C 22 -104, 38 -98, 52 -97', 54, -97],
  talk: ['M8 -120 C 24 -116, 36 -124, 44 -136', 46, -138], talk2: ['M8 -120 C 24 -112, 38 -116, 48 -126', 50, -128],
  wave: ['M8 -120 C 24 -130, 30 -148, 28 -166', 28, -170], wave2: ['M8 -120 C 28 -128, 38 -144, 42 -160', 43, -164],
  phone: ['M8 -120 C 26 -112, 24 -138, 14 -150', 12, -152],
  rest: ['M8 -120 C 14 -98, 20 -84, 30 -78', 32, -77],
  cook: ['M8 -120 C 24 -108, 40 -104, 54 -110', 56, -111], cook2: ['M8 -120 C 24 -112, 40 -110, 54 -118', 56, -119],
};
type ArmName = 'type' | 'talk' | 'wave' | 'phone' | 'rest' | 'cook';
const ALT: Partial<Record<string, string>> = { type: 'type2', talk: 'talk2', wave: 'wave2', cook: 'cook2' };
const HEADSET = 'M-17 -152 C -17 -178, 17 -178, 17 -152 M17 -148 C 17 -138, 11 -134, 4 -135';

/* ---------- things that fly between rooms ---------- */

type Shape = { d: string; fill: string; d2?: string; fill2?: string };
const SH = {
  doc: { d: 'M-11 -14 L11 -14 L11 14 L-11 14 Z', fill: '#FFFFFF', d2: 'M-6 -6 L6 -6 M-6 0 L6 0 M-6 6 L2 6' },
  lockdoc: { d: 'M-11 -14 L11 -14 L11 14 L-11 14 Z', fill: '#FFFFFF', d2: 'M-7 -2 L7 -2 L7 10 L-7 10 Z M-4 -2 L-4 -7 C -4 -12, 4 -12, 4 -7 L4 -2', fill2: '#FFE45C' },
  user: { d: `${circ(0, -4, 7)} M-11 12 C -11 2, 11 2, 11 12`, fill: '#FFB3C7' },
  film: { d: 'M-15 -10 L15 -10 L15 10 L-15 10 Z', fill: '#FFFFFF', d2: 'M-4 -6 L-4 6 L6 0 Z', fill2: '#E4572E' },
  ring: { d: `${circ(0, 0, 9)} M-16 -10 C -22 -4, -22 4, -16 10 M16 -10 C 22 -4, 22 4, 16 10`, fill: '#2D5BD7' },
  sms: { d: 'M-14 -10 L14 -10 L14 6 L-2 6 L-8 12 L-8 6 L-14 6 Z', fill: '#CFE8D6', d2: 'M-7 -2 l3 3 l7 -7' },
  mail: { d: 'M-14 -10 L14 -10 L14 10 L-14 10 Z', fill: '#FFFFFF', d2: 'M-14 -10 L0 2 L14 -10' },
  bottle: { d: 'M-5 -14 L5 -14 L5 -8 L10 -3 L10 14 L-10 14 L-10 -3 L-5 -8 Z', fill: '#E3C9F3', d2: 'M-6 2 L6 2' },
  photo: { d: 'M-14 -11 L14 -11 L14 11 L-14 11 Z', fill: '#FFFFFF', d2: 'M-12 8 L-4 -2 L2 4 L6 0 L12 8 Z', fill2: '#CFE8D6' },
} satisfies Record<string, Shape>;
type ShapeName = keyof typeof SH;

/* ---------- rooms ---------- */

type Win = { win: string; winFill: string; winDeco: string; decoFill: string };
const sunWin = (x: number): Win => ({ win: BOX(x, 84, x + 100, 160), winFill: '#DCEEFB', winDeco: `${circ(x + 70, 112, 13)} M${x + 50} 84 L${x + 50} 160`, decoFill: '#FFE45C' });
const moonWin = (x: number): Win => ({ win: BOX(x, 84, x + 100, 160), winFill: '#2B2F4A', winDeco: `${circ(x + 70, 110, 11)} M${x + 22} 104 l0 8 M${x + 18} 108 l8 0 M${x + 34} 132 l0 6 M${x + 31} 135 l6 0`, decoFill: '#EDEAFB' });
const duskWin = (x: number): Win => ({ win: BOX(x, 84, x + 100, 160), winFill: '#FFD9B3', winDeco: `M${x + 50} 84 L${x + 50} 160`, decoFill: 'none' });
const noWin = (): Win => ({ win: '', winFill: 'none', winDeco: '', decoFill: 'none' });
const ROOMS: Pt[] = [[20, 380], [380, 740], [740, 1080]];

/* ---------- story types ---------- */

type Line = { who: number | 'agent'; at: number; say: string };
type Mover = { path: Pt[]; shape: ShapeName; after?: ShapeName; at?: number; from: number; to: number };
type Step = { tag: string; focus: number[] | null; cap: string; lines?: Line[]; movers?: Mover[]; arms?: Record<number, ArmName> };
type Person = { x: number; shirt: string; hair: HairName; body: BodyName; arm: ArmName; glasses?: boolean; headset?: boolean; me?: boolean; flip?: boolean; show?: number[] };
type Row = { k: string; v: string; c: string };
type Card = { x: number; y: number; w: number; title: string; stamp?: string; rows: Row[] };

export type Company = {
  name: string; years: string; result: string; summary: string; role: string; dates: string; place: string; stack: string; badge: string; aria: string;
  rooms: { sign: string; w: Win }[];
  props: Prop[];
  texts?: { x: number; y: number; size: number; t: string }[];
  people: Person[];
  agentAt?: Pt;
  steps: Step[];
  cards?: (st: number, p: number) => Card[];
  dyn?: (st: number, p: number, f: number) => Prop[];
};

/* ---------- the four stories ---------- */

export const COMPANIES: Company[] = [
  {
    name: 'trippl', years: '2025 to now', result: 'crm + investments in sync',
    summary: 'A finance firm’s CRM and investment platform kept disagreeing, so a team re-typed customer details by hand. I found the gap and made them sync both ways. Now nobody types anything twice.',
    role: 'Software Engineer', dates: 'Jun 2025 to now',
    place: 'Trippl is an IT services company in Auckland. This story is from one of our clients, a finance firm.',
    stack: 'Azure · Node · NestJS · two-way CRM ↔ investment platform sync', badge: 'recognised for ownership',
    aria: 'A New Zealand finance firm. A new investor is added to the CRM, but the investment team has to re-type everything into the investment platform, and later changes there never reach the CRM. Abhishek and the Trippl team connect the two so every change flows both ways and both records match.',
    rooms: [{ sign: 'onboarding team', w: noWin() }, { sign: 'investment team', w: noWin() }, { sign: 'trippl · my desk', w: sunWin(770) }],
    props: [
      DESK(130, 250), MON(150, 230),
      DESK(470, 730), MON(540, 640),
      DESK(870, 1060), MON(950, 1040),
      P('M190 282 L190 236 L995 236 L995 282 M590 282 L590 236', 'none', MUTED, 2, '5 7'),
    ],
    people: [
      { x: 96, shirt: '#FFE45C', hair: 'bun', body: 'sit', arm: 'type' },
      { x: 320, shirt: '#E3C9F3', hair: 'curly', body: 'stand', arm: 'rest', flip: true },
      { x: 430, shirt: '#FFB3C7', hair: 'long', body: 'sit', arm: 'type' },
      { x: 830, shirt: '#C9D9F3', hair: 'short', glasses: true, body: 'sit', arm: 'type', me: true },
    ],
    steps: [
      { tag: 'the problem', focus: [0], cap: 'a new investor signs up with the firm. their details go into the crm.',
        lines: [{ who: 1, at: 0.05, say: 'i’d like to open an investment account' }, { who: 0, at: 0.5, say: 'done, you’re in our crm!' }] },
      { tag: 'the problem', focus: [1], cap: 'but the investment platform has no idea they exist. so the team types everything in again, by hand. it’s slow, and typos sneak in.',
        lines: [{ who: 2, at: 0.1, say: 'typing it all in… again' }] },
      { tag: 'the problem', focus: [0, 1], cap: 'it breaks the other way too. a new deposit, a new address, an approved account. it all happens on the investment platform, and the crm never hears about it.',
        lines: [{ who: 2, at: 0.05, say: 'new deposit, new address, account approved' }, { who: 0, at: 0.55, say: 'wait, our crm still says pending?' }] },
      { tag: 'what i did', focus: null, cap: 'i found the gap, went through the logs and fixed the integration. now when the crm changes, the investment platform knows. and when the investment platform changes, the crm knows too.',
        movers: [
          { path: [[190, 282], [190, 236], [995, 236], [995, 282]], shape: 'doc', from: 0.6, to: 0.72 },
          { path: [[995, 282], [995, 236], [590, 236], [590, 282]], shape: 'doc', from: 0.72, to: 0.81 },
          { path: [[590, 282], [590, 236], [995, 236], [995, 282]], shape: 'doc', from: 0.82, to: 0.9 },
          { path: [[995, 282], [995, 236], [190, 236], [190, 282]], shape: 'doc', from: 0.9, to: 0.98 }],
        lines: [{ who: 3, at: 0.03, say: 'found it. the platforms aren’t talking.' }, { who: 3, at: 0.25, say: 'digging through the logs…' }, { who: 3, at: 0.5, say: 'fixed! everything syncs now' }] },
      { tag: 'the result', focus: null, cap: 'now every team sees the same customer. nobody types things twice, and the firm can grow without drowning in manual work. i looked after it from start to finish.',
        lines: [{ who: 2, at: 0.05, say: 'all our platforms are in sync!' }, { who: 0, at: 0.4, say: 'no more chasing anyone for updates!' }, { who: 3, at: 0.72, say: 'happy teams :)' }] },
    ],
    cards(st, p) {
      const synced = st === 4 || (st === 3 && p > 0.97);
      const invFixed = st === 4 || (st === 3 && p > 0.81);
      const changed = st >= 2;
      const stale = changed && (st > 2 || p > 0.5);
      const invTyped = st === 1 ? p : 1;
      let crmRows: Row[] = [
        { k: 'name', v: 'Sam Lee', c: INK },
        { k: 'address', v: synced ? '8 Rimu Rd' : '12 Kauri St', c: synced ? GREEN : stale ? RED : INK },
        { k: 'invested', v: synced ? '$5,000' : 'none yet', c: synced ? GREEN : stale ? RED : MUTED },
        { k: 'status', v: synced ? 'active' : 'pending', c: synced ? GREEN : stale ? RED : INK },
      ];
      if (st === 0 && p < 0.45) crmRows = crmRows.slice(0, Math.max(1, Math.floor(p * 9)));
      let invRows: Row[];
      if (st === 0) invRows = [{ k: '', v: 'no record of Sam yet', c: MUTED }];
      else {
        invRows = [];
        if (invTyped > 0.15) invRows.push({ k: 'name', v: invFixed ? 'Sam Lee' : 'Sam Le', c: invFixed ? GREEN : invTyped > 0.6 ? RED : INK });
        if (invTyped > 0.45) invRows.push({ k: 'address', v: changed ? '8 Rimu Rd' : '12 Kauri St', c: changed && synced ? GREEN : INK });
        if (invTyped > 0.7) invRows.push({ k: 'invested', v: changed ? '$5,000' : 'none yet', c: changed ? (synced ? GREEN : INK) : MUTED });
        if (invTyped > 0.85) invRows.push({ k: 'status', v: changed ? 'active' : 'pending', c: changed && synced ? GREEN : INK });
        if (!invRows.length) invRows = [{ k: '', v: 'typing…', c: MUTED }];
      }
      const stamp = synced ? 'in sync ✓' : '';
      return [
        { x: 40, y: 82, w: 300, title: 'crm · Sam Lee', stamp, rows: crmRows },
        { x: 400, y: 82, w: 320, title: 'investment platform', stamp, rows: invRows },
      ];
    },
    dyn(st, p, f) {
      const out: Prop[] = [P('M162 296 L218 296 M162 308 L210 308 M162 320 L216 320', 'none', INK, 1.6)];
      if (st === 1 || st === 2) {
        out.push(P(MESS.replace(/(\d+) (\d+)/g, (_m, a, b) => `${Number(a) + 350} ${Number(b) - 82}`), '#FFFFFF', INK, 1.4));
        const dy = (f % 20) * 0.8; // a bead of sweat
        out.push(P(`M452 ${262 + dy} C 448 ${270 + dy}, 456 ${272 + dy}, 452 ${262 + dy} Z`, '#C9D9F3', '#2D5BD7', 1.6));
      }
      if (st === 1) out.push(P(`M554 296 L${(554 + 70 * p).toFixed(0)} 296 M554 310 L${(554 + 55 * p).toFixed(0)} 310`, 'none', INK, 1.6));
      if (st >= 2) out.push(P('M554 296 L624 296 M554 310 L609 310', 'none', INK, 1.6));
      if (st === 3 && p < 0.5) {
        const red = p < 0.25 ? 2 : 1, sc = 296 + (Math.floor(f / 2) % 4) * 8;
        out.push(P('M962 290 L1028 290 M962 298 L1016 298 M962 306 L1024 306 M962 314 L1008 314 M962 322 L1022 322', 'none', MUTED, 1.4));
        out.push(P('M962 306 L1024 306' + (red > 1 ? ' M962 322 L1022 322' : ''), 'none', RED, 2.2));
        if (p >= 0.25) out.push(P(`${circ(1000, sc, 7)} M1005 ${sc + 5} L1011 ${sc + 11}`, 'none', '#2D5BD7', 2));
      } else if (st === 3) {
        out.push(P('M966 296 L990 296 M1000 296 L1024 296 M966 316 L1024 316', 'none', GREEN, 2.4), P('M984 290 l-6 6 l6 6 M1006 310 l6 6 l-6 6', 'none', GREEN, 2));
      } else out.push(P('M962 296 L1010 296 M962 308 L1024 308 M962 320 L996 320', 'none', MUTED, 1.6));
      if (st === 4) {
        out.push(P('M1012 92 L1018 106 M1028 92 L1022 106', 'none', INK, 2), P(circ(1020, 114, 10), '#FFE45C'));
        const cf = ['#FFB3C7', '#FFE45C', '#C9D9F3', '#CFE8D6'];
        for (let k = 0; k < 10; k++) {
          const cx = 400 + k * 60 + (k % 3) * 9, cy = 50 + ((f * 2 + k * 23) % 110);
          out.push(P(BOX(cx, cy, cx + 6, cy + 9), cf[k % 4], 'none', 0));
        }
      }
      return out;
    },
  },
  {
    name: 'superdash', years: '2024 to 25', result: '+20% calls end in a booking',
    summary: 'Clinics used an AI phone agent, but it often failed to book the appointment. I reworked how it finds and books free slots, and 20% more calls now end in a booking.',
    role: 'Software Engineer', dates: 'Nov 2024 to Jun 2025', place: 'Bengaluru, India. A voice AI company.',
    stack: 'Node · TypeScript · telephony · reporting APIs · Azure Form Recognizer', badge: '',
    aria: 'A patient calls a clinic after hours. Superdash’s AI voice agent answers but the booking fails and the clinic misses the patient. Abhishek reworks how the agent checks free slots and adds call reports; now the agent books the appointment in one call.',
    rooms: [{ sign: 'a patient · at home', w: moonWin(50) }, { sign: 'the clinic', w: noWin() }, { sign: 'my desk · superdash', w: duskWin(770) }],
    props: [
      P('M60 380 L60 342 C 60 332, 72 332, 72 342 L72 360 L260 360 L260 342 C 260 332, 272 332, 272 342 L272 380 Z M70 380 L70 412 M262 380 L262 412', '#E3C9F3'),
      P('M310 412 L310 260 M296 260 L324 260 L318 236 L302 236 Z'),
      P(BOX(420, 96, 470, 146), '#FFFFFF'), P('M438 106 L452 106 L452 114 L460 114 L460 128 L452 128 L452 136 L438 136 L438 128 L430 128 L430 114 L438 114 Z', '#CFE8D6'),
      P(BOX(470, 330, 720, 420), '#FFFFFF'),
      P(BOX(570, 280, 630, 330), '#FFFFFF'), P(circ(600, 300, 13), '#C9D9F3'), P(`${circ(595, 297, 2)} ${circ(605, 297, 2)}`, INK), P('M595 305 C 598 308, 602 308, 605 305'),
      P(BOX(560, 86, 720, 170), '#FFFFFF'), P(BOX(560, 86, 720, 104), '#E4572E'), P('M560 137 L720 137 M613 104 L613 170 M666 104 L666 170'),
      DESK(870, 1060), MON(940, 1050, 270),
    ],
    people: [
      { x: 140, shirt: '#E3C9F3', hair: 'long', body: 'sofa', arm: 'phone' },
      { x: 520, shirt: '#CFE8D6', hair: 'short', body: 'stand', arm: 'rest', show: [1] },
      { x: 830, shirt: '#C9D9F3', hair: 'short', glasses: true, body: 'sit', arm: 'type', headset: true, me: true },
    ],
    agentAt: [600, 274],
    steps: [
      { tag: 'the problem', focus: [0, 1], cap: '7pm. a patient calls the clinic. reception has gone home.',
        movers: [{ path: [[152, 268], [360, 190], [600, 280]], shape: 'ring', from: 0.05, to: 0.45 }],
        lines: [{ who: 0, at: 0.05, say: 'can i see the doctor tomorrow?' }] },
      { tag: 'the problem', focus: [1], cap: 'superdash’s ai agent picks up, but the booking often fails. the next morning, the clinic wonders where everyone went.',
        lines: [{ who: 'agent', at: 0.05, say: 'sorry, i couldn’t book that' }, { who: 1, at: 0.55, say: 'why did we miss these calls?' }] },
      { tag: 'what i did', focus: [2], cap: 'i reworked how the agent finds free slots and books them. i also built reports, so clinics can see every call.',
        lines: [{ who: 2, at: 0.3, say: 'checking free slots properly now' }] },
      { tag: 'after', focus: [0, 1], cap: 'same call, new ending. the agent finds a free slot, books it, and the patient gets a text to confirm.',
        movers: [{ path: [[600, 280], [360, 190], [152, 268]], shape: 'sms', from: 0.7, to: 0.95 }],
        lines: [{ who: 0, at: 0.05, say: 'tomorrow morning?' }, { who: 'agent', at: 0.35, say: '10am is booked. see you then!' }] },
      { tag: 'the result', focus: null, cap: '20% more calls now end in a booked appointment. the clinic gets patients it used to miss.',
        lines: [{ who: 2, at: 0.1, say: '+20% calls end in a booking' }] },
    ],
    dyn(st, p) {
      const out: Prop[] = [];
      if (st === 1 && p > 0.1) out.push(cross(586, 154));
      if ((st === 3 && p > 0.45) || st === 4) out.push(tick(578, 116));
      if (st === 2) out.push(P('M954 286 L1036 286 M954 300 L990 300 M1000 300 L1036 300', 'none', '#2D5BD7', 2.2), tick(1010, 312));
      else if (st === 4) out.push(P('M954 322 L972 314 L988 316 L1004 300 L1036 288', 'none', GREEN, 2.8));
      else out.push(P('M954 296 L1020 296 M954 310 L1036 310', 'none', MUTED, 1.6));
      return out;
    },
  },
  {
    name: 'useready', years: '2023 to 24', result: '10,000+ reports a month',
    summary: 'A bank needed a private report for each of its 10,000+ customers every month. We built a feature that makes them all in one run, encrypts them and delivers them safely.',
    role: 'Software Engineer', dates: 'Feb 2023 to Nov 2024',
    place: 'Bengaluru, India. A data and analytics company. I worked on Pixel Perfect, and this client was a bank in the Philippines.',
    stack: 'Pixel Perfect for Tableau · Node microservice · Python · SFTP (GoAnywhere)', badge: 'two spot awards',
    aria: 'Abhishek and a teammate work on Pixel Perfect, a product for print-ready Tableau reports. A bank in the Philippines needs a private report for each of its 10,000+ customers every month. They build a feature that generates every report in one run, encrypts each file and drops it into the bank’s SFTP folder, and the bank sends them on to customers by email or post.',
    rooms: [{ sign: 'useready · bengaluru', w: noWin() }, { sign: 'the bank · philippines', w: noWin() }, { sign: 'the bank’s customers', w: sunWin(770) }],
    props: [
      DESK(130, 310), MON(150, 205), MON(250, 305),
      P('M440 122 L660 122 L550 84 Z', '#FFFFFF'), P('M456 128 L456 168 M496 128 L496 168 M536 128 L536 168 M576 128 L576 168 M616 128 L616 168 M646 128 L646 168'), P(BOX(440, 168, 660, 180), '#FFFFFF'),
      DESK(470, 620), MON(500, 580),
      P(BOX(640, 250, 710, 420), '#FFFFFF'), P('M640 290 L710 290 M640 330 L710 330 M640 370 L710 370'), P(`${circ(698, 270, 4)} ${circ(698, 310, 4)} ${circ(698, 350, 4)}`, GREEN),
      P('M1010 420 L1010 336 M984 306 L1040 306 L1040 336 L984 336 Z M1040 312 L1052 312 L1052 300', '#FFFFFF'),
      P('M364 340 L364 236 L675 236 L675 250', 'none', MUTED, 2, '5 7'),
      P('M710 300 C 760 300, 770 236, 840 236 L1012 236 L1012 306', 'none', MUTED, 2, '5 7'),
    ],
    texts: [{ x: 675, y: 404, size: 16, t: 'secure folder' }],
    people: [
      { x: 96, shirt: '#C9D9F3', hair: 'short', glasses: true, body: 'sit', arm: 'type', me: true },
      { x: 220, shirt: '#CFE8D6', hair: 'long', body: 'sit', arm: 'type' },
      { x: 430, shirt: '#F3C9A9', hair: 'bun', body: 'sit', arm: 'type' },
      { x: 880, shirt: '#FFE45C', hair: 'curly', body: 'stand', arm: 'phone' },
    ],
    steps: [
      { tag: 'the problem', focus: [0, 1], cap: 'pixel perfect was our product for designing print-ready reports. one of our clients, a bank in the philippines, sends every customer a report each month.',
        lines: [{ who: 2, at: 0.05, say: 'every customer needs their monthly report' }, { who: 1, at: 0.55, say: 'that’s 10,000+ of them!' }] },
      { tag: 'the problem', focus: [0, 1], cap: 'each one is full of private financial data. making them and moving them around safely took a lot of manual work.',
        lines: [{ who: 2, at: 0.05, say: 'and they all have to stay private' }, { who: 1, at: 0.5, say: 'by hand, this takes weeks' }] },
      { tag: 'what i did', focus: [0], cap: 'we built a feature that generates every report straight from pixel perfect, all in one run.',
        lines: [{ who: 0, at: 0.3, say: 'one run makes them all' }] },
      { tag: 'what i did', focus: [0, 1], cap: 'each report is locked with encryption and dropped into a secure folder at the bank, ready to send.',
        movers: [
          { path: [[364, 340], [364, 236], [675, 236], [675, 250]], shape: 'doc', after: 'lockdoc', at: 0.22, from: 0.05, to: 0.4 },
          { path: [[364, 340], [364, 236], [675, 236], [675, 250]], shape: 'doc', after: 'lockdoc', at: 0.22, from: 0.4, to: 0.72 }],
        lines: [{ who: 0, at: 0.05, say: 'encrypting each one…' }, { who: 2, at: 0.75, say: 'all here, all encrypted' }] },
      { tag: 'the result', focus: null, cap: 'the bank emails or posts them to customers, on time every month. along the way i fixed a login security bug that kept blocking our releases, and picked up two spot awards.',
        movers: [{ path: [[710, 300], [770, 250], [840, 236], [1012, 236], [1012, 306]], shape: 'mail', from: 0.15, to: 0.55 }],
        lines: [{ who: 3, at: 0.6, say: 'my monthly statement is here!' }, { who: 0, at: 0.05, say: 'oh, and that login bug? fixed.' }] },
    ],
    cards(st, p) {
      const made = st < 2 ? 0 : st === 2 ? Math.min(10000, Math.floor(clamp((p - 0.1) / 0.7, 0, 1) * 10000)) : 10000;
      const enc = st < 3 ? 0 : st === 3 ? clamp(p / 0.72, 0, 1) : 1;
      const fmt = (n: number) => (n >= 10000 ? '10,000+' : n.toLocaleString('en-US'));
      const inSftp = (st === 3 && p > 0.75) || st === 4;
      const sent = st === 4 && p > 0.55;
      return [{ x: 40, y: 82, w: 320, title: 'this month’s run', stamp: st === 4 ? 'done ✓' : '', rows: [
        { k: 'reports made', v: made ? fmt(made) : st < 2 ? 'by hand…' : '0', c: made >= 10000 ? GREEN : made ? INK : MUTED },
        { k: 'encrypted', v: enc >= 1 ? 'all ✓' : enc > 0 ? `${Math.round(enc * 100)}%` : 'not yet', c: enc >= 1 ? GREEN : enc > 0 ? INK : MUTED },
        { k: 'in the bank’s folder', v: inSftp ? 'yes ✓' : 'not yet', c: inSftp ? GREEN : MUTED },
        { k: 'sent to customers', v: sent ? 'yes ✓' : 'not yet', c: sent ? GREEN : MUTED },
      ] }];
    },
    dyn(st, p) {
      const out: Prop[] = [];
      if (st <= 1) out.push(P(MESS, '#FFFFFF', INK, 1.6));
      else {
        const n = st === 2 ? Math.min(6, Math.floor(p * 7)) : 6;
        for (let k = 0; k < n; k++) out.push(P(BOX(344, 406 - k * 12, 384, 418 - k * 12), '#FFFFFF', INK, 1.6));
      }
      out.push(st >= 2 ? P('M160 292 L196 292 M160 304 L190 304 M160 316 L196 316', 'none', '#2D5BD7', 2) : P('M160 304 L196 304', 'none', MUTED, 2, '4 5'));
      out.push(P('M262 292 L296 292 M262 304 L290 304 M262 316 L294 316', 'none', INK, 1.6));
      if ((st === 3 && p > 0.75) || st === 4) out.push(tick(530, 300));
      if (st === 4 && p > 0.55) out.push(P('M990 296 L1006 296 L1006 306', 'none', RED, 2));
      return out;
    },
  },
  {
    name: 'fleapo', years: '2021 to 23', result: '+25% sales for creators',
    summary: 'A perfume brand wanted creators to promote it, but joining and making videos was slow. I built the sign-up flow and a pipeline that makes their videos and captions for them. Their sales went up 25%.',
    role: 'Full Stack Developer', dates: 'Sep 2021 to Feb 2023',
    place: 'Fleapo, Kolkata. A service company. My client was Scentcraft, a custom fragrance brand from Italy.',
    stack: 'React · Node · MongoDB · Tolstoy · After Effects script · OpenAI', badge: '',
    aria: 'Scentcraft lets people design their own perfume. To grow, they send influencers a custom scent to try. Abhishek builds an onboarding platform for creators and a pipeline that turns their uploaded photos into finished videos from templates, with post copy written by OpenAI. Creators post straight away and sell 25% more.',
    rooms: [{ sign: 'an influencer’s room', w: noWin() }, { sign: 'fleapo · kolkata', w: noWin() }, { sign: 'scentcraft · italy', w: noWin() }],
    props: [
      P(circ(120, 236, 56), '#FFF3B0'), P(circ(120, 236, 42), '#FFFDF8'), P('M120 292 L120 420', 'none', MUTED, 2),
      DESK(170, 360), P('M230 340 L236 300 L320 300 L326 340 Z', '#FFFFFF'),
      DESK(470, 600), MON(490, 580),
      P(BOX(610, 250, 730, 340), '#FFFFFF'), P('M624 340 L624 420 M716 340 L716 420'),
      DESK(830, 1060), MON(860, 960),
      P('M970 150 L1066 150'), P('M980 150 L980 132 L986 126 L992 132 L992 150 Z M1008 150 L1008 128 L1016 120 L1024 128 L1024 150 Z M1040 150 L1040 134 L1045 129 L1050 134 L1050 150 Z', '#E3C9F3'),
      P('M278 300 L278 236 L910 236 L910 282 M535 282 L535 236 M670 250 L670 236', 'none', MUTED, 2, '5 7'),
    ],
    texts: [{ x: 670, y: 332, size: 16, t: 'pipeline' }],
    people: [
      { x: 130, shirt: '#FFB3C7', hair: 'long', body: 'sit', arm: 'type' },
      { x: 430, shirt: '#C9D9F3', hair: 'short', glasses: true, body: 'sit', arm: 'type', me: true },
      { x: 790, shirt: '#CFE8D6', hair: 'bun', body: 'sit', arm: 'type' },
    ],
    steps: [
      { tag: 'the problem', focus: [0, 2], cap: 'scentcraft lets people design their own perfume. you pick the notes you love on screen, and they make it for you. they wanted influencers to spread the word.', arms: { 0: 'phone' },
        lines: [{ who: 2, at: 0.05, say: 'let’s send creators their own scent' }, { who: 0, at: 0.5, say: 'ooh, i’d love to try one!' }] },
      { tag: 'the problem', focus: [0, 2], cap: 'but signing creators up meant endless emails. then every creator had to shoot, edit and write their own posts. it was slow, and nothing looked the same.',
        lines: [{ who: 0, at: 0.05, say: 'so many emails just to sign up…' }, { who: 0, at: 0.45, say: 'and now i edit every video myself' }, { who: 2, at: 0.7, say: 'this won’t scale by hand' }] },
      { tag: 'what i did', focus: null, cap: 'i built an onboarding platform. creators sign up, pick their notes, and their custom scent is sent out to try.',
        movers: [
          { path: [[278, 300], [278, 236], [535, 236], [535, 282]], shape: 'user', from: 0.04, to: 0.3 },
          { path: [[535, 282], [535, 236], [910, 236], [910, 282]], shape: 'user', from: 0.32, to: 0.55 },
          { path: [[910, 282], [910, 236], [278, 236], [278, 300]], shape: 'bottle', from: 0.62, to: 0.9 }],
        lines: [{ who: 1, at: 0.28, say: 'you’re in! pick your notes' }, { who: 2, at: 0.58, say: 'her scent is on its way' }, { who: 0, at: 0.9, say: 'it’s here!' }] },
      { tag: 'what i did', focus: [0, 1], cap: 'next she uploads a few photos. my pipeline drops them into ready-made video templates, and ai writes her captions.', arms: { 0: 'phone' },
        movers: [
          { path: [[278, 300], [278, 236], [670, 236], [670, 250]], shape: 'photo', from: 0.04, to: 0.3 },
          { path: [[670, 250], [670, 236], [278, 236], [278, 300]], shape: 'film', from: 0.62, to: 0.86 }],
        lines: [{ who: 1, at: 0.38, say: 'video and caption, done' }, { who: 0, at: 0.86, say: 'it’s ready already?!' }] },
      { tag: 'the result', focus: null, cap: 'creators got a finished video and caption to post straight away, and their sales went up 25%.', arms: { 0: 'wave' },
        lines: [{ who: 0, at: 0.05, say: 'posted!' }, { who: 2, at: 0.35, say: 'orders are coming in' }, { who: 1, at: 0.65, say: '+25% sales for creators' }] },
    ],
    cards(st, p) {
      const signed = st > 2 || (st === 2 && p > 0.3), notes = st > 2 || (st === 2 && p > 0.5), sent = st > 2 || (st === 2 && p > 0.9);
      const up = st > 3 || (st === 3 && p > 0.3), vid = st > 3 || (st === 3 && p > 0.5), cap = st > 3 || (st === 3 && p > 0.6);
      const rendering = st === 3 && p > 0.3 && p <= 0.5;
      return [
        { x: 40, y: 82, w: 320, title: 'creator · @mia.makes', stamp: sent ? 'onboarded ✓' : '', rows: [
          { k: 'signed up', v: signed ? 'yes ✓' : st === 1 ? 'emails…' : 'not yet', c: signed ? GREEN : MUTED },
          { k: 'her notes', v: notes ? 'vanilla, cedar, bergamot' : '…', c: notes ? INK : MUTED },
          { k: 'custom scent', v: sent ? (st >= 3 || p > 0.95 ? 'arrived ✓' : 'on its way') : 'not yet', c: sent ? GREEN : MUTED },
        ] },
        { x: 400, y: 82, w: 320, title: 'post pipeline', stamp: st === 4 ? 'posted ✓' : '', rows: [
          { k: 'photos', v: up ? '3 uploaded' : st === 1 ? 'shot by hand' : '…', c: up ? INK : MUTED },
          { k: 'video', v: vid ? 'made from a template ✓' : rendering ? 'rendering…' : st === 1 ? 'edited by hand' : '…', c: vid ? GREEN : rendering ? INK : MUTED },
          { k: 'caption', v: cap ? 'written by ai ✓' : st === 1 ? 'written by hand' : '…', c: cap ? GREEN : MUTED },
        ] },
      ];
    },
    dyn(st, p, f) {
      const spin = st === 3 && p > 0.3 && p < 0.62 ? f * 0.25 : 0;
      const out: Prop[] = [P(gear(650, 292, 18, spin), '#FFFFFF'), P(gear(696, 298, 13, -spin * 1.3), '#FFFFFF')];
      out.push(P(`${circ(884, 300, 7)} ${circ(906, 296, 7)} ${circ(928, 304, 7)}`, '#FFE45C'), P(circ(950, 296, 6), '#E3C9F3'));
      out.push(st >= 2 ? P('M876 320 L940 320', 'none', GREEN, 2.4) : P('M876 320 L940 320', 'none', MUTED, 2, '4 4'));
      if (st === 1) {
        const px = 244 + (f % 20) * 3.4;
        out.push(P('M244 312 L262 312 M266 312 L290 312 M294 312 L312 312', 'none', '#E4572E', 4), P('M244 324 L300 324', 'none', '#2D5BD7', 4), P(`M${px} 306 L${px} 332`, 'none', INK, 1.6));
        const ex = 160 + (f % 30) * 2;
        out.push(P(`M${ex} 214 l14 0 l0 10 l-14 0 Z M${ex} 214 l7 6 l7 -6`, '#FFFFFF', INK, 1.6));
      }
      if (st >= 2) out.push(P('M504 292 L566 292 M504 304 L552 304 M504 316 L560 316', 'none', INK, 1.6));
      if (st > 2 || (st === 2 && p > 0.92)) out.push(P('M332 340 L332 324 L336 320 L340 324 L340 340 Z', '#E3C9F3', INK, 1.6));
      if (st === 4) out.push(P('M876 316 L892 308 L906 310 L922 296 L944 286', 'none', GREEN, 2.8));
      return out;
    },
  },
];

/** Frames (at ~60ms each) spent on one story step. */
export const STEP = 105;

/* ---------- frame → drawable scene ---------- */

type Bubble = { x: number; y: number; w: number; say: string; fill: string; ink: string; ax: number };

function bubble(x: number, headTop: number, say: string, fill: string, ink: string): Bubble {
  const w = Math.max(110, say.length * 10.5 + 28);
  return { x: clamp(x - w / 2, 26, 1074 - w), y: headTop - 62, w, say, fill, ink, ax: x };
}

/**
 * Frame → everything the SVG and its HTML overlays draw. On narrow screens
 * (`narrow`) the camera zooms into the one room where the action is, so the
 * cards and speech bubbles stay readable.
 */
export function computeScene(ci: number, sf: number, f: number, narrow = false) {
  const c = COMPANIES[ci];
  const n = c.steps.length;
  const st = Math.floor(sf / STEP) % n;
  const p = (sf % STEP) / STEP;
  const step = c.steps[st];

  // Camera: the whole 1100-wide set, or just one room.
  let vx = 0, vw = 1100;
  if (narrow) {
    let rx: number | null = null, ri = 0;
    for (const ln of step.lines ?? []) if (p >= ln.at) rx = ln.who === 'agent' ? c.agentAt![0] : c.people[ln.who].x;
    if (rx !== null) ROOMS.forEach((r, i) => { if (rx! >= r[0] && rx! < r[1]) ri = i; });
    else if (step.focus) ri = step.focus[0];
    vx = ROOMS[ri][0];
    vw = ROOMS[ri][1] - ROOMS[ri][0];
  }
  const k = 1100 / vw; // overlay text scale
  // Overlays are positioned in % of the visible viewBox (height is always 460).
  const pctX = (x: number) => (((x - vx) / vw) * 100).toFixed(2);
  const pctW = (w: number) => ((w / vw) * 100).toFixed(2);
  const pctY = (y: number) => (y / 4.6).toFixed(2);

  const rooms = ROOMS.map((r, i) => ({ ...c.rooms[i].w, wall: i < 2 ? `M${r[1]} 40 L${r[1]} 420` : '', sign: c.rooms[i].sign, cx: (r[0] + r[1]) / 2 }));
  const dims = step.focus ? ROOMS.flatMap((r, i) => (step.focus!.includes(i) ? [] : [{ x: r[0] + 2, w: r[1] - r[0] - 3 }])) : [];

  // A newer line replaces any older bubble it would collide with.
  let bubbles: Bubble[] = [];
  const place = (b: Bubble) => {
    bubbles = bubbles.filter((o) => !(b.x < o.x + o.w && o.x < b.x + b.w && Math.abs(b.y - o.y) < 46));
    bubbles.push(b);
  };
  const speaking: Record<number, boolean> = {};
  for (const ln of step.lines ?? []) {
    if (p < ln.at) continue;
    if (ln.who === 'agent') {
      const [ax, ay] = c.agentAt!;
      place(bubble(ax, ay + 8, ln.say, '#2D5BD7', '#FFFFFF'));
      continue;
    }
    const pp = c.people[ln.who];
    const lift = pp.body === 'stand' ? 8 : 0;
    place(bubble(pp.x, 420 - 167 - lift, ln.say, '#FFFFFF', INK));
    speaking[ln.who] = p - ln.at < 0.35;
  }

  const people = c.people.map((pp, i) => {
    const isSpeaking = !!speaking[i];
    let armName: string = step.arms?.[i] ?? pp.arm;
    if (isSpeaking && (armName === 'type' || armName === 'rest')) armName = 'talk';
    if (Math.floor(f / 6) % 2 && ALT[armName]) armName = ALT[armName]!;
    const [arm, hx, hy] = ARM[armName];
    const b = BODY[pp.body];
    return {
      key: i,
      op: !pp.show || pp.show.includes(st) ? 1 : 0,
      tf: `translate(${pp.x} 420)${pp.flip ? ' scale(-1 1)' : ''}`,
      chair: b.chair, legs: b.legs, up: b.up,
      hairBack: HAIR_BACK[pp.hair] ?? '', torso: TORSO, shirt: pp.shirt,
      arm, hand: { x: hx, y: hy },
      hair: HAIR[pp.hair], glasses: !!pp.glasses, headset: pp.headset ? HEADSET : '',
      mouth: isSpeaking && Math.floor(f / 3) % 2 ? 'M-5 -140 C -3 -134, 3 -134, 5 -140 Z' : 'M-5 -141 C -2 -138, 2 -138, 5 -141',
    };
  });

  const movers = (step.movers ?? []).flatMap((m) => {
    if (p < m.from || p > m.to + 0.04) return [];
    const q = clamp((p - m.from) / (m.to - m.from), 0, 1);
    const [x, y] = along(m.path, q);
    const sh: Shape = SH[m.after && q >= (m.at ?? 0) ? m.after : m.shape];
    return [{ tf: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, d: sh.d, fill: sh.fill, d2: sh.d2 ?? '', fill2: sh.fill2 ?? 'none' }];
  });

  const signs = [
    ...rooms.map((r) => ({ l: pctX(r.cx), t: (70 / 4.6 - 1.2).toFixed(2), text: r.sign, fs: +(2.1 * k).toFixed(2) })),
    ...(c.texts ?? []).map((t) => ({ l: pctX(t.x), t: pctY(t.y - 6), text: t.t, fs: +((t.size / 11) * k).toFixed(2) })),
  ];

  return {
    company: c,
    st, p, step,
    rooms, dims, people, movers, signs,
    props: c.props.concat(c.dyn ? c.dyn(st, p, f) : []),
    viewBox: `${vx} 0 ${vw} 460`,
    cardFs: (1.15 * k).toFixed(2),
    bubbleFs: (2 * k).toFixed(2),
    // In the zoomed view, keep only the cards and bubbles of the visible room, nudged inside it.
    cards: (c.cards ? c.cards(st, p) : [])
      .filter((cd) => !narrow || (cd.x >= vx - 30 && cd.x < vx + vw - 60))
      .map((cd) => {
        const w = Math.min(cd.w, vw - 16);
        const x = narrow ? clamp(cd.x, vx + 8, vx + vw - 8 - w) : cd.x;
        return { l: pctX(x), t: pctY(cd.y), wp: pctW(w), title: cd.title, stamp: cd.stamp ?? '', rows: cd.rows };
      }),
    bubbles: bubbles
      .filter((b) => !narrow || (b.ax >= vx && b.ax <= vx + vw))
      .map((b) => {
        const w = Math.min(b.w, vw - 12);
        const x = clamp(b.x, vx + 6, vx + vw - 6 - w);
        return { l: pctX(x), t: pctY(b.y), wp: pctW(w), say: b.say, fill: b.fill, ink: b.ink, tailL: clamp(((b.ax - x) / w) * 100, 8, 92).toFixed(1) };
      }),
  };
}
