/* GeisterHAUS - the five ghosts of the attic (see js/geist.js). */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, L = GH.leib, D = '#2a1450';
    GH.geist('spinnweb', { name: 'Spinnwebgeist', raum: 'dachboden', ort: ['kaefig', 'puppe'], farbe: '#7f8cff', w: 250, h: 252,
        male(s, w, h) {
            // body = a spider's web: eight tips with arcs hanging between them
            const cx = 125, cy = 116, n = 9, R = i => i === 4 || i === 5 ? 122 : 108, w0 = i => -Math.PI / 2 + i * 6.283 / n; let d = '';
            for (let i = 0; i <= n; i++) { const a = w0(i % n), r = R(i % n), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, m = a - 3.1416 / n; d += i ? `Q${cx + Math.cos(m) * 74} ${cy + Math.sin(m) * 74} ${x} ${y}` : `M${x} ${y}`; }
            const k = s.leib(d + 'Z', ['#dfe4ff', '#8f9cff', '#5a5cd8'], { saum: false });
            s.in(k, () => { for (let i = 0; i < n; i++) { const a = w0(i); s.strich(`M${cx} ${cy}L${cx + Math.cos(a) * 124} ${cy + Math.sin(a) * 124}`, { f: '#ffffff', l: 3, a: .75, h: .85 }); } for (const r of [84, 64]) { let q = ''; for (let i = 0; i <= n; i++) { const a = w0(i % n), m = a - 3.1416 / n; q += i ? `Q${cx + Math.cos(m) * r * .8} ${cy + Math.sin(m) * r * .8} ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}` : `M${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`; } s.strich(q, { f: '#ffffff', l: 3, a: .8, h: .85 }); } });
            s.fleck(cx, cy - 4, 62, 52, '#aab4ff', .95);
            s.strich('M176 196V216', { f: '#ffffff', l: 2.6 }); for (const q of [-1, 1]) { for (const y of [222, 230, 238]) { s.strich(`M176 230C${176 + q * 12} ${y - 9} ${176 + q * 18} ${y - 6} ${176 + q * 20} ${y + 3}`, { f: D, l: 3.4 }); } } s.form(O.oval(176, 230, 13, 12), { f: ['#ff9fb8', '#d8507e'], w: 'kugel', l: 3, h: 1 }); for (const x of [171, 181]) { s.tupf(x, 228, 4, '#fff'); s.tupf(x, 229, 2, D); }
        },
        gesicht: { y: .43, ab: 52, gr: .92, augen: 'gross', mund: 'laecheln' }, lachen: { art: 'keck', h: 1.3 }, quatsch: ['dehnen', 'bibbern', 'jonglieren'], teilchen: 'motte', satz: 'Der Spinnwebgeist!' });
    GH.geist('flicken', { name: 'Flickengeist', raum: 'dachboden', ort: ['naehmaschine', 'teppich'], farbe: '#ff8a4c', w: 226, h: 256,
        male(s, w, h) {
            s.strich('M176 60C206 44 214 24 200 10', { f: '#ff5f7a', l: 4, h: .8 });
            s.leib(L.zipfel(200, 250), ['#ffd0a0', '#ff8a4c', '#d85a4a']);
            // patches in every colour, sewn on with big stitches; two stick out over the edge
            const l = [[30, 150, 54, 50, -.12, '#8fd070'], [92, 168, 50, 46, .1, '#ff7f9a'], [148, 142, 56, 56, .2, '#6fc4e8'], [120, 210, 44, 34, -.1, '#ffe06a'], [176, 60, 40, 42, .3, '#b88cff'], [8, 86, 40, 40, -.25, '#ffe06a'], [54, 206, 40, 30, .12, '#c89aff']];
            for (const [x, y, b, c, r, f] of l) { s.bei(x + b / 2, y + c / 2, r, 1, () => { s.form(O.kasten(-b / 2, -c / 2, b, c, 5), { f: [F.hell(f, .25), f], m: 'stoff', l: 3.6, h: .95 }); for (let i = -b / 2 + 9; i < b / 2; i += 12) { s.strich(`M${i} ${-c / 2 - 5}v10M${i} ${c / 2 - 5}v10`, { f: '#fff8e0', l: 2.8, h: 1 }); } }); }
            for (const [x, y] of [[57, 176], [176, 170]]) { s.form(O.oval(x, y, 11, 11), { f: '#fff4dc', l: 3, h: 1 }); for (const [a, b] of [[-3, -3], [4, -3], [-3, 4], [4, 4]]) { s.tupf(x + a, y + b, 1.8, D); } }
            s.strich('M168 26L214 -2', { f: '#6a5a8a', l: 7, h: .6 }); s.strich('M168 26L212 1', { f: '#eef0ff', l: 4, h: 1, g: 1 });
        },
        gesicht: { x: .47, y: .40, ab: 58, augen: 'rund', mund: 'schief' }, lachen: { art: 'hihi', h: .95 }, quatsch: ['tanzen', 'purzeln', 'niesen'], teilchen: 'konfetti', satz: 'Der Flickengeist!' });
    GH.geist('koffer', { name: 'Koffergeist', raum: 'dachboden', ort: ['koffer', 'grammofon'], farbe: '#e89a3c', w: 250, h: 240,
        male(s, w, h) {
            s.strich('M88 36C88 2 162 2 162 36', { f: '#7a3f3a', l: 20, h: .6 }); s.strich('M88 36C88 4 162 4 162 36', { f: '#ffc07a', l: 11, h: .9, rund: true });
            s.leib('M30 32H220C238 32 244 44 242 60L238 178C240 196 246 208 240 222C224 232 212 214 196 218C184 236 164 234 154 218C140 232 120 236 108 218C94 234 74 232 62 218C48 214 32 232 12 222C6 206 12 194 12 178L8 60C6 44 14 32 30 32Z', ['#ffd890', '#e89a3c', '#a85a3a']);
            for (const x of [44, 188]) { s.form(O.kasten(x, 32, 20, 178, 3), { f: { x: ['#c86a48', '#8a3f44'] }, m: 'leder', l: 3.6, h: .95 }); s.form(O.kasten(x - 5, 152, 30, 24, 5), { f: '#ffe08a', m: 'metall', l: 3.4, h: 1 }); s.tupf(x + 10, 164, 4, D); }
            for (const [x, y] of [[22, 46], [228, 46]]) { s.form(O.oval(x, y, 15, 14), { f: '#ffe08a', m: 'metall', l: 3, h: 1 }); }
            s.bei(94, 190, -.15, 1, () => { s.form(O.oval(0, 0, 20, 17), { f: '#8fe0e8', l: 3, h: .95 }); s.form('M-14 8L-2 -8L6 4L10 -2L16 8Z', { f: '#3f8a8a', l: 2, h: 1 }); }); s.bei(154, 188, .15, 1, () => { s.form(O.kasten(-18, -14, 36, 28, 4), { f: '#ff8fa8', l: 3, h: .95 }); s.form(O.stern(0, 0, 10, 5, 5), { f: '#fff4c0', l: 0, h: 1 }); });
        },
        gesicht: { y: .42, ab: 62, augen: 'rund', gr: 1, mund: 'grins' }, lachen: { art: 'hoho', h: .8 }, quatsch: ['aufblasen', 'platt', 'ruelpsen'], teilchen: 'socke', satz: 'Der Koffergeist!' });
    GH.geist('fledermaus', { name: 'Fledermausgeist', raum: 'dachboden', ort: ['fledermaus', 'eule'], farbe: '#b45cff', w: 270, h: 200,
        male(s, w, h) {
            for (const q of [-1, 1]) { s.bei(135, 0, 0, [q, 1], () => { s.form('M30 74C54 40 92 28 128 22C126 44 134 62 130 86C118 76 108 82 102 104C90 90 78 94 70 120C58 106 44 108 34 126Z', { f: ['#d89cff', '#9a4ae8', '#6a35c0'], l: 4.5, h: .7, w: 'kissen', g: .4 }); s.strich('M34 76C64 60 88 70 102 100M36 80C54 84 64 98 70 116M34 74C70 44 100 32 124 26', { f: '#5a2aa8', l: 4, h: .85 }); s.form('M18 42L36 4L54 54Z', { f: ['#d89cff', '#a855f0'], l: 4.5, h: .7 }); s.form('M28 42L37 18L46 50Z', { f: '#ff9fd0', l: 0, h: .8 }); }); }
            s.bei(67, 28, 0, 1, () => s.leib(L.klassisch(136, 168), ['#ecc8ff', '#b45cff', '#7a3ad8']));
            s.fleck(135, 158, 34, 30, '#f0d4ff', .8); for (const x of [122, 146]) { s.form(`M${x - 6} 141H${x + 6}L${x} 154Z`, { f: '#ffffff', l: 2.6, h: 1 }); }
        },
        gesicht: { y: .46, ab: 52, augen: 'gross', gr: .9, mund: 'laecheln', mundAb: 44 }, lachen: { art: 'quiek', h: 1.4 }, quatsch: ['flitzen', 'verstecken', 'drehen'], teilchen: 'falter', satz: 'Der Fledermausgeist!' });
    GH.geist('staub', { name: 'Staubgeist', raum: 'dachboden', ort: ['laken', 'hutregal', 'pferd'], farbe: '#f0a8b8', w: 230, h: 262,
        male(s, w, h) {
            // a dust bunny: fluffy ball with two long, soft ears
            for (const q of [-1, 1]) { s.bei(115 + q * 34, 100, q * .22, 1, () => { s.form('M-18 0C-34 -50 -26 -90 0 -92C26 -90 32 -50 18 0Z', { f: ['#ffe0dc', '#f0a8b8'], m: 'fell', l: 4.5, h: .7, w: 'rolle' }); s.form('M-8 -8C-14 -44 -12 -74 0 -76C12 -74 14 -44 8 -8Z', { f: '#ff8fa8', l: 0, h: .75 }); }); }
            s.bei(0, 72, 0, 1, () => s.leib(L.wolke(230, 190), ['#fff0ea', '#f0b0bc', '#c87a9a'], { saum: false }));
            for (let i = 0; i < 46; i++) { const a = s.r() * 6.283, r = 62 + s.r() * 30, x = 115 + Math.cos(a) * r, y = 164 + Math.sin(a) * r * .78; s.strich(`M${x} ${y}q${s.zz(-9, 9)} ${s.zz(-11, 2)} ${s.zz(-12, 12)} ${s.zz(-9, 9)}`, { f: s.r() < .5 ? '#fff6f0' : '#c87a94', l: 2.4, a: .7, h: .85 }); }
            s.form(O.kasten(28, 196, 22, 15, 3), { f: '#8fd0a0', l: 2.6, h: 1 }); s.form(O.oval(196, 196, 12, 12), { f: '#ffd35c', l: 3, h: 1 }); s.tupf(192, 193, 2, D); s.tupf(199, 193, 2, D); s.tupf(196, 200, 2, D);
        },
        gesicht: { y: .57, ab: 60, augen: 'rund', mund: 'zahn' }, lachen: { art: 'glucks', h: 1.2 }, quatsch: ['niesen', 'hopsen', 'verdoppeln'], teilchen: 'staub', satz: 'Der Staubgeist!' });
})();
