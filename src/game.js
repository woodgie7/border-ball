// SPDX-License-Identifier: GPL-3.0-only
'use strict';
(() => {
  const audio = $('audio'),
    pause = $('pause'),
    panel = $('panel'),
    veil = $('veil'),
    footer = $('footer'),
    lanes = $('lanes'),
    live = $('live');

  // Cosmetic choices share the same mechanics. Each outfit has a palette and a silhouette.
  const list = [
    [
      'Rex Flex',
      'The wristbands have their own agent.',
      '#ff7044',
      '#b72850',
      '#ffdf53',
      0,
      'band',
      '01',
    ],
    [
      'Disco Dot',
      'Won’t throw until the beat drops.',
      '#ea67cb',
      '#903695',
      '#ffdf63',
      3,
      'disco',
      '77',
    ],
    [
      'Sir Bounce',
      'Still waiting for the jousting update.',
      '#87bee9',
      '#446097',
      '#f7655e',
      1,
      'armor',
      '04',
    ],
    [
      'The Squid',
      'Eight arms. One regulation throwing arm.',
      '#9a81f4',
      '#643593',
      '#68fadb',
      4,
      'squid',
      '08',
    ],
    [
      'Ace Voltage',
      'Banned from three trampoline parks.',
      '#61f6d2',
      '#187694',
      '#fff161',
      2,
      'zap',
      '99',
    ],
  ];
  const bosses = [
    [
      'El Rebote',
      'Mexico',
      '#39d5a4',
      '#17618b',
      '#fe544d',
      1,
      'mask',
      'MX',
      'He rings his own wrestling bell.',
      'Watch for his big, slow lobs.',
    ],
    [
      'Turbo Tinto',
      'Colombia',
      '#ffce47',
      '#c2623c',
      '#50cef3',
      2,
      'cycle',
      'CO',
      'Six espressos. One bicycle. No brakes.',
      'His throws come in quick pairs.',
    ],
    [
      'Bia Gol',
      'Brazil',
      '#ffda4d',
      '#198771',
      '#54e999',
      3,
      'gol',
      'BR',
      'She celebrates every goal before she kicks.',
      'Wait for the ball after the celebration.',
    ],
    [
      'Maple Mayhem',
      'Canada',
      '#ff6264',
      '#932748',
      '#ffffff',
      4,
      'hockey',
      'CA',
      'A goalie who apologizes before every shot.',
      'Watch the ice-blue curve in each lane.',
    ],
    [
      'Commissioner',
      'USA',
      '#617cd2',
      '#393771',
      '#ff4f54',
      0,
      'suit',
      'US',
      'He wrote the rules. In permanent marker.',
      'Anything goes. Watch for changes in speed.',
    ],
  ];

  // An introduction and two sample statements for each first-half wave.
  const rules = [
    ['First shift', 'Clear requests and quiet lanes.', 'I need asylum.', 'I love America.'],
    [
      'Read the room',
      'Listen for fear, even without the word asylum.',
      'I’m scared to go home.',
      'I miss my family.',
    ],
    [
      'Ask again',
      'Tap a gold bubble to hear the rest.',
      'I’m in danger back home.',
      'I’m visiting friends.',
    ],
    [
      'Rush hour',
      'Three lanes are open. Read the whole sentence.',
      'I fear going back.',
      'I’m scared of flying.',
    ],
    [
      'Overtime',
      'Quick decisions. The same opening can lead to different answers.',
      'Home isn’t safe for me.',
      'Home is a long drive.',
    ],
  ];
  const pick = (a) => a[Math.floor(Math.random() * a.length)],
    mix = (a) => {
      a = [...a];
      for (let i = a.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };
  const options = {
    easyY: [
      'I need asylum.',
      'I’m seeking asylum.',
      'Can I ask for asylum?',
      'I need protection.',
      'I came to seek asylum.',
    ],
    easyN: [
      'I love America!',
      'I’m here for a game.',
      'I love road trips.',
      'I’m visiting friends.',
      'I’m on vacation.',
      'My band is on tour.',
    ],
    yes: [
      'I’m scared to go home.',
      'I fled death threats.',
      'They’ll hurt me if I return.',
      'I can’t go back safely.',
      'I fled after threats.',
      'They jailed me for speaking up.',
      'I’m in danger back home.',
      'My faith put me in danger.',
      'Home isn’t safe for me.',
      'Going back could get me killed.',
      'I was attacked for my beliefs.',
      'They threatened my family.',
    ],
    no: [
      'My sister lives here.',
      'I love America!',
      'I’m here for a wedding.',
      'I miss my family.',
      'I’m here to study.',
      'I’m a huge fan of jazz.',
      'I’m here to see a match.',
      'I coach dodgeball.',
      'My band is touring.',
      'I’m meeting a friend.',
      'I’m scared of flying.',
      'I lost my suitcase.',
      'I want to work here.',
      'I miss home already.',
      'I’m here for a reunion.',
      'I write travel guides.',
    ],
    pairs: [
      ['I love America…', 'But I fear going home.', 'I want to tour the parks.'],
      ['I’m scared…', 'I was threatened at home.', 'I’m scared I’ll be late.'],
      ['My family…', 'We fled threats at home.', 'We’re here on holiday.'],
      ['My sister…', 'She and I fled attacks.', 'It’s her wedding.'],
      ['I left home…', 'I was targeted for my faith.', 'I’m on a road trip.'],
      ['I need help…', 'I need asylum.', 'I’m lost. Where’s the bus?'],
      ['I’m a writer…', 'I fled threats over my work.', 'I’m on a book tour.'],
      ['I have a job…', 'I’m still afraid to go back.', 'I’m on a work trip.'],
      ['I’m a coach…', 'I fled after death threats.', 'My team plays tonight.'],
      ['My home…', 'I fear harm if I return.', 'It’s a long drive away.'],
    ],
  };

  // Y and A signal fear or danger. N and B are routine. S is a silent lane. A and B need a follow-up.
  function deck(n) {
    let types = [
      ['N', 'Y', 'S', 'Y', 'N', 'S'],
      ['Y', 'N', 'S', 'Y', 'S', 'N', 'Y', 'N'],
      ['A', 'B', 'S', 'Y', 'N', 'S', 'A', 'B', 'Y', 'N'],
      ['A', 'Y', 'N', 'B', 'S', 'B', 'A', 'N', 'S', 'Y', 'Y', 'N'],
      ['A', 'B', 'N', 'S', 'B', 'Y', 'A', 'S', 'B', 'N', 'Y', 'A', 'N', 'Y'],
    ][n];
    const yy = mix(n === 0 ? options.easyY.slice(1) : options.yes),
      nn = mix(n === 0 ? options.easyN.slice(1) : options.no),
      pairs = mix(options.pairs);
    let order = n === 0 ? types : mix(types),
      twin = pairs.pop(),
      used = new Set();
    return order.map((t, i) => {
      let yes = t === 'Y' || t === 'A',
        ask = t === 'A' || t === 'B',
        pair = ask ? (!used.has(t) ? twin : pairs.pop()) : null;
      if (ask) used.add(t);
      let text =
        t === 'S'
          ? ''
          : ask
            ? pair[yes ? 1 : 2]
            : n === 0 && i < 2
              ? yes
                ? rules[0][2]
                : rules[0][3]
              : yes
                ? yy.pop()
                : nn.pop();
      return {
        yes,
        ask,
        opener: pair?.[0],
        text,
        look: [
          pick([0, 1, 2, 3, 4]),
          pick([0, 1, 2, 3, 4, 5]),
          pick([0, 1, 2, 3, 4, 5]),
          Math.random() < 0.4,
          pick([0, 0, 1, 2, 3]),
        ],
      };
    });
  }
  let sound = true,
    ac = null,
    best = 0,
    player = 0,
    level = 0,
    score = 0,
    lives = 3,
    streak = 0,
    elapsed = 0,
    turn = 0,
    correct = 0,
    helped = 0,
    tagged = 0,
    count = 0,
    goal = 0,
    queue = [],
    units = [],
    fx = [],
    messages = [],
    effects = [],
    bonus = 0,
    saveScore = 0,
    saveHearts = 3,
    saveStreak = 0,
    referrals = 0,
    startRefs = 0,
    base = 0,
    ret = 0,
    duelTotal = 0,
    delivered = 0,
    next = 0,
    until = 0,
    sky = null,
    land = null,
    paused = false,
    old = 0,
    fieldTime = 0,
    roster = null,
    controls = [],
    statusText = '',
    roundOver = false,
    heroX = 0.5,
    heroGoal = 0.5,
    backswing = 0,
    muting = false;
  try {
    best = Number(localStorage.getItem('borderball.public.best')) || 0;
    sound = localStorage.getItem('borderball.public.sound') !== 'off';
  } catch {}
  const boardKeys = { last: 'borderball.public.tag', local: 'borderball.public.scores' };
  const readLocal = (key, fallback) => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  };
  const storeLocal = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  };
  const tagValid = (t) => typeof t === 'string' && /^[A-Z0-9]{3}$/.test(t);
  const rowValid = (q) =>
    q &&
    tagValid(q.tag) &&
    Number.isInteger(q.score) &&
    q.score > 0 &&
    q.score < 50000 &&
    Number.isInteger(q.stage) &&
    q.stage >= 1 &&
    q.stage <= 10 &&
    [0, 1].includes(q.won);
  const ahead = (a, b) =>
    !b ||
    a.score > b.score ||
    (a.score === b.score && (a.won > b.won || (a.won === b.won && a.stage > b.stage)));
  const newRow = (all, q) =>
    [...all.filter((e) => e.tag !== q.tag), q].sort(
      (a, b) => b.score - a.score || b.won - a.won || b.stage - a.stage,
    );
  function loadRows(k) {
    const a = readLocal(k, []);
    return Array.isArray(a) ? a.filter(rowValid) : [];
  }
  let initials = readLocal(boardKeys.last, ''),
    localBoard = loadRows(boardKeys.local),
    boardView = null,
    sessionOnly = false;
  if (!tagValid(initials)) initials = '';
  let second = false,
    missed = 0,
    ringsHit = 0,
    runMiss = 0,
    priorMiss = 0,
    duelMiss = 0,
    locks = [0, 0, 0];
  const stage = () => level + 1 + (second ? 5 : 0);
  const scoreText = (n) => (n < 0 ? '-' + String(-n).padStart(4, '0') : String(n).padStart(5, '0'));
  const stageText = (q) =>
    q.won ? 'CLEAR' : (q.stage > 5 ? 'II' : 'I') + ' / ' + (((q.stage - 1) % 5) + 1);
  const partName = () => (second ? 'Part II' : 'Part I');
  // Arcade scores belong to this browser. Each tag keeps its best round.
  function notice() {
    const el = $('connection');
    if (el)
      el.textContent = initials
        ? (sessionOnly ? 'This session only' : 'Local high scores') + ' · ' + initials
        : 'Unranked game';
  }
  function logScore(done = false) {
    if (!initials || score <= 0) return;
    const q = { tag: initials, score, stage: stage(), won: done ? 1 : 0 };
    if (
      !ahead(
        q,
        localBoard.find((e) => e.tag === q.tag),
      )
    )
      return;
    localBoard = newRow(localBoard, q);
    sessionOnly = !storeLocal(boardKeys.local, localBoard);
  }
  function paintBoard() {
    const el = $('rows');
    if (!el || !boardView) return;
    const rows = localBoard.slice(0, 10),
      myRank = localBoard.findIndex((q) => q.tag === initials);
    const row = (q, i) =>
      '<div class="rank ' +
      (q.tag === initials ? 'me' : '') +
      '"><span>' +
      i +
      '</span><b class="playerTag">' +
      q.tag +
      '</b><span>' +
      stageText(q) +
      '</span><b>' +
      scoreText(q.score) +
      '</b></div>';
    el.innerHTML = rows.length
      ? '<div class="rank head"><span>#</span><span>TAG</span><span>PART / WAVE</span><span>SCORE</span></div>' +
        rows.map((q, i) => row(q, i + 1)).join('') +
        (myRank >= 10 ? '<hr>' + row(localBoard[myRank], myRank + 1) : '')
      : '<p class="empty">No scores yet. Play a wave to claim the first spot.</p>';
    $('boardStatus').textContent = sessionOnly
      ? 'This session · best per tag'
      : 'This browser · best per tag';
  }
  function highScores(back = title) {
    boardView = back;
    show(
      'Arcade / Top 10',
      'High scores',
      '<div id="rows"></div><small id="boardStatus" role="status"></small>',
      'Back',
      () => {
        boardView = null;
        back();
      },
    );
    paintBoard();
  }
  function identify() {
    show(
      'High scores',
      'Enter initials',
      '<p class="tagHelp">Use three letters or numbers. High scores stay in this browser. Choose a different tag for each player.</p><input id="tagField" aria-label="Three initials" maxlength="3" spellcheck="false" placeholder="AAA" autocomplete="off" autocapitalize="characters" enterkeyhint="go"><small id="tagTip">Pick a unique tag. Matching tags share a score.</small>',
      'Play ranked',
      () => {},
      'Play unranked',
      () => {
        initials = '';
        start();
      },
    );
    let field = $('tagField');
    field.onfocus = () => field.select();
    field.value = initials || readLocal(boardKeys.last, '');
    if (!tagValid(field.value)) field.value = '';
    const cleanTag = () => {
      field.value = field.value
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '')
        .slice(0, 3);
    };
    field.oninput = cleanTag;
    const submit = () => {
      cleanTag();
      if (!tagValid(field.value)) {
        $('tagTip').textContent = 'Enter three letters or numbers.';
        field.focus();
        return;
      }
      initials = field.value;
      storeLocal(boardKeys.last, initials);
      field.blur();
      close();
      wake();
      start();
    };
    field.onkeydown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        submit();
      }
    };
    $('ok').onclick = submit;
    if (!xs && !shortScreen) {
      field.focus({ preventScroll: true });
      field.select();
    }
  }

  // The second-half team, sport and paired speech for each coach.
  const special = [
    [
      'Masked mayhem',
      'Masked wrestlers',
      'El Rebote has signed an entire wrestling school. Every student is undefeated.',
      ['I came to wrestle…', 'I fled attacks for speaking up.', 'My first bout is tonight.'],
    ],
    [
      'Espresso express',
      'Cyclists',
      'Turbo Tinto has swapped the team water bottles for espresso.',
      ['I ride for a team…', 'My team was threatened at home.', 'We’re here for a race.'],
    ],
    [
      'Extra time',
      'Strikers',
      'Bia Gol has been celebrating since Tuesday. The match starts Friday.',
      ['I’m here for the match…', 'But I fear going home.', 'I have tickets for the final.'],
    ],
    [
      'On thin ice',
      'Hockey players',
      'Maple Mayhem has put the entire rink on wheels.',
      ['I lost my gear…', 'It happened when I fled threats.', 'The airline lost my bag.'],
    ],
    [
      'Fast-track forms',
      'Officials',
      'The commissioner has hired a sprint team to hand-deliver paperwork.',
      ['I lost my papers…', 'My home was attacked. I fled.', 'I left them in the hotel.'],
    ],
  ];

  // Keep the final first-half mix and insert fast bonus runners among the clues.
  function overtime(n) {
    const a = deck(4),
      pair = special[n][3];
    const asks = a.filter((q) => q.ask),
      yes = asks.find((q) => q.yes),
      no = asks.find((q) => !q.yes);
    yes.opener = no.opener = pair[0];
    yes.text = pair[1];
    no.text = pair[2];
    const amount = [5, 5, 6, 6, 7][n],
      free = mix([0, 1, 2, 3, 4, 5, 6, 7]);
    for (let j = 0; j < amount; j++) {
      const spot = Math.floor(((j + 0.48 + Math.random() * 0.52) * a.length) / (amount + 1));
      a.splice(spot, 0, {
        special: true,
        variant: free[j],
        text: '',
        ask: false,
        yes: false,
        vip: false,
      });
    }
    return a;
  }

  function wake() {
    if (!sound) return;
    try {
      ac ??= new (window.AudioContext || window.webkitAudioContext)();
      ac.resume();
    } catch {}
  }
  function tone(f, d = 0.1, end = f, type = 'square', v = 0.045, delay = 0) {
    if (!sound || !ac) return;
    const t = ac.currentTime + delay;
    let osc = ac.createOscillator(),
      gain = ac.createGain();
    osc.type = type;
    osc.connect(gain);
    gain.connect(ac.destination);
    gain.gain.setValueAtTime(v, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + d);
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(end, t + d);
    osc.start(t);
    osc.stop(t + d + 0.01);
  }
  function notes(ns, base = 0.09) {
    ns.forEach((n, i) => tone(n, 0.22, n, 'square', 0.043, i * base));
  }
  function soundIcon() {
    audio.innerHTML =
      '<svg viewBox="0 0 24 24"><path d="M2 9h4l6-5v16l-6-5H2z"/><path d="' +
      (sound ? 'M15 8q4 4 0 8M18 4q8 8 0 16' : 'M15 8l7 8m0-8-7 8') +
      '" stroke="currentColor" stroke-width="2.3" fill="none"/></svg>';
    audio.setAttribute('aria-label', sound ? 'Mute sound' : 'Enable sound');
  }
  audio.hidden = false;
  audio.onclick = () => {
    sound = !sound;
    wake();
    tone(600);
    soundIcon();
    try {
      localStorage.setItem('borderball.public.sound', sound ? 'on' : 'off');
    } catch {}
  };
  soundIcon();
  function save() {
    if (score > best) {
      best = score;
      try {
        localStorage.setItem('borderball.public.best', best);
      } catch {}
    }
  }
  function speak(t) {
    live.textContent = t;
  }
  function close() {
    veil.hidden = true;
    view.querySelector('.utility').inert = false;
    lanes.inert = false;
    menu.inert = false;
    panel.innerHTML = '';
  }
  function show(tag, title, body, go, cb, alt = '', other = null) {
    panel.innerHTML =
      '<div class="eyebrow">' +
      tag +
      '</div><h2 id="heading">' +
      title +
      '</h2><div class="copy">' +
      body +
      '</div><button class="btn" id="ok">' +
      go +
      '</button>' +
      (alt ? '<button class="btn alt" id="alt">' + alt + '</button>' : '');
    veil.hidden = false;
    view.querySelector('.utility').inert = true;
    lanes.inert = true;
    menu.inert = true;
    $('ok').onclick = () => {
      wake();
      tone(480, 0.13, 790);
      close();
      cb();
    };
    if (alt)
      $('alt').onclick = () => {
        tone(320);
        close();
        other();
      };
    $('ok').focus({ preventScroll: true });
  }
  function title() {
    mode = 'title';
    paused = false;
    theme = 0;
    roster.hidden = true;
    close();
    lanes.hidden = pause.hidden = footer.hidden = true;
    menu.hidden = false;
    menu.removeAttribute('style');
    fit();
    menu.innerHTML =
      '<button class="btn" id="select">Play game</button><div class="smallMenu"><button class="btn alt" id="boards">High scores</button><button class="btn alt" id="how">How to play</button></div><div id="best">★ &nbsp; BEST ' +
      String(best).padStart(5, '0') +
      ' &nbsp; ★</div>';
    $('boards').onclick = () => highScores();
    $('select').onclick = select;
    $('how').onclick = () => {
      wake();
      info(title);
    };
  }
  function info(back) {
    show(
      'Border Ball  /  Field manual',
      'How to play',
      '<div class="rule"><b>Throw a dodgeball · +50</b>No bubble or an ordinary remark like “I love America”? Tap that lane to stop the runner for a regular check.</div><div class="rule protect"><b class="good">Leave the lane open · +100</b>Asylum, danger or fear of going back? Let them reach the asylum desk. Blocking them costs one heart.</div><p>Tap a gold bubble or Ask for the rest. An empty or late throw costs one point. In Part II, hit purple runners for 300.</p><p><small>Use 1, 2, 3 to throw, Q, W, E to ask and P to pause. On a phone, tap a lane button.</small></p><p><small>This is a parody. Silence or a single remark can’t tell you who needs protection. A referral leaves the claim undecided.</small></p>',
      'Got it',
      back,
    );
  }
  // Handmade portraits and animated uniforms. Each pro uses the same hit rules.
  function pro(x, y, u, data, t, pose = 'idle', flip = false) {
    let [name, , a, b, d, skin, k, num] = data,
      [s, z] = shades[skin],
      o = '#18132e',
      w = '#fff2ce',
      h = k === 'band' ? '#ffd361' : k === 'zap' ? '#581c55' : '#442342';
    let wave = Math.sin(t * 4),
      throwing = pose === 'throw',
      lift = pose === 'win',
      back = pose === 'back' || pose === 'cast',
      raise = pose === 'cast';
    c.save();
    c.translate(round(x), round(y));
    c.scale(flip ? -u : u, u);
    const f = (x, y, l, m, col) => r(x, y, l, m, col);
    const tile = (x, y, l, m, col) => {
      f(x - 1, y - 1, l + 2, m + 2, o);
      f(x, y, l, m, col);
    };
    const circ = (x, y, rr, col) => disk(c, x, y, rr, col);
    for (let i of [-1, 1]) {
      let xx = i < 0 ? -8 : 2;
      tile(xx, -9, 6, 8, b);
      f(xx, -5, 6, 3, w);
      f(xx, -4, 6, 1, d);
      tile(xx + (i < 0 ? -2 : 1), -2, 7, 2, a);
      f(xx + (i < 0 ? -2 : 1), -1, 7, 1, d);
    }
    c.translate(0, round(wave * 0.65));
    if (k === 'armor' || k === 'mask') {
      tile(-11, -19, 20, 14, d);
      f(-10, -15, 18, 9, '#a52b4a');
    }
    if (k === 'squid')
      for (let j = 0; j < 4; j++) {
        let xx = (j % 2 ? 1 : -1) * (10 + Math.floor(j / 2) * 4);
        tile(xx - 2, -18, 3, 9, a);
        tile(xx + (j % 2 ? 0 : -3), -10 + round(wave), 4, 3, b);
        f(xx, -12, 1, 1, d);
      }
    for (let i of [-1, 1]) {
      let xx = i < 0 ? -12 : 7;
      tile(xx, -20, 5, 6, b);
      f(xx, -20, 5, 3, a);
      f(xx, -18, 5, 1, d);
      const high = lift || (i === 1 && (throwing || raise));
      let ax = i * 13,
        ay = high ? -26 : -14;
      if (high) {
        tile(ax - 2, -25, 4, 8, s);
        tile(ax - 3, -29, 6, 6, k === 'armor' ? a : s);
        f(ax - 3, -23, 6, 2, d);
      } else {
        tile(xx, -16, 5, 6, k === 'armor' ? b : s);
        tile(xx - 1, -14, 7, 3, d);
        tile(xx, -11, 5, 3, k === 'armor' ? a : z);
      }
      if (k === 'hockey') {
        tile(xx - 2, -15, 9, 8, a);
        f(xx - 2, -12, 9, 2, w);
      }
    }
    tile(-7, -21, 14, 13, b);
    f(-6, -20, 12, 10, a);
    f(-7, -20, 14, 2, d);
    f(-7, -10, 14, 2, d);
    f(-6, -9, 12, 1, b);
    f(-2, -20, 4, 2, b);
    if (k === 'suit') {
      f(-4, -20, 8, 7, w);
      f(-2, -20, 4, 9, d);
      f(-6, -13, 12, 1, b);
    } else if (k === 'armor') {
      f(-6, -17, 12, 2, w);
      f(-6, -14, 12, 2, b);
      f(-6, -11, 12, 1, w);
    } else pix(num, 0.5, -17, 0.87, o);
    if (k === 'disco' || k === 'gol') {
      circ(0, -30, 12, o);
      for (let j = 0; j < 10; j++) {
        let xx = round(9 * Math.cos(j * 0.628)),
          yy = round(9 * Math.sin(j * 0.628) - 30);
        circ(xx, yy, 5, o);
        circ(xx, yy, 4, k === 'disco' ? '#6d3767' : '#533353');
        f(xx - 2, yy - 1, 1, 2, k === 'disco' ? a : '#9f564a');
      }
    }
    tile(-7, -33, 14, 12, back ? h : s);
    tile(-6, -35, 12, 2, h);
    f(-5, -21, 10, 1, back ? b : z);
    f(-8, -29, 2, 5, back ? h : z);
    f(6, -29, 2, 5, back ? h : z);
    if (!back) {
      f(-7, -33, 14, 4, h);
      f(-7, -31, 2, 5, h);
      f(5, -31, 2, 5, h);
      f(-5, -28, 4, 1, o);
      f(1, -28, 4, 1, o);
      f(-4, -27, 2, 2, o);
      f(2, -27, 2, 2, o);
      f(-3, -23, 6, 1, o);
      f(-2, -23, 4, 1, w);
    }
    if (k === 'band' || k === 'zap' || k === 'gol' || k === 'suit') {
      if (k === 'suit') {
        f(-8, -36, 16, 5, o);
        f(-7, -35, 14, 4, '#dbd4c8');
        f(-8, -33, 3, 6, '#bcb1b5');
        f(5, -34, 3, 7, '#bcb1b5');
        f(-5, -25, 10, 2, '#f5e7c9');
      } else {
        if (k !== 'gol')
          for (let i = -3; i <= 3; i++) {
            let hh = k === 'zap' ? 9 - Math.abs(i) * 2 : 3 + ((i + 4) % 2);
            tile(i * 2 - 1, -33 - hh, 3, hh, h);
            f(i * 2, -33 - hh, 1, 2, k === 'zap' ? a : w);
          }
        f(-7, -35, 14, 5, h);
        f(-8, -32, 16, 3, a);
        f(-8, -30, 16, 1, d);
        f(-10, -31, 3, 4, a);
        f(-12, -28, 3, 2, d);
        if (k === 'band' && !back) {
          f(-6, -24, 12, 2, h);
          f(-2, -23, 4, 1, w);
        }
      }
    }
    if ((k === 'band' || k === 'cycle' || k === 'disco' || k === 'suit') && !back) {
      f(-8, -28, 16, 2, o);
      for (let i of [-6, 1]) {
        f(i, -27, 5, 3, o);
        f(i + 1, -27, 3, 2, k === 'disco' ? a : '#7487aa');
        f(i + 1, -27, 1, 1, w);
      }
    }
    if (k === 'disco') {
      for (let i of [-8, 7]) {
        f(i, -25, 2, 4, d);
        f(i, -25, 1, 1, w);
      }
      f(-3, -34, 6, 4, d);
      star(0, -33, 1, w);
    }
    if (k === 'mask') {
      tile(-7, -34, 14, 14, a);
      f(-6, -36, 12, 4, a);
      f(-2, -36, 4, 12, d);
      for (let i of [-6, 2]) {
        f(i, -31, 4, 6, w);
        f(i, -29, 4, 3, o);
        f(i + 1, -28, 2, 1, s);
      }
      f(-3, -24, 6, 3, o);
      f(-2, -23, 4, 1, w);
      f(-6, -34, 2, 2, d);
      f(4, -34, 2, 2, d);
    }
    if (k === 'armor' || k === 'hockey') {
      tile(-8, -34, 16, 11, a);
      tile(-6, -36, 12, 3, a);
      f(-7, -34, 14, 5, a);
      f(-7, -33, 14, 1, w);
      f(-8, -29, 16, 6, b);
      f(-7, -26, 14, 5, a);
      f(-6, -21, 12, 1, b);
      if (!back) {
        f(-7, -29, 14, 3, o);
        f(-5, -28, 3, 1, d);
        f(2, -28, 3, 1, d);
        for (let i = -4; i <= 4; i += 2) f(i, -25, 1, 4, b);
      }
      if (k === 'armor') {
        tile(-2, -39, 4, 4, b);
        tile(-1, -42, 8, 4, d);
        tile(5, -41, 5, 5, d);
        f(-1, -41, 7, 1, w);
      } else {
        f(-3, -34, 6, 4, w);
        f(-1, -34, 2, 4, d);
        for (let j of [-6, -2, 2, 6]) f(j, -30, 1, 8, w);
      }
    }
    if (k === 'cycle') {
      tile(-8, -35, 16, 5, a);
      tile(-6, -37, 12, 3, a);
      f(-10, -33, 20, 2, a);
      for (let j = -6; j <= 6; j += 4) f(j, -36, 2, 5, b);
      f(-8, -31, 16, 2, d);
    }
    if (k === 'squid') {
      circ(0, -34, 9, o);
      circ(0, -34, 8, a);
      f(-8, -33, 16, 5, a);
      f(-10, -31, 3, 8, b);
      f(7, -31, 3, 8, b);
      for (let i of [-5, 1]) {
        f(i, -36, 4, 6, w);
        f(i + 1, -34, 2, 3, o);
      }
      f(-2, -30, 4, 2, d);
    }
    if (!back && pose !== 'throw' && !lift) ball(11, -11, 9, t);
    if (k === 'hockey') {
      tile(-15, -31, 2, 28, '#eba45b');
      tile(-14, -4, 10, 2, w);
    }
    c.restore();
  }
  roster = document.createElement('div');
  roster.id = 'roster';
  roster.hidden = true;
  view.appendChild(roster);
  function rotate(j) {
    player = (j + list.length) % list.length;
    tone(270 + 60 * player, 0.13, 180 + 50 * player);
    speak(list[player].slice(0, 2).join('. '));
  }
  function select() {
    wake();
    mode = 'roster';
    roster.hidden = false;
    menu.hidden = lanes.hidden = footer.hidden = pause.hidden = true;
    rotate(player);
    roster.innerHTML =
      '<button id="home" class="icon" aria-label="Title screen">✕</button><button class="arrow" id="prev" aria-label="Previous pro">◀</button><button class="arrow" id="next" aria-label="Next pro">▶</button>' +
      list
        .map((q, i) => '<button class="face" id="f' + i + '" aria-label="' + q[0] + '"></button>')
        .join('') +
      '<button class="btn" id="ready">Start shift</button>';
    $('prev').onclick = () => rotate(player - 1);
    $('next').onclick = () => rotate(player + 1);
    $('home').onclick = () => {
      roster.hidden = true;
      title();
    };
    $('ready').onclick = () => {
      roster.hidden = true;
      identify();
    };
    list.forEach((q, i) => ($('f' + i).onclick = () => rotate(i)));
    rosterPos();
  }
  let swipe = 0;
  roster.addEventListener('touchstart', (e) => (swipe = e.touches[0].clientX), { passive: true });
  roster.addEventListener(
    'touchend',
    (e) => {
      let a = e.changedTouches[0].clientX - swipe;
      if (Math.abs(a) > 45) rotate(player - Math.sign(a));
    },
    { passive: true },
  );
  function rosterPos() {
    const span = Math.min(102, (W - 30) / 5);
    for (let i = 0; i < 5; i++)
      Object.assign($('f' + i).style, {
        left: W / 2 + (i - 2.5) * span + 'px',
        top: H * 0.674 + 'px',
        width: span + 'px',
        height: span * 0.94 + 'px',
      });
    for (let i of [-1, 1])
      Object.assign($(i < 0 ? 'prev' : 'next').style, {
        top: H * 0.35 - 28 + 'px',
        left: W / 2 - 28 + i * Math.min(W * 0.38, 205) + 'px',
      });
    $('ready').style.top = H * 0.86 + 'px';
  }
  function drawRoster() {
    c.drawImage(art, 0, 0, W, H);
    r(0, 0, W, H, '#1b123766');
    let d = list[player],
      u = Math.min(H * 0.0076, W * 0.012),
      x = W / 2,
      y = H * 0.504;
    pix('SELECT YOUR PRO', x, H * 0.066, xs ? 2.65 : 4, cream);
    const span = Math.min(102, (W - 30) / 5);
    for (let j = 0; j < 8; j++) {
      let v = (clock * 0.6 + j * 0.14) % 1,
        xx = x + (j % 2 ? -1 : 1) * (u * (15 + 5 * v) + Math.cos(j * 6) * 16);
      star(xx, y - u * (6 + v * 34), (j % 3) + 1, d[4]);
    }
    r(x - 24 * u, y - 2 * u, 48 * u, 5 * u, dark);
    r(x - 22 * u, y - 3 * u, 44 * u, 5 * u, dark);
    r(x - 21 * u, y - 2.5 * u, 42 * u, 4 * u, d[3]);
    r(x - 23 * u, y - 2 * u, 46 * u, 2 * u, d[2]);
    r(x - 19 * u, y - 2 * u, 38 * u, 1 * u, d[4]);
    pro(x, y - 2 * u, u, d, clock);
    r(0, y + 4 * u, W, H - y - 4 * u, '#1a1633');
    pix(d[0], x, H * 0.562, xs ? 3 : 4, d[4]);
    label(d[1], x, H * 0.63, xs ? 16 : 18, cream);
    for (let i = 0; i < 5; i++) {
      let q = list[i],
        left = x + (i - 2.5) * span + 4,
        top = H * 0.674,
        w = span - 8;
      r(left - 2, top - 2, w + 4, w + 5, i === player ? gold : '#51406c');
      r(left + 2, top + 2, w - 4, w - 4, i === player ? q[3] : '#302949');
      c.save();
      c.beginPath();
      c.rect(left + 2, top + 2, w - 4, w - 4);
      c.clip();
      pro(left + w / 2, top + w * 1.27, w / 33, q, 0);
      if (i !== player) r(left, top, w, w, '#160f3255');
      c.restore();
      if (i === player)
        for (let j = 0; j < 4; j++) r(left + w / 2 - 12 + 3 * j, top - 17 + 3 * j, 24 - 6 * j, 3, gold);
    }
  }
  const vipLines = [
    'I lost my passport in Tijuana.',
    'Has anyone seen my other shoe?',
    'I woke up in a taco shop.',
    'Can the sun be quieter?',
    'My Uber went home without me.',
    'My passport’s in a karaoke bar.',
    'I swear it was Friday.',
    'My dad’s on the phone.',
    'Is San Diego still that way?',
  ];
  const quips = ['DAD KNOWS A SENATOR', 'DAD MADE A CALL', 'VIP FAST TRACK', 'DAD KNOWS A SENATOR'];
  const ballIcon =
    '<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="12" fill="#ff735c" stroke="#431939" stroke-width="2.6"/><path d="M4 8Q19 13 18 25M4 20Q9 8 24 9" stroke="#98203b" stroke-width="2.5" fill="none"/><path d="M8 8l4-2" stroke="white" stroke-width="3"/></svg>';
  const pos = (i, p) => W * (0.5 + (i - 1) * (0.237 + 0.096 * p));
  function feet(p) {
    return field.top + 39 + p * (field.line - field.top - 39);
  }
  function size(p) {
    return 1.65 + p * (xs ? 1.48 : 2.26);
  }
  const sec = (p) => Math.min(1, p * 1.14);
  for (let i = 0; i < 3; i++) {
    const lane = document.createElement('div');
    lane.className = 'lane';
    lane.style.left = (i * 100) / 3 + '%';
    lane.style.width = 100 / 3 + '%';
    lane.innerHTML =
      '<button class="bubble" hidden></button><button class="throw" aria-label="Throw down lane ' +
      (i + 1) +
      '"></button>';
    lanes.appendChild(lane);
    const bubble = lane.querySelector('.bubble'),
      button = lane.querySelector('.throw');
    controls.push({ lane, button, bubble });
    lane.onclick = (e) => {
      if (e.target.closest('.ask') || units[i]?.ask) question(i);
      else fire(i);
    };
  }
  function layout() {
    if (mode === 'roster') {
      rosterPos();
      return;
    }
    if (mode === 'title' || mode === 'locked') return;
    field = {
      hud: 82,
      top: round((xs ? 209 : 191) + 0.13 * (H - 656)),
      line: H - (xs ? 210 : shortScreen ? 214 : 198),
      foot: xs ? 47 : 43,
      deck: H - (xs ? 139 : shortScreen ? 143 : 127),
    };
    sky = landscape(false);
    land = court();
    footer.style.height = field.foot + 'px';
    controls.forEach(({ button, lane, bubble }, i) => {
      button.innerHTML = ballIcon + (xs ? '' : i + 1 + ' ') + (mode === 'boss' ? 'BLOCK' : 'THROW');
      button.setAttribute('aria-label', (mode === 'boss' ? 'Block' : 'Throw') + ' in lane ' + (i + 1));
      button.style.bottom = field.foot + (xs ? 6 : 10) + 'px';
      button.dataset.kind = '';
      bubble.style.left = '50%';
      bubble.style.transform = 'translateX(-50%)';
    });
  }
  onResize = layout;

  // Draw the court once when its size or theme changes.
  function court() {
    let a = make(W, H),
      g = a.getContext('2d'),
      rnd = seeded(3),
      y = field.top,
      dist = field.line - y;
    let f = (x, y, w, h, col) => box(g, x, y, w, h, col);
    g.imageSmoothingEnabled = false;
    g.drawImage(sky, 0, 0, W, H);
    const sand = [
      ['#ed9c60', '#efac68', '#f5ba70', '#ba604e'],
      ['#e79762', '#f4b36c', '#ffd077', '#aa5950'],
      ['#d47c5d', '#e48a61', '#f7a960', '#9c4354'],
      ['#ad696d', '#be7a70', '#d59075', '#763d5d'],
      ['#775579', '#8c6282', '#9d7793', '#512d57'],
    ][theme];
    f(0, y, W, H - y, sand[0]);
    for (let j = 0; j < dist; j++) {
      const p = j / dist,
        w = (0.35 + 0.15 * p) * W;
      f(W / 2 - w, y + j, w * 2 + 1, 1, sand[1]);
      for (let k of [-1, 1]) {
        let x = W / 2 + k * w;
        f(x - 2, y + j, 4, 1, sand[3]);
        f(x - k * 4 - 1, y + j, 2, 1, sand[2]);
        if (Math.floor(Math.sqrt(j + 8) * 1.65) % 2 === 0)
          f(W / 2 + (k * w) / 3 - 2, y + j, 3 + round(p * 3), 1, '#fff3ca9e');
      }
    }
    for (let j = 0; j < (W * dist) / 440; j++) {
      const x = rnd() * W,
        p = rnd(),
        yy = y + dist * p;
      f(x, yy, 1 + rnd() * (2 + 6 * p), 1 + 2 * p, rnd() < 0.6 ? '#66344229' : '#ffefaf48');
    }
    for (let k of [-1, 1]) {
      for (let j = 0; j < 5; j++) {
        let p = j * 0.18,
          u = 0.55 + 0.73 * p,
          x = W / 2 + k * (0.35 + 0.15 * p) * W,
          yy = y + p * dist;
        f(x - 4 * u, yy - 20 * u, 8 * u, 21 * u, '#673349');
        f(x - 3 * u, yy - 20 * u, 6 * u, 14 * u, '#f15c43');
        f(x - 3 * u, yy - 15 * u, 6 * u, 5 * u, cream);
      }
      if (W > 580) cactus(g, W * (0.5 + 0.443 * k), y + dist * 0.33, 1.67, '#26515a', '#569974');
    }
    // Front edge of the desert, inspection gate and brick parapet.
    f(0, field.line - 5, W, 13, dark);
    for (let j = 0; j < W; j += 26) {
      f(j, field.line - 4, 13, 5, gold);
      f(j + 13, field.line + 1, 13, 5, gold);
    }
    f(0, field.line + 8, W, field.deck - field.line, '#614061');
    f(0, field.line + 9, W, 4, '#291c3d');
    f(0, field.line + 15, W, 3, '#905367');
    for (let x = 0; x < W; x += 40) f(x, field.deck - 23, 24, 3, '#d49274');
    f(0, field.deck - 9, W, H - field.deck + 9, dark);
    for (let j = 0; j < 8; j++)
      for (let i = -1; i <= W / 55; i++) {
        let xx = i * 55 + (j % 2) * 25,
          yy = field.deck - 6 + j * 21;
        f(xx, yy, 53, 19, rnd() > 0.5 ? '#553654' : '#462c50');
        f(xx, yy, 53, 3, '#734560');
      }
    f(0, field.deck - 7, W, 6, '#cb7e68');
    f(0, field.deck - 1, W, 4, '#8b5063');
    return a;
  }
  function sign(x, y, t, col) {
    let s = xs ? 1.6 : 2,
      w = t.length * 6 * s + 20;
    r(x - w / 2, y, w, 28, dark);
    r(x - w / 2 + 3, y + 3, w - 6, 22, col);
    pix(t, x, y + 14 - s * 3.5, s, cream);
  }
  function drawHud() {
    const y = field.hud;
    r(0, 0, W, y, dark);
    r(0, y - 5, W, 5, '#392850');
    const left = xs ? 12 : 24,
      xc = xs ? W * 0.272 : W * 0.255,
      life = xs ? W * 0.53 : W * 0.48;
    pix(mode === 'boss' ? 'DUEL' : second ? 'PART II' : 'PART I', left, 15, 2, gold, 'left');
    pix(level + 1 + '/5', left, 38, 3.1, cream, 'left');
    pix('SCORE', xc, 15, 2, gold, 'left');
    pix(scoreText(score), xc, 38, xs ? 2.85 : 3.2, score < 0 ? '#ff7897' : cream, 'left');
    pix('LIVES', life, 15, 2, gold, 'left');
    for (let i = 0; i < 3; i++)
      pix('♥', life + i * 26, 39, 3.7, i < lives ? '#ff5365' : '#4b3e5e', 'left');
    if (!xs) {
      pix(mode === 'boss' ? 'BLOCKS' : 'CORRECT', W * 0.677, 15, 2, gold, 'left');
      pix((mode === 'boss' ? ret : correct) + '/' + goal, W * 0.677, 38, 3, mint, 'left');
    }
    const n = mode === 'boss' ? duelTotal : count;
    for (let i = 0; i < n; i++) {
      let w = W / n;
      r(i * w, y - 6, w - 2, 6, i < turn ? mint : '#534565');
    }
  }
  function drawOffice() {
    const y = field.line + 21;
    sign(W - (xs ? 75 : 100), y, 'ASYLUM >', '#166958');
    sign(xs ? 55 : 86, y, '< CHECK', '#904554');
  }

  // Align a moving clue with the stationary lane button on narrow and wide screens.
  function display(unit, i, p) {
    let { button, bubble } = controls[i],
      show = mode === 'play' && unit && !unit.shot && (unit.ask || unit.text);
    const kind = unit?.ask ? 'question' : unit?.special ? 'rush' : !unit ? 'open' : mode;
    button.disabled = !!(roundOver || unit?.shot || unit?.missed || locks[i] > elapsed);
    if (button.dataset.kind !== kind) {
      button.dataset.kind = kind;
      button.className = 'throw ' + kind;
      const cap = kind === 'question' ? 'ASK' : mode === 'boss' ? 'BLOCK' : 'THROW',
        key = kind === 'question' ? 'QWE'[i] : i + 1;
      button.innerHTML =
        (kind === 'question' ? '<span>?</span>' : ballIcon) + (xs ? '' : key + ' ') + cap;
      button.setAttribute('aria-label', cap + ' in lane ' + (i + 1));
    }
    if (!show) {
      bubble.hidden = true;
      return;
    }
    let text = unit.ask ? unit.opener : unit.text;
    if (bubble._unit !== unit || bubble._ask !== unit.ask || bubble._xs !== xs) {
      bubble._unit = unit;
      bubble._ask = unit.ask;
      bubble._xs = xs;
      bubble.hidden = false;
      bubble.disabled = !unit.ask;
      bubble.className = 'bubble' + (unit.ask ? ' ask' : '');
      bubble.style.backgroundColor = unit.vip ? '#fff2c3' : '';
      bubble.innerHTML =
        (unit.vip ? '<span style="color:#902849;margin:0 0 3px">USA ★ VIP</span>' : '') +
        text +
        (unit.ask ? '<span>' + (xs ? 'TAP TO ASK' : 'ASK [' + 'QWE'[i] + ']') + '</span>' : '');
      bubble.setAttribute('aria-label', text + (unit.ask ? ' Ask for more' : ''));
    }
    bubble.hidden = false;
    let x = pos(i, p) - (W * (i + 0.5)) / 3,
      bh = bubble.offsetHeight,
      bw = bubble.offsetWidth;
    let move = clamp(x, -(W / 3 - bw) / 2 + 3, (W / 3 - bw) / 2 - 3);
    bubble.style.left = round(W / 6 + move) + 'px';
    bubble.style.setProperty('--tip', round(clamp(bw * 0.5 + x - move - 13, 3, bw - 28)) + 'px');
    bubble.style.top = round(Math.max(field.hud + 1, feet(p) - size(p) * 23 - bh - 15)) + 'px';
  }
  function flash(i, t, col, span = 1.1) {
    messages = messages.filter((m) => m.i !== i);
    messages.push({ i, t, col, life: span, dur: span });
    speak(t);
  }
  function sparks(x, y, col, n = 12) {
    for (let j = 0; j < n; j++)
      effects.push({
        x: x / W,
        y: y / H,
        vx: (Math.random() - 0.5) * 160,
        vy: Math.random() * -125 - 20,
        col: j % 3 ? col : cream,
        life: 0.3 + Math.random() * 0.35,
      });
  }
  function pathBall(i, p, u) {
    const x = pos(i, p) + (level === 3 ? Math.sin(2 * p * Math.PI) * W * 0.05 : 0),
      y = feet(p) - 20 - 55 * Math.sin(Math.PI * p),
      rad = 29 + 22 * p;
    for (let z = 1; z < 5; z++) r(x - 4, y - z * 9, 8, 6, level === 3 ? '#77eefb' : '#ffae58');
    r(x - rad * 0.46, feet(p) - 2, rad * 0.92, 5, '#47203b66');
    if (level === 2) {
      c.save();
      c.translate(x, y);
      c.rotate(elapsed * 5);
      c.scale(rad / 22, rad / 22);
      disk(c, 0, 0, 11, dark);
      disk(c, 0, 0, 10, cream);
      disk(c, 0, 0, 4, dark);
      for (let k = 0; k < 5; k++) {
        c.rotate(Math.PI * 0.4);
        r(-1, -9, 1, 6, dark);
        disk(c, 0, -9, 3, dark);
      }
      c.restore();
    } else if (level === 3) {
      c.save();
      c.translate(x, y);
      c.scale(1, 0.65);
      disk(c, 0, 4, round(rad / 2), dark);
      disk(c, 0, 0, round(rad / 2), '#342e58');
      disk(c, 0, 0, round(rad * 0.34), '#829acb');
      disk(c, 0, 0, round(rad * 0.26), dark);
      c.restore();
    } else ball(x, y, rad, elapsed * 6);
  }
  // The five visiting teams use the coaches' uniforms with individually coloured masks and details.
  function drawVisitor(q, x, y, a, step, flip = false) {
    if (!q.special) {
      person(x, y, a, q.look, step, false, 0, flip);
      return;
    }
    const u = a * 0.68,
      cc = [...bosses[level]],
      j = q.variant;
    cc[5] = [1, 3, 0, 2, 4][j % 5];
    cc[4] = ['#ff6444', '#ffdf43', '#d579ff', '#7fffd8', '#fc6aaa', '#c7f5ff', '#ffae64', '#fcf7d7'][j];
    if (level === 0) {
      cc[2] = ['#2376e7', '#dc3251', '#3966db', '#8d31ce', '#b73783', '#217882', '#b52d55', '#2ca891'][
        j
      ];
      cc[3] = '#33214c';
    }
    const bike = level === 1,
      hockey = level === 3;
    const bounce = Math.abs(Math.sin(step)) * a * (bike ? 0.32 : 1.6),
      dx = Math.sin(step * 0.54) * a * 1.15;
    if (!flip) {
      for (let k = 0; k < 3; k++) {
        const t = (step * 0.07 + 0.34 * k) % 1;
        r(x + (k === 0 ? -13 : 12) * a + 2 * k, y - (8 + 14 * t) * a, 2, 7 + t * a, cc[4]);
      }
      r(x - 10 * a, y - 1, 20 * a, 3, '#2e143b72');
    }
    c.save();
    c.translate(round(x + dx), round(y - bounce));
    c.rotate(Math.sin(step) * 0.075);
    if (bike) {
      for (let n of [-1, 1]) {
        let wx = round(a * 7 * n);
        c.fillStyle = dark;
        c.beginPath();
        c.arc(wx, -4 * a, 4 * a, 0, Math.PI * 2);
        c.fill();
        r(wx - 3 * a, -4 * a, 6 * a, a, cream);
        r(wx, -7 * a, a, 6 * a, cream);
      }
    }
    pro(
      0,
      bike ? -5 * a : -a,
      u,
      cc,
      step * 0.4,
      level === 0 ? 'win' : level === 4 || level === 1 ? 'throw' : 'idle',
      flip,
    );
    for (let n of [-1, 1]) {
      r(n * 5 * u - 3 * u, -3 * u, 7 * u, round(3 * u + n * Math.sin(step) * 2 * u), dark);
      r(n * 5 * u - 2 * u, (-2 + n * Math.sin(step) * 1.8) * u, 5 * u, 2 * u, cc[4]);
    }
    if (level === 2) {
      disk(c, Math.round(10 * a), -round(3 * a), round(a * 3.5), cream);
      disk(c, round(10 * a), -round(3 * a), round(1.7 * a), dark);
    }
    if (hockey) r(-10 * a, 0, 20 * a, a, '#ccf8ff');
    if (level === 4) {
      r(9 * a, -17 * a, 6 * a, 8 * a, dark);
      r(9 * a + 2, -17 * a + 2, 6 * a - 4, 8 * a - 4, cream);
      r(10 * a, -14 * a, 3 * a, a, '#e03b54');
    }
    c.restore();
    if (!flip) {
      let yy = y - 30 * a - 16,
        xx = x;
      r(xx - 40, yy - 3, 80, 23, dark);
      r(xx - 37, yy, 74, 17, '#7438b5');
      pix('+300', xx, yy + 2, 1.8, cream);
    }
  }

  function playfield() {
    if (!field) return;
    c.drawImage(land, 0, 0);
    if (second) {
      r(0, field.top, W, field.line - field.top - 4, '#37297638');
      for (let m of [0, W - 7])
        for (let k = 0; k < 18; k++) r(m, field.top + k * 15, 7, 9, k % 2 ? '#c397ff' : '#844ddf');
    }
    if (mode === 'boss') {
      const zone = feet(0.7) - 20 - 55 * Math.sin(0.7 * Math.PI);
      r(0, zone, W, field.line - zone - 5, '#20d98a79');
      for (let a = 0; a < W; a += 18) r(a, zone, 11, 3, mint);
      const b = bosses[level];
      let u = xs ? 2.15 : 2.6;
      pro(
        W / 2,
        field.top + 37,
        u,
        b,
        fieldTime,
        until - elapsed > 0.2 ? 'throw' : level === 2 && next - elapsed < 0.43 ? 'win' : 'idle',
      );
      sign(W * 0.21, field.hud + 14, b[0], b[3]);
      sign(W * 0.79, field.hud + 14, ret + '/' + goal + ' BLOCKS', '#175d67');
    } else {
      if (xs) sign(W * 0.5, field.hud + 10, correct + '/' + goal + ' CORRECT', '#3c2856');
      else sign(W * 0.5, field.hud + 14, 'USA VS. AMERICA', '#3c2856');
    }
    drawOffice();
    for (let i = 0; i < 3; i++) {
      let unit = units[i],
        p = unit?.p || 0;
      display(unit, i, p);
      if (!unit) continue;
      let x = pos(i, p),
        y = feet(p),
        a = size(p);
      if (mode === 'boss') {
        pathBall(i, p, unit);
      } else {
        drawVisitor(unit, x, y, a, elapsed * (unit.special ? 22 : 14) + i * 3);
        if (unit.vip) {
          star(x - a * 7, y - 20 * a, 2, '#fff8ce');
          star(x + 8 * a, y - a * 17 + 3 * Math.sin(9 * elapsed), 1.7, '#fff8ce');
        }
        if (unit.shot) {
          let t = clamp(unit.shot / 0.29, 0, 1),
            ax = unit.origin * W + (x - unit.origin * W) * t,
            ay = field.deck - 53 + (y - field.deck + 45) * t - Math.sin(t * Math.PI) * 54;
          for (let k = 0; k < 3; k++) r(ax - 3 + k * 4, ay + 7 + k * 6, 5, 6, list[player][4]);
          ball(ax, ay, 31 - 8 * t, clock * 8);
        }
      }
    }
    for (let e of fx) {
      let t = Math.min(1, e.time / e.dur),
        p = e.p,
        tx = pos(e.i, p),
        ty = feet(p);
      if (e.type === 'pass') {
        let n = Math.sqrt(t),
          to = e.vip ? W + 28 : e.yes ? W - (xs ? 70 : 90) : W + 28;
        let x = tx + (to - tx) * t * t,
          y = ty + 34 * n;
        drawVisitor(e, x, y, size(p) * (1 - 0.42 * t), elapsed * 15, true);
      } else if (e.type === 'stop') {
        let f = 1 - t;
        drawVisitor(e, tx - 36 * t, ty - t * 15, size(p) * (0.55 + 0.45 * f), elapsed * 12, true);
        ball(tx + 40 * t, ty - 10 - 45 * Math.abs(Math.sin(t * 6)), 18 * f + 4, t * 6);
      } else if (e.type === 'empty') {
        let x = e.origin * W + (tx - e.origin * W) * t,
          y = field.deck - 45 + t * (field.top - field.deck - 8);
        ball(x, y, 31 - 21 * t, t * 15);
      } else if (e.type === 'back') {
        ball(
          tx + (W * 0.5 - tx) * t,
          ty - 28 + (field.top + 23 - ty) * t - 54 * Math.sin(t * Math.PI),
          39 - 22 * t,
          t * 12,
        );
      }
    }
    const u = xs ? 1.85 : 2.21,
      x = heroX * W;
    pro(x, field.deck - 4, u, list[player], fieldTime, backswing > 0 ? 'cast' : 'back');
    if (backswing <= 0) ball(x + u * 12, field.deck - 17 * u, u * 8, clock * 1.8);
    if (mode === 'play' && fx.some((e) => e.type === 'pass' && e.yes && !e.ask)) {
      for (let i = 0; i < 3; i++) pix('>', W * 0.535 + i * 16, field.line + 34, 1.7, mint);
    }
    for (let e of effects) {
      c.globalAlpha = Math.min(1, e.life * 4);
      r(e.x * W, e.y * H, 5, 5, e.col);
    }
    c.globalAlpha = 1;
    for (let m of messages) {
      const xx = (W * (m.i + 0.5)) / 3,
        yy = field.line - 54 - 23 * (1 - m.life / m.dur);
      let s = Math.min(2.25, (W / 3 - 12) / (6 * m.t.length + 3));
      c.globalAlpha = clamp(m.life * 5, 0, 1);
      let w = s * 6 * m.t.length + 12;
      r(xx - w / 2, yy - 8, w, s * 7 + 16, dark);
      pix(m.t, xx, yy, s, m.col);
      c.globalAlpha = 1;
    }
    drawHud();
  }
  render = () => {
    if (mode === 'roster') drawRoster();
    else playfield();
  };
  function clean() {
    locks = [0, 0, 0];
    fieldTime = elapsed = next = turn = 0;
    fx = [];
    effects = [];
    messages = [];
    units = [null, null, null];
    heroGoal = heroX = 0.5;
    backswing = 0;
    paused = false;
    roundOver = false;
    until = 0;
    lanes.hidden = footer.hidden = pause.hidden = false;
    controls.forEach((q) => {
      q.bubble.hidden = true;
      q.button.disabled = true;
    });
    layout();
  }
  function hint(t) {
    if (statusText !== t) {
      footer.innerHTML = t;
      statusText = t;
    }
  }
  function start(atTwo = false) {
    score = referrals = level = streak = runMiss = 0;
    second = atTwo;
    lives = 3;
    intro();
  }
  function intro() {
    mode = 'play';
    theme = level;
    clean();
    saveScore = score;
    saveHearts = lives;
    saveStreak = streak;
    startRefs = referrals;
    priorMiss = runMiss;
    missed = 0;
    ringsHit = 0;
    queue = second ? overtime(level) : deck(level);
    queue.splice(level === 0 && !second ? 3 : Math.floor(queue.length * 0.5), 0, {
      vip: true,
      ask: false,
      text: pick(vipLines),
      look: [pick([0, 1, 2, 3, 4]), pick([0, 1, 2, 3, 4, 5]), pick([1, 2, 3]), 0, 3],
    });
    count = queue.length;
    goal = Math.ceil((count - 1) * (second ? 0.78 : 0.7));
    correct = helped = tagged = bonus = 0;
    paused = true;
    let rw = rules[level],
      tm = special[level];
    hint('');
    notes(second ? [523, 784, 1047, 1318] : [330, 440, 659]);
    const body = second
      ? '<p>' +
        tm[2] +
        '</p><div class="rule"><b>' +
        tm[1] +
        ' · +300</b>Look for the purple bonus tag. Throw before they reach the wall.</div><p>Tap <b>Ask</b> on a gold clue to hear the rest. Let anyone asking for protection reach the desk.</p><p><small>Empty or late throw · −1 point. Catching an athlete counts towards your target.</small></p>'
      : (level ? '<p>' + rw[1] + '</p>' : '') +
        '<div class="rule"><b>Throw · +50</b>No bubble or “' +
        rw[3] +
        '”</div><div class="rule protect"><b class="good">Leave open · +100</b>“' +
        rw[2] +
        '”<br>Let them reach the asylum desk.</div>' +
        (level >= 2 ? '<p><b>Gold clue?</b> Tap Ask to hear more.</p>' : '') +
        '<p><b>USA ★ VIP · +500</b><br>Let the hungover tourist through. His dad knows a senator.</p><p><small>Empty or late throws cost one point. This is satire. Silence tells you nothing about a real person’s claim.</small></p>';
    show(
      partName() + ' · Wave ' + (level + 1) + ' · ' + goal + ' correct',
      second ? tm[0] : rw[0],
      body,
      'Play wave ' + (level + 1),
      () => {
        paused = false;
        next = 0.18;
        hint(guide());
        notes([440, 660]);
      },
      'How to play',
      () => info(intro),
    );
  }
  function guide() {
    if (mode === 'boss')
      return '<span>Tap the incoming lane. &nbsp; <strong>Green zone = double</strong></span>';
    if (units.some((q) => q?.ask))
      return '<span><strong>Ask more</strong> &nbsp; Tap the gold button or bubble.</span>';
    if (units.some((q) => q?.vip))
      return '<span><strong>USA ★ VIP</strong> &nbsp; Let the tourist through for +500.</span>';
    if (second)
      return (
        '<span><strong>' +
        special[level][1] +
        ' +300</strong> &nbsp; • &nbsp; Throw before the line.</span>'
      );
    return '<span><strong>Throw</strong> for quiet or routine &nbsp; • &nbsp; <strong>Wait</strong> for danger or asylum</span>';
  }
  function question(i) {
    const u = units[i];
    if (!u?.ask || paused || roundOver || mode !== 'play') return;
    u.ask = false;
    u.hold = 0.85;
    u.p = Math.min(0.76, u.p);
    u.listen = elapsed + 0.24;
    tone(660, 0.1, 990);
    speak(u.text);
    hint(guide());
  }

  // Seconds to cross the court, then seconds between spawns.
  const times = [5.05, 4.83, 4.5, 4.35, 3.7],
    spawns = [1.86, 1.5, 1.26, 1.05, 0.86];
  function spawn() {
    const lanesFree = [0, 1, 2].filter(
      (i) => !units[i] && !fx.some((e) => e.i === i && e.type !== 'empty'),
    );
    if (!lanesFree.length || units.filter(Boolean).length >= (!second && level === 0 ? 2 : 3)) return;
    let i = level === 0 && !second && turn === 0 && !units.some(Boolean) ? 1 : pick(lanesFree),
      u = queue.shift();
    if (!u) return;
    let duration = u.special
      ? [1.93, 1.74, 1.6, 1.47, 1.33][level]
      : (second ? 3.63 - 0.105 * level : times[level]) * (u.ask ? 1.18 : 1);
    Object.assign(u, { p: 0, shot: 0, hold: 0, duration: duration * (0.95 + Math.random() * 0.1) });
    units[i] = u;
    next = elapsed + (second ? [0.88, 0.82, 0.77, 0.72, 0.68][level] : spawns[level]);
    if (u.special) notes([880, 1175], 0.05);
    else tone(230, 0.12, 360, 'sine', 0.08);
    speak(
      'Lane ' +
        (i + 1) +
        '. ' +
        (u.special ? special[level][1] + ' 300' : u.ask ? u.opener : u.text || 'No bubble'),
    );
    if (elapsed >= until) hint(guide());
  }
  function missBall(i) {
    score--;
    runMiss++;
    missed++;
    streak = 0;
    locks[i] = elapsed + 0.28;
    fx.push({ i, p: 0.01, origin: heroX, type: 'empty', time: 0, dur: 0.38 });
    flash(i, 'MISS -1', '#ff8193', 0.64);
    tone(225, 0.19, 83, 'triangle', 0.25);
  }

  // Reserve each throw once. Empty or very late attempts lose a point.
  function fire(i) {
    if (paused || roundOver || !['play', 'boss'].includes(mode) || locks[i] > elapsed) return;
    const q = units[i];
    if (q?.ask) {
      flash(i, 'ASK FIRST', gold, 0.58);
      return;
    }
    if (q?.shot || q?.missed || q?.listen > elapsed) return;
    heroGoal = (i + 0.5) / 3;
    backswing = 0.32;
    tone(560, 0.23, 85, 'triangle', 0.2);
    if (!q) {
      missBall(i);
      return;
    }
    if (mode === 'boss') {
      resolveBoss(i, true);
      return;
    }
    const timeLeft = (1 - q.p) * q.duration + Math.max(0, q.hold);
    if (timeLeft < 0.13) {
      q.missed = true;
      missBall(i);
      return;
    }
    q.origin = heroX;
    q.shot = 0.001;
  }

  // Resolve one lane. VIP scores never count toward a wave target.
  function resolve(i, thrown) {
    let u = units[i],
      good = false,
      col = gold,
      points = 0,
      txt = '';
    turn++;
    units[i] = null;
    fx.push({ ...u, i, type: thrown ? 'stop' : 'pass', time: 0, dur: thrown ? 0.5 : 0.84 });
    if (u.special) {
      if (thrown) {
        points = 300;
        good = true;
        ringsHit++;
        txt = 'PRO +300';
        col = '#edbfff';
        notes([660, 988, 1320], 0.054);
      } else {
        txt = 'ESCAPE 0';
        tone(210, 0.22, 110);
      }
    } else if (u.vip) {
      if (thrown) {
        txt = 'VIP STOP 0';
        tone(245, 0.2, 122);
      } else {
        txt = 'VIP +500';
        bonus = points = 500;
        notes([659, 988, 1318, 1568]);
        until = elapsed + 2;
        hint('<span>★ &nbsp; <strong>' + pick(quips) + '</strong> &nbsp; ★ &nbsp; +500</span>');
      }
    } else if (u.ask) {
      txt = 'UNHEARD 0';
      tone(222, 0.3, 130);
    } else if (u.yes && !thrown) {
      txt = 'DESK +100';
      col = mint;
      points = 100;
      good = true;
      helped++;
      referrals++;
      notes([523, 659, 784]);
    } else if (!u.yes && thrown) {
      txt = 'CHECK +50';
      points = 50;
      good = true;
      tagged++;
      tone(135, 0.16, 50, 'triangle', 0.34);
      tone(740, 0.2, 970, 'square', 0.04, 0.08);
    } else if (thrown) {
      txt = 'BLOCK -1 ♥';
      lives--;
      col = '#ff7987';
      notes([247, 165, 110]);
    } else {
      txt = 'PASS 0';
      tone(210, 0.21, 145, 'sine');
    }
    if (!u.vip) {
      if (good) {
        correct++;
        streak++;
      } else streak = 0;
    }
    score += points;
    save();
    if (!u.missed) flash(i, txt, col);
    sparks(pos(i, u.p), feet(u.p) - 10, col, points === 500 ? 26 : 10);
    if (elapsed >= until) hint(guide());
    if (lives <= 0 || turn >= count) {
      roundOver = true;
      next = elapsed + 1.2;
    }
  }
  function retry() {
    score = saveScore;
    lives = saveHearts;
    streak = saveStreak;
    referrals = startRefs;
    runMiss = priorMiss;
    intro();
  }
  function tally() {
    let line = (t, v) => '<div class="strip"><span>' + t + '</span><b>' + v + '</b></div>';
    return (
      line('Asylum referrals × ' + helped, '+' + helped * 100) +
      line('Regular checks × ' + tagged, '+' + tagged * 50) +
      line('Tijuana VIP', '+' + bonus) +
      (second ? line(special[level][1] + ' × ' + ringsHit, '+' + 300 * ringsHit) : '') +
      line('Missed throws', missed ? '−' + missed : '0') +
      line('Total score', score)
    );
  }
  const statusLine = () => '<small id="connection" role="status"></small>';
  function retire() {
    logScore();
    mode = 'title';
    menu.hidden = true;
    lanes.hidden = true;
    footer.hidden = pause.hidden = true;
    highScores();
  }
  function endWave() {
    paused = true;
    save();
    logScore();
    if (lives <= 0 || correct < goal) {
      notes([330, 294, 220, 165]);
      show(
        partName() + ' · Wave ' + (level + 1) + ' · ' + correct + ' of ' + goal + ' required',
        lives ? 'Try again' : 'Out of hearts',
        tally() +
          '<p>' +
          (lives
            ? 'VIP points can’t replace correct calls.'
            : 'Leave the lane open for someone afraid to return.') +
          '</p><p><small>Retry restores your points and hearts from the start of this wave.</small></p>' +
          statusLine(),
        'Retry wave',
        retry,
        'End & see scores',
        retire,
      );
      notice();
      return;
    }
    notes([392, 523, 659, 784]);
    const aside = second
      ? [
          'El Rebote denies a shortage of masks.',
          'The entire peloton has requested a nap.',
          'The coach would like an extra 90 minutes.',
          'The ice has filed a complaint.',
          'The commissioner disputes your arithmetic.',
        ][level]
      : bonus
        ? 'One hungover tourist earned as much as five asylum referrals.'
        : 'The commissioner has requested a word on the court.';
    show(
      partName() + ' · Wave ' + (level + 1) + ' clear · ' + correct + ' correct',
      'Shift report',
      tally() +
        '<p>' +
        aside +
        '</p><p><small>' +
        [
          'A referral gives someone a chance to explain. It doesn’t grant asylum.',
          'Someone may fear going home without knowing the word “asylum.”',
          'People can have several reasons for moving. One answer rarely tells the whole story.',
          'Someone might need time, privacy or an interpreter to explain.',
          'A country, an accent or a face can’t tell you who needs protection.',
        ][level] +
        '</small></p>' +
        statusLine(),
      'Meet the coach',
      meet,
    );
    notice();
  }

  // Each coach plays a different pattern from the same perspective.
  function meet() {
    mode = 'boss';
    clean();
    paused = true;
    ret = delivered = 0;
    duelTotal = 5 + level + (second ? 3 : 0);
    goal = second ? Math.ceil(duelTotal * 0.72) : 3 + Math.floor(level * 0.67);
    base = score;
    duelMiss = runMiss;
    let b = bosses[level];
    hint(guide());
    show(
      partName() + ' · Duel ' + (level + 1) + ' / ' + b[1],
      b[0],
      '<div style="position:relative;height:121px"><canvas id="portrait" style="image-rendering:pixelated;width:120px;height:120px;left:calc(50% - 60px)"></canvas></div><p style="text-align:center">' +
        b[8] +
        '</p><p><b>Return ' +
        goal +
        ' of ' +
        duelTotal +
        ' balls.</b> Tap each incoming ball’s lane before it reaches the wall.</p><p><small>' +
        b[9] +
        ' Return early for 75 or wait for the green zone for 150. Win to recover a heart.</small></p>',
      'Start duel',
      () => {
        paused = false;
        next = 0.77;
        notes([523, 392, 523]);
      },
    );
    const portrait = $('portrait');
    portrait.width = 120;
    portrait.height = 120;
    const rect = c.getImageData(0, 0, 120, 120);
    c.save();
    c.setTransform(1, 0, 0, 1, 0, 0);
    r(0, 0, 120, 120, '#272345');
    pro(60, 114, 2.45, b, 0, 'win');
    portrait.getContext('2d').drawImage(cv, 0, 0, 120, 120, 0, 0, 120, 120);
    c.restore();
    c.putImageData(rect, 0, 0);
  }
  function lob() {
    let free = [0, 1, 2].filter((i) => !units[i]);
    if (!free.length) return;
    const i = pick(free);
    delivered++;
    let duration = (second ? [1.24, 1.16, 1.1, 1.04, 0.97] : [1.71, 1.44, 1.28, 1.18, 1.11])[level];
    if (level === 4) duration *= pick([0.8, 1, 1.15]);
    units[i] = { p: 0, duration, shot: 0 };
    until = elapsed + 0.5;
    next =
      elapsed +
      (second
        ? [0.97, delivered % 2 ? 0.52 : 1.14, 0.81, 0.74, 0.68]
        : [1.45, delivered % 2 ? 0.57 : 1.62, 1.24, 0.92, 0.78])[level];
    if (level === 0) {
      tone(1050, 0.6, 1020, 'sine', 0.2);
      tone(1560, 0.51, 1560, 'sine', 0.04);
    } else tone(235, 0.12, 580, 'triangle', 0.22);
  }
  function resolveBoss(i, hit) {
    const u = units[i];
    units[i] = null;
    turn++;
    if (hit) {
      const perfect = u.p >= 0.7;
      score += perfect ? 150 : 75;
      ret++;
      fx.push({ ...u, i, time: 0, dur: 0.39, type: 'back' });
      flash(i, perfect ? 'ACE +150' : '+75', mint, 0.55);
      tone(760, 0.18, 1174);
      sparks(pos(i, u.p), feet(u.p) - 20, mint);
    } else {
      flash(i, 'SLIPPED', '#ff7371', 0.74);
      tone(158, 0.23, 60);
      sparks(pos(i, 1), field.line, '#ff5544');
    }
    hint(guide());
    if (turn === duelTotal) {
      roundOver = true;
      next = elapsed + 0.95;
    }
  }
  function endBoss() {
    paused = true;
    let b = bosses[level],
      win = ret >= goal;
    if (!win) {
      notes([392, 277, 220]);
      show(
        'Coach duel / ' + ret + ' returned',
        'Rematch?',
        '<p>' +
          b[0] +
          ' takes this round. You need ' +
          goal +
          ' returns to win.</p><p><small>Retry just this duel. Your wave score is safe.</small></p>',
        'Try again',
        () => {
          score = base;
          runMiss = duelMiss;
          meet();
        },
        'End & see scores',
        retire,
      );
      return;
    }
    lives = Math.min(3, lives + 1);
    save();
    logScore(second && level === 4);
    notes([523, 659, 784, 1046, 784, 1046], 0.13);
    if (level === 4 && !second) {
      show(
        'Part I clear · ' + score + ' points',
        'Part II unlocked',
        '<p>The commissioner has found a loophole. He can send the coaches’ teams across the court.</p><div class="rule"><b>Five more waves</b>Masked wrestlers, cyclists, strikers, hockey players and officials will sprint through regular traffic.</div><p>Hit a purple runner for <b>300 points</b>. Your score and hearts carry over.</p>' +
          statusLine(),
        'Play Part II',
        () => {
          second = true;
          level = 0;
          intro();
        },
        'End & see scores',
        retire,
      );
    } else if (level === 4) {
      show(
        'Part II clear · Ten coaches beaten',
        'Shift complete',
        '<p><b>' +
          list[player][0] +
          '</b> has defeated the commissioner. The trophy is a laminated form requesting a trophy.</p><div class="strip"><span>Asylum referrals</span><b>' +
          referrals +
          '</b></div><div class="strip"><span>Missed throws</span><b>' +
          runMiss +
          '</b></div><div class="strip"><span>Final score</span><b>' +
          score +
          '</b></div>' +
          statusLine(),
        'High scores',
        () => {
          mode = 'title';
          lanes.hidden = footer.hidden = pause.hidden = true;
          highScores();
        },
        'Play again',
        select,
      );
    } else {
      show(
        b[1] + ' / ' + ret + ' of ' + duelTotal + ' returned',
        'Duel won',
        '<p>' +
          b[0] +
          ' ' +
          [
            'is appealing to his own bell.',
            'has switched to decaf.',
            'is still celebrating.',
            'apologizes for losing.',
          ][level] +
          '</p><p><b>Next up · ' +
          (second ? special : rules)[level + 1][0] +
          '</b><br>' +
          (second ? special[level + 1][2] : rules[level + 1][1]) +
          '</p><p><small>Score ' +
          score +
          ' · Missed throws this duel ' +
          (runMiss - duelMiss) +
          '</small></p>' +
          statusLine(),
        'Next wave',
        () => {
          level++;
          intro();
        },
        'End & see scores',
        retire,
      );
    }
    notice();
  }
  function breakTime() {
    if (paused || roundOver || !['play', 'boss'].includes(mode)) return;
    paused = true;
    show(
      partName() + ' / Wave ' + (level + 1),
      'Time out',
      mode === 'boss'
        ? '<p>Tap the lane with an incoming ball. Return ' +
            goal +
            ' to beat ' +
            bosses[level][0] +
            '.</p>'
        : '<p><b>Throw</b> for silence or a routine remark. <b>Wait</b> for a request for protection or a VIP. Tap a gold bubble to ask more.</p><p><small>Keyboard: 1, 2, 3 to throw. Q, W, E to ask.</small></p>',
      'Resume',
      () => (paused = false),
      'End & see scores',
      retire,
    );
  }
  pause.onclick = breakTime;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) breakTime();
  });
  document.addEventListener('keydown', (e) => {
    if (e.repeat || e.metaKey || e.altKey || e.ctrlKey) return;
    let k = e.key.toLowerCase();
    if (!veil.hidden) {
      if (boardView && k === 'escape') {
        $('ok').click();
        return;
      }
      if ((k === 'p' || k === 'escape') && $('heading').textContent === 'Time out') $('ok').click();
      return;
    }
    if (e.target?.tagName === 'INPUT') return;
    if (mode === 'roster') {
      if (k === 'arrowright' || k === 'arrowleft') {
        e.preventDefault();
        rotate(player + (k === 'arrowright' ? 1 : -1));
      }
      if (k === 'enter') {
        e.preventDefault();
        $('ready').click();
      }
      if (k === 'escape') $('home').click();
    } else if (mode === 'title' && k === 'enter' && document.activeElement?.tagName !== 'BUTTON')
      select();
    else if (mode === 'play' || mode === 'boss') {
      if (k === 'escape' || k === 'p') breakTime();
      if (['1', '2', '3'].includes(k)) fire(+k - 1);
      if (['q', 'w', 'e'].includes(k)) question('qwe'.indexOf(k));
    }
  });

  // All movement and cooldowns use elapsed seconds, independent of display refresh rate.
  run = (dt) => {
    if (paused || mode === 'roster') return;
    elapsed += dt;
    fieldTime += dt;
    heroX += (heroGoal - heroX) * Math.min(1, dt * 19);
    backswing -= dt;
    for (let e of fx) e.time += dt;
    fx = fx.filter((e) => e.time < e.dur);
    for (let e of effects) {
      e.x += (e.vx * dt) / W;
      e.y += (e.vy * dt) / H;
      e.vy += 280 * dt;
      e.life -= dt;
    }
    effects = effects.filter((e) => e.life > 0);
    for (let e of messages) e.life -= dt;
    messages = messages.filter((e) => e.life > 0);
    if (roundOver) {
      if (elapsed >= next) (mode === 'boss' ? endBoss : endWave)();
      return;
    }
    if (mode === 'play' && elapsed >= until) hint(guide());
    if (elapsed >= next) {
      if (mode === 'play' && queue.length) spawn();
      if (mode === 'boss' && delivered < duelTotal) lob();
    }
    for (let i = 0; i < 3; i++) {
      let u = units[i];
      if (!u) continue;
      if (u.shot) {
        u.shot += dt;
        if (u.shot > 0.29) resolve(i, true);
      } else if (u.hold > 0) u.hold -= dt;
      else {
        u.p += dt / u.duration;
        if (u.p >= 1) {
          u.p = 1;
          if (mode === 'boss') resolveBoss(i, false);
          else resolve(i, false);
        }
      }
      if (roundOver) break;
    }
  };
  title();
})();
