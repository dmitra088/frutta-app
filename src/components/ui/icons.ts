export type IconElement =
  | { type: 'path'; d: string }
  | { type: 'circle'; cx: number; cy: number; r: number }
  | { type: 'rect'; x: number; y: number; width: number; height: number; rx?: number };

type IconDefinition = {
  elements: readonly IconElement[];
  linecap?: 'round' | 'butt' | 'square';
  linejoin?: 'round' | 'miter' | 'bevel';
};

const path = (d: string): IconElement => ({ type: 'path', d });
const circle = (cx: number, cy: number, r: number): IconElement => ({ type: 'circle', cx, cy, r });

export const icons = {
  bell: {
    elements: [
      path('M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9'),
      path('M13.7 21a2 2 0 0 1-3.4 0'),
    ],
    linecap: 'round',
    linejoin: 'round',
  },
  menu: {
    elements: [path('M3 6h18'), path('M3 12h18'), path('M3 18h18')],
    linecap: 'round',
  },
  eye: {
    elements: [path('M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z'), circle(12, 12, 3)],
    linecap: 'round',
    linejoin: 'round',
  },
  'eye-off': {
    elements: [
      path('M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94'),
      path('M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19'),
      path('M14.12 14.12a3 3 0 1 1-4.24-4.24'),
      path('M1 1l22 22'),
    ],
    linecap: 'round',
    linejoin: 'round',
  },
  list: {
    elements: [
      path('M8 6h13'),
      path('M8 12h13'),
      path('M8 18h13'),
      path('M3 6h.01'),
      path('M3 12h.01'),
      path('M3 18h.01'),
    ],
    linecap: 'round',
  },
  'chevron-left': {
    elements: [path('M15 18l-6-6 6-6')],
    linecap: 'round',
    linejoin: 'round',
  },
  'chevron-right': {
    elements: [path('M9 6l6 6-6 6')],
    linecap: 'round',
    linejoin: 'round',
  },
  search: {
    elements: [circle(11, 11, 7), path('M21 21l-4-4')],
    linecap: 'round',
  },
  phone: {
    elements: [
      path(
        'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
      ),
    ],
    linecap: 'round',
    linejoin: 'round',
  },
  'map-pin': {
    elements: [path('M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z'), circle(12, 10, 3)],
    linejoin: 'round',
  },
  file: {
    elements: [
      path('M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'),
      path('M14 2v6h6'),
    ],
    linejoin: 'round',
  },
  trash: {
    elements: [
      path('M3 6h18'),
      path('M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'),
      path('M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6'),
    ],
    linecap: 'round',
    linejoin: 'round',
  },
  'check-circle': {
    elements: [circle(12, 12, 10), path('M8 12l3 3 5-5')],
    linecap: 'round',
    linejoin: 'round',
  },
  star: {
    elements: [path('M12 2l3 6.5 7 .6-5.3 4.6 1.6 6.8L12 17.3 5.7 20.6l1.6-6.8L2 9.1l7-.6z')],
  },
  lock: {
    elements: [
      { type: 'rect', x: 4, y: 11, width: 16, height: 10, rx: 2 },
      path('M8 11V7a4 4 0 0 1 8 0v4'),
    ],
  },
  home: {
    elements: [path('M3 11l9-8 9 8'), path('M5 10v10h14V10')],
    linejoin: 'round',
  },
  bag: {
    elements: [path('M6 2l3 4h6l3-4'), { type: 'rect', x: 4, y: 6, width: 16, height: 16, rx: 2 }],
    linejoin: 'round',
  },
  user: {
    elements: [circle(12, 8, 4), path('M4 21c0-4 4-6 8-6s8 2 8 6')],
    linejoin: 'round',
  },
  close: {
    elements: [path('M18 6L6 18'), path('M6 6l12 12')],
    linecap: 'round',
  },
  plus: {
    elements: [path('M12 5v14'), path('M5 12h14')],
    linecap: 'round',
  },
  minus: {
    elements: [path('M5 12h14')],
    linecap: 'round',
  },
  'alert-circle': {
    elements: [circle(12, 12, 10), path('M12 8v4'), path('M12 16h.01')],
    linecap: 'round',
    linejoin: 'round',
  },
} satisfies Record<string, IconDefinition>;

export type IconName = keyof typeof icons;
