/* GeisterHAUS - the five ghosts of the entrance hall. Reference: how a ghost is drawn (see js/geist.js). */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, L = GH.leib;
    GH.geist('schluessel', { name: 'Schlüsselgeist', raum: 'halle', ort: ['uhr', 'kommode'], farbe: '#ffd23f', w: 196, h: 250,
        male(s, w, h) { s.leib(L.klassisch(w, h), ['#fff3a8', '#ffc93c', '#e8892e']);
            s.strich('M34 150C60 190 136 190 162 150', { f: '#6a4a2a', l: 7 }); s.form(O.ring(98, 188, 21, 12), { f: ['#ffe9a0', '#c8842e'], m: 'metall', l: 4, h: .9 });
            for (const [x, r, f] of [[70, .5, '#8fd8ff'], [98, 0, '#ffe08a'], [128, -.5, '#ff9fb8']]) { s.bei(x, 200, r, .9, () => { s.form(O.ring(0, 8, 13, 6), { f, l: 3.5, h: 1, g: .8 }); s.form('M-4 20H4V50H16V57H4V62H-4Z', { f, l: 3.5, h: 1, g: .8 }); }); } },
        gesicht: { y: .36, ab: 60, augen: 'rund', mund: 'zahn' }, lachen: { art: 'hihi', h: 1.1 }, quatsch: ['bibbern', 'drehen', 'verstecken'], teilchen: 'stern', satz: 'Der Schlüsselgeist!' });
    GH.geist('hut', { name: 'Hutgeist', raum: 'halle', ort: ['garderobe', 'truhe'], farbe: '#a07cff', w: 220, h: 262,
        male(s, w, h) { s.bei(20, 46, 0, 1, () => s.leib(L.birne(180, 214), ['#e4d4ff', '#a07cff', '#5a3fc0']));
            s.form('M10 86C40 66 180 66 210 86C214 104 170 112 110 112C50 112 6 104 10 86Z', { f: ['#4a3478', '#2a1a50'], m: 'samt', l: 5, h: .8 }); s.form('M56 86C50 40 44 20 62 10C90 2 140 4 160 12C174 24 168 44 164 86C140 98 80 98 56 86Z', { f: ['#6a4fa8', '#33205e'], m: 'samt', w: 'rolle', l: 5, h: 1 }); s.form('M55 66C84 78 136 78 165 66V86C136 98 84 98 55 86Z', { f: '#ff8f5a', l: 4, h: 1 }); s.form(O.stern(148, 78, 16, 5, 8), { f: '#ffe08a', l: 3.5, h: 1 }); },
        gesicht: { y: .54, ab: 54, augen: 'muede', mund: 'schief' }, lachen: { art: 'hoho', h: 1 }, quatsch: ['verbeugen', 'niesen', 'platt'], teilchen: 'konfetti', satz: 'Der Hutgeist!' });
    GH.geist('teppich', { name: 'Teppichgeist', raum: 'halle', ort: ['teppich', 'vorhangl'], farbe: '#ff5f8a', w: 250, h: 200,
        male(s, w, h) { const d = L.fladen(w, h); s.leib(d, ['#ffb0c4', '#ff5f8a', '#b8326a'], { saum: false }); s.in(d, () => { s.strich('M4 60C80 40 170 40 246 60', { f: '#ffd76a', l: 13 }); s.strich('M4 140C80 124 170 124 246 140', { f: '#ffd76a', l: 11 }); for (let x = 24; x < 240; x += 40) { s.form(O.vieleck([x, 40, x + 11, 52, x, 64, x - 11, 52]), { f: '#5a3fa8', l: 2.5 }); } }); for (let x = 22; x < 240; x += 15) { s.strich(`M${x} ${160 + Math.sin(x * .09) * 9}L${x + s.zz(-3, 3)} ${190 + Math.sin(x * .09) * 6}`, { f: '#ffe9b8', l: 6 }); } },
        gesicht: { y: .46, ab: 74, augen: 'rund', mund: 'welle' }, lachen: { art: 'keck', h: 1 }, quatsch: ['platt', 'purzeln', 'tanzen'], teilchen: 'staub', satz: 'Der Teppichgeist!' });
    GH.geist('klingel', { name: 'Klingelgeist', raum: 'halle', ort: ['telefon', 'ritter'], farbe: '#ffab2e', w: 220, h: 232,
        male(s, w, h) { s.leib(L.glocke(w, h), ['#fff0b0', '#ffab2e', '#c8602e']); s.strich('M34 168C80 184 140 184 186 168', { f: '#fff3c0', l: 8, a: .8 }); s.form(O.oval(110, 216, 19, 16), { f: ['#ffe9a0', '#c8742e'], m: 'metall', w: 'kugel', l: 4, h: 1 }); s.form('M92 16C84 -2 136 -2 128 16C122 26 98 26 92 16Z', { f: '#e85a7a', l: 4, h: 1 }); s.form('M94 12L62 -2L66 28ZM126 12L158 -2L154 28Z', { f: ['#ff8fa6', '#d8456a'], l: 4, h: .9 }); },
        gesicht: { y: .46, ab: 52, augen: 'gross', gr: .86, mund: 'o' }, lachen: { art: 'piep', h: 1.2 }, quatsch: ['bibbern', 'singen', 'hopsen'], teilchen: 'note', satz: 'Der Klingelgeist!' });
    GH.geist('schirm', { name: 'Schirmgeist', raum: 'halle', ort: ['stiefel', 'pflanze'], farbe: '#3fd0e8', w: 240, h: 250,
        male(s, w, h) { s.bei(48, 74, 0, 1, () => s.leib(L.lang(150, 172), ['#d0fbff', '#3fd0e8', '#2a7ac0'])); const f = ['#ff6f7a', '#fff3d8', '#ff6f7a', '#fff3d8', '#ff6f7a']; for (let i = 0; i < 5; i++) { const a = 8 + i * 45, b = a + 45, m = (a + b) / 2; s.form(`M120 8C${GH.misch(120, a, .7)} 14 ${a + 4} 46 ${a} 92C${a + 10} 78 ${b - 10} 78 ${b} 92C${b - 4} 46 ${GH.misch(120, b, .7)} 14 120 8Z`, { f: f[i], l: 4, h: .85, m: 'stoff' }); void m; } s.strich('M120 9V-4', { f: '#8a5240', l: 8 }); for (let i = 0; i < 6; i++) { s.tupf(8 + i * 45, 94, 5, '#ffe08a', { l: 2.5 }); } },
        gesicht: { y: .50, ab: 48, augen: 'rund', gr: .9, mund: 'laecheln' }, lachen: { art: 'glucks', h: 1.1 }, quatsch: ['drehen', 'aufblasen', 'flitzen'], teilchen: 'tropfen', satz: 'Der Schirmgeist!' });
})();
