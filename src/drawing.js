// SPDX-License-Identifier: GPL-3.0-only

'use strict';
const $ = (id) => document.getElementById(id),
  cv = $('view'),
  c = cv.getContext('2d', { alpha: false }),
  view = $('game'),
  menu = $('menu');
let shortScreen = false;
let W,
  H,
  S,
  xs,
  clock = 0,
  mode = 'title',
  scale = 1,
  field = null,
  art = null,
  startGame = () => {},
  onResize = () => {},
  run = () => {},
  render = () => {},
  theme = 0;
const dark = '#1a1533',
  cream = '#fff3cf',
  gold = '#ffce50',
  mint = '#77ffd2';
const clamp = (n, a, b) => Math.max(a, Math.min(b, n)),
  round = Math.round;
function box(ctx, x, y, w, h, col) {
  ctx.fillStyle = col;
  ctx.fillRect(round(x), round(y), round(w), round(h));
}
function r(x, y, w, h, col) {
  box(c, x, y, w, h, col);
}
function make(w, h) {
  const a = document.createElement('canvas');
  a.width = w;
  a.height = h;
  return a;
}
function seeded(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
const font = {
  A: [14, 17, 17, 31, 17, 17, 17],
  B: [30, 17, 17, 30, 17, 17, 30],
  C: [15, 16, 16, 16, 16, 16, 15],
  D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16],
  G: [15, 16, 16, 23, 17, 17, 15],
  H: [17, 17, 17, 31, 17, 17, 17],
  I: [31, 4, 4, 4, 4, 4, 31],
  J: [7, 2, 2, 2, 2, 18, 12],
  K: [17, 18, 20, 24, 20, 18, 17],
  L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 21, 21, 17, 17, 17],
  N: [17, 25, 25, 21, 19, 19, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16],
  Q: [14, 17, 17, 17, 21, 18, 13],
  R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30],
  T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14],
  V: [17, 17, 17, 17, 17, 10, 4],
  W: [17, 17, 17, 21, 21, 21, 10],
  X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 10, 4, 4, 4, 4],
  Z: [31, 1, 2, 4, 8, 16, 31],
  0: [14, 17, 19, 21, 25, 17, 14],
  1: [4, 12, 4, 4, 4, 4, 14],
  2: [30, 1, 1, 14, 16, 16, 31],
  3: [30, 1, 1, 14, 1, 1, 30],
  4: [2, 6, 10, 18, 31, 2, 2],
  5: [31, 16, 16, 30, 1, 1, 30],
  6: [14, 16, 16, 30, 17, 17, 14],
  7: [31, 1, 2, 4, 8, 8, 8],
  8: [14, 17, 17, 14, 17, 17, 14],
  9: [14, 17, 17, 15, 1, 1, 14],
  '+': [0, 4, 4, 31, 4, 4, 0],
  '-': [0, 0, 0, 31, 0, 0, 0],
  '/': [1, 1, 2, 4, 8, 16, 16],
  '.': [0, 0, 0, 0, 0, 6, 6],
  ':': [0, 6, 6, 0, 6, 6, 0],
  '!': [4, 4, 4, 4, 4, 0, 4],
  '>': [16, 8, 4, 2, 4, 8, 16],
  '<': [1, 2, 4, 8, 4, 2, 1],
  '♥': [10, 31, 31, 31, 14, 4, 0],
  '*': [0, 4, 14, 31, 14, 4, 0],
};
function pix(t, x, y, u, color, align = 'center', bw = 0) {
  t = String(t).toUpperCase();
  x = round(x - (align === 'center' ? 0.5 : align === 'right' ? 1 : 0) * ((t.length * 6 - 1) * u + bw));
  y = round(y);
  c.fillStyle = color;
  for (let ch of t) {
    const dat = font[ch];
    if (dat)
      for (let j = 0; j < 7; j++)
        for (let i = 0; i < 5; i++)
          if (dat[j] & (16 >> i))
            c.fillRect(round(x + i * u), round(y + j * u), Math.ceil(u + bw), Math.ceil(u));
    x += u * 6;
  }
}
function label(t, x, y, size, col = cream, align = 'center', mono = false) {
  c.font = 'bold ' + size + 'px ' + (mono ? 'monospace' : 'Arial,sans-serif');
  c.fillStyle = col;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(t, round(x), round(y));
}
function disk(ctx, x, y, rad, color) {
  for (let j = -rad; j < rad; j++) {
    const w = round(Math.sqrt(rad * rad - (j + 0.5) * (j + 0.5)));
    box(ctx, x - w, y + j, 2 * w, 1, color);
  }
}
function sprite(g, rows, colors, x, y, u, flip = false) {
  for (let j = 0; j < rows.length; j++)
    for (let i = 0; i < rows[j].length; i++) {
      const color = colors[rows[j][i]];
      if (color)
        box(
          g,
          x + (flip ? rows[j].length - 1 - i : i) * u,
          y + j * u,
          Math.ceil(u),
          Math.ceil(u),
          color,
        );
    }
}
function ball(x, y, size, a = 0) {
  c.save();
  c.translate(round(x), round(y));
  c.rotate(a);
  const unit = size / 22;
  c.scale(unit, unit);
  disk(c, 0, 0, 11, dark);
  disk(c, 0, 0, 10, '#9a2147');
  disk(c, -1, -1, 9, '#e63445');
  disk(c, -2, -3, 7, '#ff5e48');
  for (let k = 0; k < 4; k++) {
    c.rotate(Math.PI / 2);
    r(-1, -10, 1, 3, '#aa2942');
    r(-2, -7, 1, 2, '#aa2942');
    r(-3, -5, 1, 2, '#aa2942');
    r(-4, -3, 1, 2, '#aa2942');
  }
  r(-5, -7, 4, 2, '#ffeba8');
  r(-7, -5, 2, 3, '#ffeba8');
  r(-5, -5, 2, 1, '#ffb774');
  c.restore();
}
function star(x, y, s, col) {
  r(x - s * 2, y, s * 5, s, col);
  r(x, y - 2 * s, s, 5 * s, col);
  r(x - s, y - s, s * 3, s * 3, col);
}
function cactus(ctx, x, y, u, col, col2) {
  const f = (a, b, w, h, t) => box(ctx, x + a * u, y - b * u, w * u, h * u, t);
  f(-1, 26, 4, 26, col);
  f(0, 27, 2, 2, col);
  f(-6, 13, 6, 3, col);
  f(-7, 20, 3, 9, col);
  f(-6, 21, 1, 1, col);
  f(2, 9, 6, 3, col);
  f(6, 16, 3, 8, col);
  f(7, 17, 1, 1, col);
  f(-1, 25, 1, 24, col2);
  f(-7, 19, 1, 6, col2);
  f(6, 15, 1, 5, col2);
}
function tower(g, x, y, u, lit) {
  const f = (a, b, w, h, t) => box(g, x + a * u, y + b * u, w * u, h * u, t);
  let ink = '#382246',
    light = '#9a4e61';
  f(-6, -36, 2, 36, ink);
  f(5, -36, 2, 36, ink);
  f(-4, -33, 1, 33, light);
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < 10; k++) {
      f(-5 + k, -1 - 10 * j - k, 2, 1, ink);
      f(5 - k, -1 - 10 * j - k, 2, 1, ink);
    }
  f(-11, -36, 23, 3, ink);
  f(-10, -37, 21, 1, light);
  f(-8, -47, 17, 10, ink);
  f(-7, -46, 15, 1, light);
  for (let i = -1; i < 2; i++) {
    f(-1 + i * 5, -45, 4, 5, lit ? '#ffdc77' : '#f99c6a');
    f(-1 + i * 5, -45, 4, 1, '#ce6871');
  }
  f(-10, -48, 21, 2, ink);
  f(-8, -50, 17, 2, ink);
  f(-6, -51, 13, 1, light);
  f(-5, -61, 1, 10, ink);
  f(-5, -62, 1, 2, '#ff6047');
  f(-7, -57, 5, 1, ink);
  f(4, -53, 2, 3, ink);
}
function landscape(title) {
  const scale = xs ? 2 : 2.5,
    w = Math.ceil(W / scale),
    h = Math.ceil(H / scale),
    a = make(w, h),
    g = a.getContext('2d'),
    rnd = seeded(73);
  const f = (x, y, w, h, col) => box(g, x, y, w, h, col),
    base = title ? round(0.76 * h) : round(field.top / scale),
    sy = title ? 0 : round(field.hud / scale);
  const colors = [
    ['#241c51', '#754075', '#e86773', '#ffae68', '#ffdc85', '#c15d62', '#8e475a', '#593154'],
    ['#194568', '#3096aa', '#63c5bb', '#ffbd79', '#ffde92', '#cd7565', '#974f56', '#593557'],
    ['#39205a', '#863c7a', '#e45071', '#ff8456', '#ffcf7c', '#b8475f', '#803757', '#422050'],
    ['#17285b', '#414892', '#9f68b3', '#f4848a', '#ffd09c', '#9e5a84', '#6f4674', '#3c305a'],
    ['#100f32', '#27215a', '#443779', '#7b4b96', '#ffe3b2', '#54356e', '#3d275e', '#251f46'],
  ][title ? 0 : theme % 5];
  const height = base - sy;
  for (let j = sy; j < base; j++) {
    let t = clamp(((j - sy) / height) * 3.5, 0, 2.99),
      b = Math.floor(t);
    let mix = [1, 3, 5].map((i) =>
      round(
        parseInt(colors[b].slice(i, i + 2), 16) * (1 - t + b) +
          parseInt(colors[b + 1].slice(i, i + 2), 16) * (t - b),
      ),
    );
    f(0, j, w, 1, 'rgb(' + mix.join(',') + ')');
  }
  for (let k = 0; k < (w * height) / 290; k++)
    f(rnd() * w, sy + rnd() * height * 0.64, 1, 1, '#fff7d263');
  let sunx = round(w * (title ? 0.805 : 0.64)),
    suny = round(sy + height * (title ? 0.7 : 0.5)),
    sr = round(Math.min(w * 0.107, height * 0.23));
  g.globalAlpha = 0.08;
  disk(g, sunx, suny, sr + 10, colors[4]);
  disk(g, sunx, suny, sr + 5, colors[4]);
  g.globalAlpha = 1;
  for (let j = -sr; j < sr; j++) {
    let size = round(Math.sqrt(sr * sr - (j + 0.5) ** 2));
    if (j > 0 && j % 5 < (j / sr) * 2.6) continue;
    f(sunx - size, suny + j, size * 2, 1, j < 0 ? '#fff4b7' : colors[4]);
  }
  for (let k = 0; k < (title ? 24 : 9); k++) {
    const x = rnd() * w,
      y = sy + height * (0.28 + rnd() * 0.44),
      l = round(rnd() * 16 + 4);
    f(x, y, l * 2, 1, '#ffd79e66');
    f(x + l * 0.4, y - 2, l, 2, '#ffb79155');
    f(x + l * 1.4, y - 1, l * 0.85, 1, '#ffc99f44');
    f(x + l * 2.3, y, l * 0.45, 1, '#ffd0a477');
  }
  // Three planes of eroded sandstone.
  for (let layer = 0; layer < 3; layer++) {
    const col = colors[5 + layer],
      track = base - height * [0.19, 0.105, 0.034][layer];
    let prev = 0;
    for (let x = 0; x < w; x++) {
      if (x % 3 === 0) prev = round((rnd() - 0.5) * 2);
      let y = round(
        track +
          height * (0.028 * Math.sin(x * 0.12 + layer * 6) + 0.037 * Math.cos(x * 0.037 + layer * 3)) +
          prev,
      );
      f(x, y, 1, base - y + 1, col);
    }
    for (let k = 0; k < (layer === 2 ? 0 : 5); k++) {
      let x = round(((k + rnd() * 0.65) * w) / 5),
        bottom = round(track + height * 0.05),
        m = round((0.04 + rnd() * 0.14) * height),
        width = round(m * 0.64);
      for (let j = 0; j < m; j++) {
        let extra = round((j / m) ** 5 * m * 0.8) + Math.floor((3 * j) / m);
        f(x - extra, bottom - m + j, width + extra * 2, 1, col);
        f(x - extra, bottom - m + j, 1 + (Math.floor(j / 5) % 2), 1, '#ffb57b66');
        if (j > 2) f(x + width * 0.65, bottom - m + j, width * 0.23, 1, '#51234436');
      }
      f(x + 1, bottom - m - 1, width - 2, 1, col);
    }
  }
  if (title) {
    tower(g, round(w * 0.13), base - 2, xs ? 0.85 : 1.22, true);
    for (let x = 0; x < w; x += 5) {
      f(x, base - 10, 3, 11, '#342046');
      f(x, base - 10, 1, 11, '#663550');
    }
    f(0, base - 8, w, 1, '#281b3e');
    f(0, base - 3, w, 1, '#281b3e');
    f(0, base, w, h - base, '#c16456');
    f(0, base, w, 2, '#ef8051');
    f(0, base + 4, w, 2, '#903d50');
    for (let i = 0; i < w / 2; i++)
      f(
        rnd() * w,
        base + 2 + rnd() * h * 0.145,
        1 + rnd() * 4,
        1,
        rnd() < 0.55 ? '#91424d' : '#ff9964',
      );
    let road = round(h * 0.887);
    f(0, road, w, h - road, '#35233f');
    f(0, road, w, 2, '#672e46');
    f(0, road + 3, w, 2, '#eda45e');
    f(0, road + 5, w, 1, '#211b37');
    for (let j = 0; j < w; j += 26) f(j, road + 10, 17, 2, '#e8904d');
    f(0, h - 6, w, 6, '#18162d');
    f(0, h - 8, w, 2, '#623747');
    for (let [x, u] of [
      [0.04, 1.6],
      [0.93, 1.36],
      [0.985, 0.86],
      [0.185, 0.64],
      [0.86, 0.48],
    ]) {
      cactus(g, w * x, base + round(u * 3), u, '#231c39', '#573354');
    }
    for (let k = 0; k < 18; k++) {
      let x = rnd() * w,
        y = base + 5 + rnd() * h * 0.095;
      f(x, y, 5, 2, '#74334b');
      f(x + 1, y - 1, 3, 1, '#ff9a61');
    }
  } else {
    tower(g, w * 0.1, base - 1, Math.min(1, height * 0.013), true);
    for (let x = 0; x < w; x += 4) {
      f(x, base - 6, 2, 6, '#352442');
      f(x, base - 6, 1, 6, '#60324c');
    }
    f(0, base - 5, w, 1, '#28183f');
    f(0, base - 1, w, 2, '#24193e');
    cactus(g, w * 0.45, base, 0.56, dark, '#483456');
    cactus(g, w * 0.035, base, 0.74, dark, '#483456');
  }
  return a;
}
const shades = [
  ['#ffbc79', '#b86454'],
  ['#b86a4e', '#753e44'],
  ['#f7a869', '#b15844'],
  ['#935142', '#623042'],
  ['#ffd3a4', '#d58069'],
];
const shirts = [
  ['#61dfc8', '#19768a'],
  ['#fb725f', '#b3415c'],
  ['#ffc24b', '#e27a36'],
  ['#83b6ff', '#5957ae'],
  ['#c79aec', '#80529c'],
  ['#fbebce', '#c38982'],
];
const hair = ['#512637', '#39203d', '#b25246', '#623142', '#f8b24c', '#cbabac'];
function person(x, y, u, look, step = 0, agent = false, action = 0, flip = false) {
  const [skin, shade] = shades[look[0]],
    [shirt, trim] = agent ? ['#688a9b', '#344a68'] : shirts[look[1]],
    h = agent ? '#3f2943' : hair[look[2]];
  const pal = {
    o: '#1a1532',
    s: skin,
    d: shade,
    h: h,
    t: shirt,
    m: trim,
    p: '#434065',
    g: '#ffca4e',
    w: '#fffbe0',
    b: '#864348',
    k: '#37334d',
  };
  const phase = Math.sin(step),
    bob = step ? Math.abs(round(phase)) : 0;
  c.save();
  c.translate(round(x), round(y));
  c.scale(flip ? -u : u, u);
  r(-8, -1, 16, 2, '#20132e50');
  r(-6, -2, 12, 4, '#26143142');
  function f(x, y, w, h, q) {
    r(x, y, w, h, pal[q]);
  }
  for (let i of [-1, 1]) {
    let b = round(i * phase * 2),
      v = phase * i < -0.6 ? 1 : 0;
    f(i * 2 - 2, -6 - bob, 4, 4, 'o');
    f(i * 2 - 1, -6 - bob, 2, 3, 'p');
    f(i * 2 - 2 + b, -4 - v, 4, 4, 'o');
    f(i * 2 - 1 + b, -4 - v, 2, 2, 'p');
    f(i * 2 - 1 + b, -2 - v, 4, 2, 'o');
    f(i * 2 - 1 + b, -1 - v, 3, 1, agent ? 'k' : 'w');
  }
  c.translate(0, -bob);
  if (!agent && look[3]) {
    f(-7, -12, 4, 7, 'o');
    f(-6, -11, 3, 5, 'b');
    f(-6, -9, 2, 1, 'g');
  }
  sprite(
    c,
    [
      '..oooooooo..',
      '.omttttttmo.',
      '.omttmtttmo.',
      '.omttttttmo.',
      '..omttttmo..',
      '..ommmmmmo..',
      '..oooooooo..',
    ],
    pal,
    -6,
    -12,
    1,
  );
  if (agent) {
    f(-3, -11, 6, 5, 'k');
    f(1, -10, 2, 2, 'g');
    f(0, -6, 2, 1, 'g');
  }
  let arm = round(phase * 2);
  f(-5 + arm, -10, 4, 5, 'o');
  f(-4 + arm, -10, 2, 3, 'm');
  f(-4 + arm, -7, 2, 2, 's');
  if (agent && action) {
    f(3, -12, 7, 4, 'o');
    f(4, -11, 3, 2, 't');
    f(7, -11, 2, 2, 's');
  } else {
    f(2 - arm, -10, 4, 4, 'o');
    f(3 - arm, -9, 2, 2, 's');
  }
  sprite(
    c,
    [
      '...ooooooo...',
      '..ohhhhhhho..',
      '.ohhhhhhhhho.',
      '.ohhhsssssoo.',
      '.ohhssssssso.',
      '.ohdssosssos.',
      '.odsdsosssos.',
      '..oddssssso..',
      '...odddssso..',
      '....oooooo...',
    ],
    pal,
    -6,
    -21,
    1,
  );
  if (!agent && look[4] === 1) {
    f(-6, -19, 3, 8, 'o');
    f(-5, -19, 2, 7, 'h');
    f(-4, -20, 6, 3, 'h');
  }
  if (!agent && look[4] === 2) {
    f(-4, -23, 5, 4, 'o');
    f(-3, -22, 3, 3, 'h');
    f(-4, -20, 5, 2, 'h');
  }
  if (!agent && look[4] === 3) {
    f(0, -14, 5, 2, 'h');
    f(1, -14, 3, 1, 'd');
  }
  if (agent) {
    sprite(
      c,
      [
        '....oooooooo....',
        '...omttttttmo...',
        '..omtttggtttmo..',
        '..ommmmg gmmmo..',
        '..oooooooooooooo',
        '.......oooooooo.',
      ].map((t) => t.replace(' ', '')),
      pal,
      -7,
      -24,
      1,
    );
    f(-1, -16, 7, 2, 'o');
    f(0, -16, 1, 1, 'w');
    f(4, -16, 1, 1, 'w');
    f(-4, -16, 4, 1, 'o');
  }
  c.restore();
}
function logo() {
  const u = Math.min(W / 41.6, H * 0.019),
    y = round(H * 0.312 - 9.5 * u),
    x = W * 0.5;
  function word(t, cx, cy, z, top, mid, low) {
    const tw = (t.length * 6 - 1) * z + 0.49 * z;
    c.save();
    c.translate(round(cx - tw / 2), round(cy));
    c.scale(z / 10, z / 10);
    function stamp(x, y, col, edge) {
      c.fillStyle = col;
      for (let j = 0; j < 7; j++)
        for (let k = 0; k < t.length; k++)
          for (let i = 0; i < 5; i++)
            if (font[t[k]][j] & (16 >> i))
              c.fillRect(k * 60 + i * 10 + x - edge, j * 10 + y - edge, 15 + edge * 2, 11 + edge * 2);
    }
    stamp(0, 11, dark, 6);
    stamp(0, 0, dark, 6);
    stamp(0, 8, '#9c3044', 1);
    stamp(0, 4, low, 0);
    stamp(0, 0, mid, 0);
    c.save();
    c.beginPath();
    c.rect(-3, -3, t.length * 60, 39);
    c.clip();
    stamp(0, 0, top, 0);
    c.restore();
    c.restore();
  }
  word('BORDER', x, y, u, '#fffce1', '#ffecae', '#eba154');
  word('BALL', x + 4.45 * u, y + 9.2 * u, u * 1.08, '#ffe15c', '#ffac32', '#ec562c');
  const bx = x - 13.05 * u,
    by = y + 13.6 * u + Math.sin(clock * 3) * u * 0.32;
  for (let k = 0; k < 3; k++) {
    let w = [5, 7, 4][k] * u;
    r(bx - w, by + (k - 1) * u * 1.72, w, u * 0.68, dark);
    r(bx - w + u * 0.24, by + (k - 1) * u * 1.72 + 1, w, u * 0.36, k === 1 ? gold : cream);
  }
  ball(bx, by, u * 8.5, clock * 0.7);
  for (let i of [-1, 1]) {
    star(x + i * 18.2 * u, y + (i === 1 ? 10 : -1) * u, Math.max(2, round(0.22 * u)), cream);
  }
  const byline = y + 19.25 * u;
  const n = Math.min(2.4, (W - 38) / 126);
  r(x - n * 58, byline - 6, n * 116, 7 * n + 13, dark);
  pix('USA VS. AMERICA', x, byline, n, gold);
}
function splash() {
  c.drawImage(art, 0, 0, W, H);
  const s = xs ? 2 : 2.45;
  for (let i = 0; i < 10; i++) {
    const v = 0.85 + 0.35 * Math.sin(clock * 2 + i * 12);
    star(
      ((i * 0.283 + 0.09) % 1) * W,
      (0.085 + ((i * 0.2512) % 1) * 0.25) * H,
      v * (i % 2 ? 1 : 2),
      '#ffefc6',
    );
  }
  const f = xs ? 1.8 : 2.2;
  pix('DODGEBALL CLUB', W / 2, H * 0.054, f, cream);
  for (let i of [-1, 1]) {
    r(W / 2 + i * 52 * f - 5 * f, H * 0.054 + 2 * f, 10 * f, f, '#f69a80');
    r(W / 2 + i * 50 * f - 3 * f, H * 0.054 + 5 * f, 6 * f, f, '#f69a80');
  }
  logo();
  const unit = xs ? 3 : 4.45;
  const y = H * 0.913,
    x = W * (xs ? 0.85 : 0.84);
  person(x, y, unit, [0, 0, 0], 0, true, 0, true);
  const a = clock * 3.7;
  ball(x - 9 * unit, y - 4 * unit - Math.abs(Math.cos(a)) * 9 * unit, unit * 7, clock * 2);
  const px = W * 0.13,
    py = H * 0.913;
  r(px - 4, py - 58, 9, 58, dark);
  r(px - 2, py - 56, 3, 54, '#915563');
  const p = xs ? 1.55 : 2.15;
  r(px - p * 26, py - 69, p * 52, 27, dark);
  r(px - p * 26 + 3, py - 66, p * 52 - 6, 21, '#267970');
  pix('USA >', px, py - 55 - p * 3.5, p, cream);
  for (let i = 0; i < 6; i++) {
    let a = (clock * 0.11 + i * 0.339) % 1;
    r(a * W, H * (0.79 + 0.015 * i), 6 + i, 2, '#ffcf8377');
  }
}
function fit() {
  const a = Math.max(1, $('frame').clientWidth),
    b = Math.max(1, $('frame').clientHeight);
  scale = Math.min(a / 420, b / 656, 2.1);
  W = clamp(round(a / scale), 420, 1110);
  H = clamp(round(b / scale), 656, 924);
  xs = W < 650;
  shortScreen = b < 540 && a > b;
  view.classList.toggle('short', shortScreen);
  Object.assign(view.style, {
    width: W + 'px',
    height: H + 'px',
    transform: 'translate(-50%,-50%) scale(' + scale + ')',
  });
  view.classList.toggle('compact', xs);
  const dpr = Math.min(2, Math.max(1, scale * (devicePixelRatio || 1)));
  cv.width = round(W * dpr);
  cv.height = round(H * dpr);
  c.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
  c.imageSmoothingEnabled = false;
  art = landscape(true);
  menu.style.top = H * 0.312 + 11.65 * Math.min(W / 41.6, H * 0.019) + 33 + 'px';
  onResize();
}
let last = 0;
function frame(now) {
  const dt = last ? Math.min(0.06, (now - last) / 1000) : 0;
  last = now;
  clock += dt;
  if (mode === 'title') splash();
  else {
    run(dt);
    render();
  }
  requestAnimationFrame(frame);
}
addEventListener('resize', fit);
addEventListener('orientationchange', () => setTimeout(fit, 160));
fit();
requestAnimationFrame(frame);
