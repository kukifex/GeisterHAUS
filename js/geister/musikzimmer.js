/* GeisterHAUS - the five ghosts of the music room. */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, L = GH.leib, GOLD = ['#ffe89a', '#f0b040', '#b06a2e'];

    // horn: stands on its mouthpiece, the wide bell on top
    GH.geist('troete', { name: 'Trötengeist', raum: 'musikzimmer', ort: ['tuba', 'grammofon'], farbe: '#ff8a2e', w: 256, h: 268,
        male(s) {
            for (const q of [-1, 1]) { s.strich(`M${128 + q * 52} 146C${128 + q * 116} 140 ${128 + q * 112} 214 ${128 + q * 44} 204`, { f: '#7a3a1a', l: 21 }); s.strich(`M${128 + q * 52} 146C${128 + q * 116} 140 ${128 + q * 112} 214 ${128 + q * 44} 204`, { f: '#ffd06a', l: 12, h: .8, rund: true, g: .8 }); }
            s.leib('M10 30C40 58 216 58 246 30C238 74 200 92 190 128C184 164 182 190 192 228C182 244 168 234 158 226C150 252 138 252 128 234C118 252 106 252 98 226C88 234 74 244 64 228C74 190 72 164 66 128C56 92 18 74 10 30Z', ['#ffd890', '#ff8a2e', '#d8482e']);
            s.form(O.oval(128, 32, 118, 25), { f: ['#fff0b0', '#ffb040', '#d8702e'], m: 'metall', l: 5, h: .95 }); s.form(O.oval(128, 34, 94, 16), { f: ['#6a1c3a', '#b8482e'], l: 4, h: .2 });
            s.form('M66 196C100 210 156 210 190 196L192 212C156 226 100 226 64 212Z', { f: GOLD, m: 'metall', l: 4, h: 1 });
        },
        gesicht: { y: .44, ab: 54, augen: 'rund', gr: .95, mund: 'o', mundAb: 48 }, lachen: { art: 'quiek', h: .8 }, quatsch: ['aufblasen', 'ruelpsen', 'dehnen'], teilchen: 'note', satz: 'Der Trötengeist!' });

    // drum: flat barrel with zigzag cords and two sticks stuck in its hair
    GH.geist('trommel', { name: 'Trommelgeist', raum: 'musikzimmer', ort: ['trommel', 'schrank'], farbe: '#ff3f60', w: 250, h: 254,
        male(s) {
            for (const q of [-1, 1]) { s.stab(`M${125 + q * 22} 84L${125 + q * 78} 24`, { f: '#ffd0a0', l: 12 }); s.form(O.oval(125 + q * 84, 20, 18), { f: { k: ['#d0f0ff', '#5aa8ff', '#3a5ad0'] }, l: 4, h: 1, w: 'kugel' }); }
            s.leib('M18 86C60 66 190 66 232 86C240 126 240 170 230 208C226 238 208 236 198 220C188 246 164 246 154 226C146 248 106 248 96 226C86 246 62 246 52 220C42 236 24 238 20 208C10 170 10 126 18 86Z', ['#ffb0b0', '#ff3f60', '#b81e5a']);
            s.form(O.oval(125, 82, 106, 23), { f: ['#fffaf0', '#f0dcd0'], m: 'papier', l: 5, h: .95 }); s.strich('M19 90C60 116 190 116 231 90', { f: '#8a4a1e', l: 17 }); s.strich('M19 90C60 116 190 116 231 90', { f: '#ffd45a', l: 10, h: 1, g: .8 });
            s.strich('M18 116L34 196L52 124M232 116L216 196L198 124', { f: '#ffe9a8', l: 7, h: .9 }); s.strich('M24 200C70 220 180 220 226 200', { f: '#ffd45a', l: 9, h: 1, a: .9 });
        },
        gesicht: { y: .58, ab: 58, augen: 'gross', gr: .82, mund: 'grins' }, lachen: { art: 'hoho', h: .8 }, quatsch: ['hopsen', 'bibbern', 'jonglieren'], teilchen: 'stern', satz: 'Der Trommelgeist!' });

    // grand piano: open lid like a sail, keys as a skirt
    GH.geist('klavier', { name: 'Klaviergeist', raum: 'musikzimmer', ort: ['klavier', 'harfe'], farbe: '#5a78ff', w: 262, h: 262,
        male(s) {
            s.stab('M176 100L196 40', { f: '#ffd45a', l: 8 }); s.form('M18 88C16 60 60 10 104 8C160 6 224 20 252 34C244 44 212 74 190 96Z', { f: ['#8aa0ff', '#3a48c0'], l: 5, h: .7, g: .8 }); s.strich('M34 82C40 62 74 26 108 22C150 20 200 28 228 38', { f: '#ffd45a', l: 5, h: .9 });
            s.leib('M14 92C60 78 200 78 246 92C252 120 250 150 248 176H12C10 150 8 120 14 92Z', ['#d0dcff', '#5a78ff', '#4048d0'], { saum: false });
            s.form('M8 172H252L250 190H10Z', { f: GOLD, m: 'metall', l: 4, h: 1 });
            for (let i = 0; i < 9; i++) { const x = 14 + i * 26, h = [44, 58, 50, 62, 54, 62, 50, 58, 44][i]; s.form(O.kasten(x, 188, 24, h, 7), { f: ['#ffffff', '#e4e0ff'], l: 3.6, h: .9, g: .7 }); } for (const i of [0, 1, 3, 4, 5, 7]) { s.form(O.kasten(31 + i * 26, 188, 16, 30, 4), { f: ['#4a3a9a', '#241a58'], l: 3, h: 1, g: .8 }); }
        },
        gesicht: { y: .46, ab: 66, augen: 'rund', mund: 'laecheln', mundAb: 34 }, lachen: { art: 'glucks', h: .85 }, quatsch: ['tanzen', 'singen', 'platt'], teilchen: 'note', satz: 'Der Klaviergeist!' });

    // flute: thin and long, finger holes down its front
    GH.geist('floete', { name: 'Flötengeist', raum: 'musikzimmer', ort: ['cello', 'saengerin'], farbe: '#3fe8b8', w: 150, h: 276,
        male(s) {
            s.leib('M46 30C50 8 96 0 112 12C122 20 118 34 114 44C124 60 122 90 120 120C118 160 122 200 134 244C122 262 108 250 98 244C90 264 74 264 66 246C54 258 38 262 28 246C38 200 36 160 34 120C32 90 30 58 46 30Z', ['#e0fff0', '#3fe8b8', '#1f98b0']);
            s.form('M44 32C62 40 96 42 116 36L114 50C94 56 60 54 40 46Z', { f: GOLD, m: 'metall', l: 4, h: 1 }); s.form('M64 14C74 8 92 6 102 14L96 24H68Z', { f: ['#1a5a6a', '#2a8a8a'], l: 3.4, h: .3 });
            for (const [x, y] of [[76, 150], [77, 174], [78, 198], [79, 222]]) { s.form(O.oval(x, y, 9.5, 8), { f: ['#0f5a6a', '#1f8a8a'], l: 3.4, h: .2 }); } s.strich('M34 134C60 142 96 142 120 134', { f: '#ffd45a', l: 7, h: 1 });
            for (const [x, y, r] of [[122, 60, .3], [20, 74, -.3]]) { s.bei(x, y, r, .8, () => { s.strich('M7 0L10 -30L24 -23', { f: '#ff6f9a', l: 6, h: 1 }); s.form(O.oval(0, 2, 10, 8), { f: '#ff6f9a', l: 3, h: 1, w: 'kugel' }); }); }
        },
        gesicht: { x: .51, y: .29, ab: 40, augen: 'muede', gr: .74, mund: 'kuss', mundAb: 40 }, lachen: { art: 'piep', h: 1.4 }, quatsch: ['pfeifen', 'verbeugen', 'flitzen'], teilchen: 'blase', satz: 'Der Flötengeist!' });

    // hiccup: a round ball that has swallowed three bubbles
    GH.geist('schluckauf', { name: 'Schluckaufgeist', raum: 'musikzimmer', ort: ['gitarre', 'glockenlampe'], farbe: '#c8f03c', w: 234, h: 256,
        male(s) {
            for (const [x, y, r] of [[178, 26, 20], [210, 62, 13], [146, 14, 10]]) { s.form(O.oval(x, y, r), { f: { k: ['#ffffff', '#c8f4ff', '#6ac8f0'] }, l: 4, h: .8, w: 'kugel', g: 1, a: .92 }); s.tupf(x - r * .3, y - r * .35, r * .25, '#ffffff'); }
            s.strich('M108 66C104 46 78 44 80 28C84 12 106 18 100 32', { f: '#6a8a1e', l: 13 }); s.strich('M108 66C104 46 78 44 80 28C84 12 106 18 100 32', { f: '#e8ff8a', l: 7, h: .9 });
            s.bei(6, 40, 0, 1, () => s.leib(L.kugel(212, 212), ['#f8ffc0', '#c8f03c', '#4fb84a']));
            for (const [x, y, r] of [[58, 206, 13], [82, 220, 8], [168, 200, 11]]) { s.form(O.oval(x, y, r), { f: { k: ['#ffffff', '#d8ffb0', '#8fd84a'] }, l: 3, h: .9, w: 'kugel', a: .8 }); }
            for (const q of [-1, 1]) { s.form(O.oval(112 + q * 96, 156, 17, 14), { f: ['#f0ff9a', '#9fd83a'], l: 4, h: 1, w: 'kugel' }); }
        },
        gesicht: { x: .48, y: .50, ab: 60, augen: 'gross', gr: .95, mund: 'welle' }, lachen: { art: 'blubb', h: 1.3 }, quatsch: ['schluckauf', 'zerfliessen', 'purzeln'], teilchen: 'blase', satz: 'Der Schluckaufgeist!' });
})();
