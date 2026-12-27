/* GeisterHAUS - gemein.js: pictures used everywhere (one shared sheet): particles, lantern, moonbeam, ways out, pointing hand, buttons.
   GH.gemein.b[id] = sprite, GH.gemein.teil(kind, nr) = particle sprite. Other files add drawings with GH.gemeinDazu([...]) before the start. */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, liste = [];
    GH.gemeinDazu = l => { liste.push(...l); };
    const G = { b: {}, teile: {}, leuchtet: { stern: 1, funke: 1, blase: 1, flocke: 1, staub: 1, dampf: 1, wolke: 0, motte: 0 }, deckt: { staub: .25, dampf: .22, wolke: .75, pups: .6, blase: .8 } };
    G.teil = (art, nr) => { const l = G.teile[art]; return l[nr % l.length]; };

    const t = (art, nr, w, h, male) => liste.push({ id: 't:' + art + ':' + nr, w, h, ax: w / 2, ay: h / 2, mitte: true, male });
    const glut = (s, r, f) => { const c = s.c, g = c.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, F.a(f, 1)); g.addColorStop(.25, F.a(f, .55)); g.addColorStop(1, F.a(f, 0)); c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); };
    t('stern', 0, 60, 60, s => { glut(s, 28, '#ffe9a0'); s.form(O.stern(0, 1, 20, 5, 9), { f: '#fff6cf', l: 0, s: 0 }); });
    t('stern', 1, 60, 60, s => { glut(s, 28, '#a8f0ff'); s.form(O.stern(0, 0, 24, 4, 5), { f: '#ffffff', l: 0, s: 0 }); });
    t('stern', 2, 60, 60, s => { glut(s, 28, '#ffc2ea'); s.form(O.stern(0, 1, 18, 5, 8), { f: '#fff0fa', l: 0, s: 0 }); });
    t('funke', 0, 40, 40, s => { glut(s, 19, '#ffd27a'); glut(s, 8, '#ffffff'); });
    t('staub', 0, 64, 64, s => glut(s, 31, '#cfc6ff')); t('dampf', 0, 96, 96, s => { glut(s, 44, '#dfe6ff'); });
    t('herz', 0, 52, 52, s => s.form(O.herz(0, 0, 19), { f: ['#ff8fb4', '#e8407c'], h: .5, l: 3 }));
    for (const [i, f] of ['#ffd76a', '#8ff0dc', '#ffa3cf'].entries()) { t('note', i, 56, 64, s => { if (i === 1) { s.strich('M-10 18L-6 -20L18 -14L15 22', { f: '#2a1a4a', l: 9 }); s.strich('M-10 18L-6 -20L18 -14L15 22', { f, l: 5 }); s.tupf(-15, 19, 8, f, { ry: 6, l: 2.5 }); s.tupf(10, 23, 8, f, { ry: 6, l: 2.5 }); } else { s.strich('M4 16L8 -22C20 -18 20 -6 14 2', { f: '#2a1a4a', l: 9 }); s.strich('M4 16L8 -22C20 -18 20 -6 14 2', { f, l: 5 }); s.tupf(-3, 18, 10, f, { ry: 8, l: 2.5 }); } }); }
    t('blase', 0, 60, 60, s => { const c = s.c, g = c.createRadialGradient(0, 0, 14, 0, 0, 27); g.addColorStop(0, 'rgba(160,220,255,0)'); g.addColorStop(.75, 'rgba(150,200,255,.25)'); g.addColorStop(.92, 'rgba(225,190,255,.8)'); g.addColorStop(1, 'rgba(160,255,240,0)'); c.fillStyle = g; c.fillRect(-30, -30, 60, 60); s.fleck(-10, -11, 8, 6, '#ffffff', 1); s.fleck(11, 12, 5, 4, '#ffffff', .6); });
    for (let i = 0; i < 2; i++) { t('wolke', i, 110, 84, s => { for (const [x, y, r] of i ? [[-22, 6, 24], [4, -8, 28], [26, 8, 20]] : [[-24, 4, 20], [-2, -6, 26], [22, 2, 23], [0, 12, 22]]) { s.fleck(x, y, r * 1.35, r * 1.2, '#efeaff', .95); } }); t('pups', i, 120, 96, s => { for (const [x, y, r] of [[-26, 6, 24], [0, -8, 30], [26, 6, 24], [2, 14, 24]]) { s.fleck(x, y, r * 1.3, r * 1.15, i ? '#d6f28a' : '#bfe87a', .95); } }); }
    t('tropfen', 0, 34, 44, s => s.form(O.tropfen(0, 4, 11), { f: ['#d9f6ff', '#58b6e8'], g: .9, l: 2, w: 'kugel' }));
    for (const [i, f] of ['#8ec45a', '#e8a03c', '#d8603c'].entries()) { t('blatt', i, 56, 40, s => s.form('M-24 2C-12 -18 14 -16 24 0C12 14 -10 16 -24 2Z', { f, m: 'blatt', l: 2.5 })); }
    t('flocke', 0, 44, 44, s => { glut(s, 20, '#dfe9ff'); for (let i = 0; i < 3; i++) { s.bei(0, 0, i * 1.047, 1, () => s.strich('M0 -15L0 15M-5 -11L0 -6L5 -11M-5 11L0 6L5 11', { f: '#ffffff', l: 2.4 })); } });
    t('zett', 0, 50, 50, s => { s.strich('M-13 -14L13 -15L-13 14L14 13', { f: '#33246a', l: 12 }); s.strich('M-13 -14L13 -15L-13 14L14 13', { f: '#cfe4ff', l: 7 }); });
    for (const [i, f] of ['#ff6f91', '#ffd166', '#5ce0c6', '#8aa4ff', '#c48bff', '#ff9f5a'].entries()) { t('konfetti', i, 30, 22, s => s.form(i % 2 ? O.kasten(-11, -7, 22, 14, 3) : O.oval(0, 0, 10, 8), { f, l: 0, s: .6 })); }
    for (const [i, f] of ['#fff4e2', '#d9ccff'].entries()) { t('feder', i, 66, 30, s => { s.form('M-30 2C-14 -14 18 -13 28 0C14 10 -10 12 -30 2Z', { f, l: 2, s: .7 }); s.strich('M-32 3C-10 -1 10 -2 26 0', { f: '#8a7ab8', l: 2 }); }); }
    t('seite', 0, 50, 60, s => { s.form('M-18 -24L18 -22L16 24L-20 22Z', { f: '#f7ecd0', m: 'papier', l: 2.5 }); for (let y = -14; y < 18; y += 7) { s.strich(`M-12 ${y}L11 ${y + 1}`, { f: 'rgba(80,60,110,.55)', l: 2 }); } });
    for (const [i, f] of ['#d9a25c', '#f0cf8a'].entries()) { t('kruemel', i, 26, 22, s => s.form('M-8 -5L4 -8L10 0L3 7L-7 6Z', { f, l: 2 })); }
    for (const [i, f] of ['#ff7f6a', '#5cc8d8', '#ffcf5a', '#9a7be8'].entries()) { t('socke', i, 70, 84, s => { s.form('M-16 -36L10 -37L11 2C26 8 30 14 27 24C20 32 -4 30 -14 24C-20 16 -16 -4 -16 -36Z', { f, m: 'stoff', l: 3.5 }); for (const y of [-22, -8, 6]) { s.strich(`M-14 ${y}L9 ${y}`, { f: '#fff4e0', l: 6 }); } s.form('M-18 -39L12 -40L12 -29L-18 -28Z', { f: F.dunkel(f, .25), l: 3 }); }); }
    t('motte', 0, 60, 46, s => { for (const q of [-1, 1]) { s.bei(0, 0, 0, [q, 1], () => { s.form('M1 0C8 -22 28 -20 27 -6C26 4 12 6 1 2Z', { f: ['#e8d8b8', '#b89a86'], l: 2.5 }); s.form('M1 2C10 4 20 10 15 17C8 20 2 10 1 2Z', { f: '#cdb29a', l: 2.5 }); s.tupf(17, -8, 4, '#7a5c78'); }); } s.form(O.oval(0, 1, 4, 13), { f: '#6b4f6a', l: 2 }); });
    for (const [i, f] of ['#ff9fd0', '#7fe0ff', '#ffd35c'].entries()) { t('falter', i, 72, 60, s => { for (const q of [-1, 1]) { s.bei(0, 0, 0, [q, 1], () => { s.form('M1 -2C6 -30 34 -30 33 -9C32 4 14 6 1 2Z', { f: [F.hell(f, .4), f], l: 3 }); s.form('M1 2C12 4 24 12 18 22C10 28 2 14 1 2Z', { f: F.dunkel(f, .12), l: 3 }); s.tupf(20, -12, 6, '#fff7dd'); }); } s.form(O.oval(0, 1, 4, 15), { f: '#3a2458', l: 0 }); }); }
    t('muenze', 0, 34, 34, s => { s.form(O.oval(0, 0, 14), { f: ['#ffe48a', '#d99a2b'], m: 'metall', l: 2.5 }); s.form(O.stern(0, 0, 7), { f: '#fff3b8', l: 0, s: 0 }); });

    // ---------- light things ----------
    liste.push({ id: 'halo', w: 256, h: 256, ax: 128, ay: 128, mitte: true, male: s => { const c = s.c, g = c.createRadialGradient(0, 0, 0, 0, 0, 127); for (const [k, a] of [[0, 1], [.12, .62], [.3, .27], [.55, .09], [.8, .02], [1, 0]]) { g.addColorStop(k, `rgba(255,255,255,${a})`); } c.fillStyle = g; c.fillRect(-128, -128, 256, 256); } });
    liste.push({ id: 'strahl', w: 120, h: 300, ax: 60, ay: 0, male: s => { const c = s.c; const g = c.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.65, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 120, 300); c.globalCompositeOperation = 'destination-in'; const q = c.createLinearGradient(0, 0, 120, 0); for (const [k, a] of [[0, 0], [.14, .75], [.34, 1], [.44, .5], [.52, .42], [.62, .95], [.86, .7], [1, 0]]) { q.addColorStop(k, `rgba(255,255,255,${a})`); } c.fillStyle = q; c.fillRect(0, 0, 120, 300); c.globalCompositeOperation = 'source-over'; } });
    liste.push({ id: 'ring', w: 200, h: 200, ax: 100, ay: 100, mitte: true, male: s => { const c = s.c, g = c.createRadialGradient(0, 0, 60, 0, 0, 99); for (const [k, a] of [[0, 0], [.45, .15], [.7, .9], [.8, .5], [1, 0]]) { g.addColorStop(k, `rgba(255,255,255,${a})`); } c.fillStyle = g; c.fillRect(-100, -100, 200, 200); } });
    liste.push({ id: 'weiss', w: 8, h: 8, male: s => { s.c.fillStyle = '#fff'; s.c.fillRect(0, 0, 8, 8); } });
    liste.push({ id: 'schatten', w: 200, h: 60, ax: 100, ay: 30, mitte: true, male: s => s.fleck(0, 0, 98, 28, '#0c0626', .8) });

    // the lantern: brass, a round belly of glass, little moon-shaped holes. The flame colour is added as light.
    const laterne = (s, glas) => {
        s.strich('M-22 -58C-20 -94 20 -94 22 -58', { f: '#3a2350', l: 11, h: .4 }); s.strich('M-22 -58C-20 -94 20 -94 22 -58', { f: '#d9a24a', l: 6, h: .6, rund: true, g: .8 });
        s.form('M-34 -50C-24 -70 24 -70 34 -50L38 -40H-38Z', { f: ['#f2c768', '#b87a35'], m: 'metall', w: 'walze', h: .8 });
        s.form('M-32 -38C-50 -14 -50 18 -34 40H34C50 18 50 -14 32 -38Z', { f: glas, l: 5, h: .5, w: 'kugel', e: .95, g: .5, a: .94 });
        s.fleck(-17, -10, 12, 26, '#ffffff', .75); s.strich('M0 -38C-7 -10 -7 18 0 40M-30 -14C-26 10 -26 24 -20 40M30 -14C26 10 26 24 20 40', { f: '#a86d30', l: 4, h: .8, a: .85 });
        s.form('M-40 38H40L34 56H-34Z', { f: ['#f2c768', '#a8672e'], m: 'metall', w: 'walze', h: .8 }); s.form(O.oval(0, -66, 8), { f: '#ffe08a', h: .9, g: .8, l: 3 });
    };
    liste.push({ id: 'laterne', w: 130, h: 180, ax: 65, ay: 14, male: s => s.bei(65, 104, 0, 1, () => laterne(s, { k: ['#ffffff', '#fff0c4', '#ffc65a'] })) });

    // ways out: an arch with a glowing staircase (up / down) or passage. Drawn for the right side, mirrored for the left
    const bogen = (s, art) => {
        const h = 348; s.form('M2 350V108C2 34 46 4 96 4C146 4 190 34 190 108V350Z', { f: ['#8a7aa8', '#5c4a80'], m: 'stein', l: 5, h: .7 });
        for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI, x = 96 + Math.cos(a) * 82, y = 104 + Math.sin(a) * 86; s.bei(x, y, a + Math.PI / 2, 1, () => s.form(O.kasten(-15, -15, 30, 27, 6), { f: F.misch('#a394c0', '#6d5a90', s.r()), m: 'stein', l: 3.5, h: .95, w: 'kissen' })); }
        for (let y = 132; y < 345; y += 44) { for (const x of [4, 160]) { s.form(O.kasten(x, y, 29, 38, 6), { f: F.misch('#a394c0', '#6d5a90', s.r()), m: 'stein', l: 3.5, h: .95, w: 'kissen' }); } }
        const loch = 'M33 350V112C33 62 62 36 96 36C130 36 159 62 159 112V350Z';
        s.form(loch, { f: art === 'runter' ? ['#3d2a68', '#7a4a78', '#e88f4a'] : ['#f0a552', '#8a4f78', '#3a2860'], l: 5, s: 0, h: .02, e: .2 });
        s.in(loch, () => {
            if (art === 'eben') {
                // a cosy corridor: runner on the floor, a small round-headed door at the end, a hanging lamp
                s.form('M33 350V60H159V350Z', { f: ['#6a3f6a', '#a8604e', '#d8925a'], l: 0, s: 0, h: .02, e: .22 }); for (const x of [46, 60, 132, 146]) { s.strich(`M${x} 70L${GH.misch(x, 96, .42)} 296`, { f: '#c88a5a', l: 3, h: .02, e: .2 }); }
                s.form('M33 350L66 286H126L159 350Z', { f: ['#c8784a', '#ffcf84'], l: 3.5, h: .06, e: .32 }); s.form('M64 350L82 286H110L128 350Z', { f: ['#c8405e', '#ff8f9f'], l: 3, h: .07, e: .36 });
                s.form('M66 288V206C66 176 126 176 126 206V288Z', { f: ['#8a4a3a', '#6a3040'], m: 'holz', dir: 'y', n: 3, l: 4, h: .10, e: .22 }); s.form(O.oval(96, 214, 15, 15), { f: ['#fff6c8', '#ffc860'], l: 3.5, h: .12, e: .95 }); s.strich('M96 199V229M81 214H111', { f: '#8a4a3a', l: 3 }); s.tupf(116, 250, 4.5, '#ffe08a', { l: 2, h: .14, e: .6 });
                s.strich('M96 40V104', { f: '#3a2350', l: 4 }); s.schein(96, 128, 62, '#ffd98a'); s.form('M78 118C80 98 112 98 114 118L118 134H74Z', { f: ['#ffb04a', '#e8783a'], l: 3.5, h: .1, e: .6 }); s.form(O.oval(96, 137, 12, 9), { f: '#fffbe0', l: 0, h: .1, e: 1 });
            }
            else {
                const n = 6; for (let i = 0; i < n; i++) { const k = art === 'hoch' ? n - 1 - i : i, y = art === 'hoch' ? 128 + (n - 1 - i) * 0 + (i === 0 ? 0 : 0) : 0; const q = art === 'hoch' ? i : n - 1 - i, yy = 346 - q * 40, x0 = 33 + q * 13, x1 = 159 - (5 - q) * 0; void k; void y; if (art === 'hoch') { s.form(O.kasten(x0, yy - 38, 140, 60, 4), { f: [F.misch('#ffe9a8', '#ff9f4a', q / 7), '#8a4668'], m: 'holz', l: 4, h: .05 + (5 - q) * .02, e: .42 }); s.form(O.kasten(x0 - 3, yy - 42, 146, 11, 4), { f: '#fff3c4', l: 2.5, h: .2, e: .85 }); } else { s.form(O.kasten(x0 - 2, 200 + (n - 1 - q) * 30, x1 - x0 + 20, 60, 4), { f: [F.misch('#ffd27a', '#ffefb8', q / 7), '#a35460'], m: 'holz', l: 4, h: .05 + (n - q) * .015, e: .42 }); s.form(O.kasten(x0 - 4, 196 + (n - 1 - q) * 30, x1 - x0 + 24, 9, 4), { f: '#fff3c4', l: 2.5, h: .2, e: .85 }); } }
            }
        }); void h;
    };
    for (const a of ['hoch', 'runter', 'eben']) { liste.push({ id: 'weg-' + a, w: 194, h: 354, ax: 97, ay: 350, male: s => bogen(s, a) }); }
    liste.push({ id: 'mauer', w: 150, h: 1000, ax: 75, ay: 0, male: s => { s.form(O.kasten(-10, -10, 170, 1020), { f: '#2c1e50', l: 0, h: .8 }); let y = -10, r = 0; while (y < 1000) { for (let x = r % 2 ? -50 : 0; x < 150; x += 78) { s.form(O.kasten(x + 3, y + 3, 72, 40, 8), { f: F.misch('#6b4a78', '#4a3468', s.r()), m: 'stein', l: 3, h: .95, w: 'kissen' }); } y += 45; r++; } } });

    liste.push({ id: 'lampion', w: 100, h: 124, ax: 50, ay: 6, male: s => { s.strich('M50 2V20', { f: '#ffffff', l: 5 }); s.form('M28 18H72V30H28Z', { f: ['#ffffff', '#c8c0e0'], l: 4, h: .9 }); s.form('M30 30C-4 44 -4 88 30 102H70C104 88 104 44 70 30Z', { f: { k: ['#ffffff', '#f4eeff', '#c4b8e4'] }, l: 5, h: .8, w: 'kugel' }); s.strich('M36 32C16 54 16 80 36 100M64 32C84 54 84 80 64 100M50 31V101', { f: 'rgba(90,70,140,.4)', l: 3 }); s.form('M30 101H70V111H30Z', { f: ['#ffffff', '#c8c0e0'], l: 4, h: .9 }); s.strich('M42 112V121M50 112V123M58 112V121', { f: '#ffffff', l: 4 }); } });
    liste.push({ id: 'stern-form', w: 120, h: 120, ax: 60, ay: 62, male: s => { s.form(O.stern(60, 64, 54, 5, 27), { f: ['#fff8d0', '#ffcf4a'], l: 6, h: .9, w: 'kissen' }); } });

    // pointing hand (white glove of a friendly ghost)
    liste.push({ id: 'hand', w: 150, h: 180, ax: 52, ay: 12, male: s => { s.form('M40 20C40 4 64 4 64 20L66 78C70 70 86 70 88 80C96 74 108 78 108 90C118 86 128 94 127 106C126 140 118 164 84 168C54 170 40 154 26 128C16 112 12 100 20 94C28 88 38 98 42 106Z', { f: ['#ffffff', '#dcd4ff'], l: 6, h: .6, w: 'kissen' }); s.strich('M66 78L67 100M88 82L88 102M108 92L107 108', { f: '#8a7ac0', l: 4 }); } });

    // ---------- buttons ----------
    const knopf = (id, f, male) => liste.push({ id, w: 132, h: 132, ax: 66, ay: 66, mitte: true, male: s => { s.fleck(3, 8, 64, 60, '#0c0626', .6); s.form(O.oval(0, 0, 56), { f: ['#f0c878', '#9c6238'], m: 'holz', l: 5 }); s.form(O.oval(0, 0, 45), { f: { k: [F.hell(f, .35), f, F.dunkel(f, .3)] }, l: 4.5 }); male(s); s.fleck(-14, -26, 26, 12, '#ffffff', .4); } });
    knopf('k-haus', '#4a5cc0', s => { s.form('M-26 2L-26 26H26V2L30 4L0 -28L-30 4Z', { f: ['#fff0cf', '#e8c48e'], l: 4 }); s.form('M-34 3L0 -31L34 3L27 8L0 -18L-27 8Z', { f: '#c2558a', l: 4 }); s.form(O.bogenfenster(-8, 6, 17, 20), { f: '#ffd76a', l: 3 }); s.form(O.kasten(12, -30, 9, 15, 2), { f: '#8a5a9a', l: 3 }); });
    knopf('k-album', '#3f9a94', s => { s.form('M-30 -20C-16 -27 -6 -24 0 -17C6 -24 16 -27 30 -20V20C16 14 6 16 0 24C-6 16 -16 14 -30 20Z', { f: '#fff3d6', m: 'papier', l: 4 }); s.strich('M0 -16V22', { f: '#8a6a9a', l: 3.5 }); s.form('M-22 8C-24 -14 -8 -14 -8 0V9L-12 5L-15 9L-19 5Z', { f: '#a8d8ff', l: 2.6 }); s.tupf(-17, -3, 2, '#2a1a4a'); s.tupf(-12, -3, 2, '#2a1a4a'); s.form('M8 8C6 -12 22 -13 22 1V9L18 5L15 9L11 5Z', { f: '#ffc0dc', l: 2.6 }); s.tupf(13, -2, 2, '#2a1a4a'); s.tupf(18, -2, 2, '#2a1a4a'); });
    knopf('k-zurueck', '#7a5ac8', s => { s.strich('M12 -24L-14 0L12 24', { f: '#2a1a4a', l: 21 }); s.strich('M12 -24L-14 0L12 24', { f: '#fff3d0', l: 13 }); });
    knopf('k-rad', '#5a5680', s => { let d = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? 20 : 29; d += (i ? 'L' : 'M') + Math.cos(a - .12) * r + ' ' + Math.sin(a - .12) * r + 'L' + Math.cos(a + .2) * r + ' ' + Math.sin(a + .2) * r; } s.form(d + 'Z', { f: ['#e8ecff', '#9aa0c8'], l: 4, m: 'metall' }); s.form(O.oval(0, 0, 9), { f: '#3c3860', l: 3.5 }); });
    // how tricky: a ghost thinking hard; its one to three stars are drawn by ui.js
    knopf('k-knobel', '#5a3fb0', s => { s.form('M-24 24C-30 -8 -24 -34 0 -34C24 -34 30 -8 24 24L13 15L2 25L-10 15Z', { f: ['#ffffff', '#bfe4ff'], l: 4 }); s.tupf(-9, -10, 5, '#2a1450'); s.tupf(9, -10, 5, '#2a1450'); s.strich('M-5 4C-2 8 3 8 6 4', { f: '#2a1450', l: 3 }); s.strich('M22 -34C22 -46 38 -46 37 -34C36 -27 29 -27 29 -19', { f: '#ffd35c', l: 6 }); s.tupf(29, -10, 4, '#ffd35c'); });
    knopf('k-los', '#d8743c', s => { s.form('M-14 -26L27 0L-14 26Z', { f: ['#fff8dc', '#ffd98a'], l: 5 }); });

    // light of a lantern in a child's hand: a wide warm pool with shadows and a bright heart
    GH.laterneLicht = (b, x, y, f, k) => { k *= 1 / (1 + Math.max(0, GH.finger.size - 2) * .13); b.licht(x, y, .66, 660, f, 2.15 * k, true); b.licht(x, y, .85, 300, [f[0] * .75 + .25, f[1] * .75 + .22, f[2] * .75 + .14], .42 * k, false); const h = GH.gemein.halo; b.bild('glanz', h, x, y, { sx: 2.1, sy: 2.1, a: .10 * k, ton: f }); b.bild('glanz', h, x, y, { sx: .7, sy: .7, a: .16 * k, ton: f }); };

    // ---------- loading ----------
    G.start = () => {
        GH.masstab(); const bl = new GH.Blatt(liste); G.blatt = bl;
        const fertig = () => { G.b = bl.bilder; for (const id in G.b) { const m = /^t:(\w+):(\d+)$/.exec(id); if (m) { (G.teile[m[1]] = G.teile[m[1]] || [])[+m[2]] = G.b[id]; } } G.strahl = G.b.strahl; G.halo = G.b.halo; GH.gemein = G; };
        return new Promise(ok => { const w = () => { if (bl.arbeite(GH.frage.has('bilder') ? 5000 : 14)) { fertig(); ok(); } else { setTimeout(w, 0); } }; w(); });
    };
    GH.gemeinStart = G.start;
})();
