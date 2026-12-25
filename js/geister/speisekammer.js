/* GeisterHAUS - the five ghosts of the pantry. */
(function () {
    'use strict';
    const GH = window.GH, O = GH.form;
    // gherkin: long and crooked with warts, a sprig of dill on top
    GH.geist('gurke', { name: 'Gurkengeist', raum: 'speisekammer', ort: ['gurken', 'kiste'], farbe: '#6fdc3f', w: 176, h: 276,
        male(s) { for (const [x, y, r] of [[78, 22, -.7], [92, 14, -.1], [106, 22, .6]]) { s.bei(x, y + 26, r, 1, () => { s.strich('M0 4V-34M0 -10L-11 -20M0 -10L11 -20M0 -20L-9 -30M0 -20L9 -30', { f: '#2a5a3a', l: 8 }); s.strich('M0 4V-34M0 -10L-11 -20M0 -10L11 -20M0 -20L-9 -30M0 -20L9 -30', { f: '#8fe06a', l: 4, h: .6 }); }); }
            s.leib('M94 38C132 38 152 66 150 104C148 142 128 164 130 196C132 222 150 236 140 256C116 278 72 266 54 238C30 204 18 150 28 104C34 62 58 38 94 38Z', ['#e0ff9a', '#7fd83f', '#2f8a3f'], { saum: false });
            for (const [x, y, r] of [[48, 92, 6], [136, 92, 5], [44, 168, 7], [62, 206, 6], [112, 188, 6], [92, 232, 7], [122, 238, 5], [70, 56, 5], [120, 62, 6], [92, 176, 5]]) { s.form(O.oval(x, y, r * 1.2, r), { f: ['#eaffb0', '#5fb83a'], l: 2.6, h: 1, w: 'kugel' }); } s.strich('M36 128C34 100 42 74 58 60', { f: '#f4ffd0', l: 7, a: .7 }); },
        gesicht: { x: .50, y: .40, ab: 48, augen: 'rund', mund: 'schief' }, lachen: { art: 'glucks', h: 1.1 }, quatsch: ['dehnen', 'hopsen', 'zerfliessen'], teilchen: 'blase', satz: 'Der Gurkengeist!' });
    // cheese: a big wedge with holes
    GH.geist('kaese', { name: 'Käsegeist', raum: 'speisekammer', ort: ['kaese', 'mausloch'], farbe: '#ffcf1f', w: 262, h: 226,
        male(s) { const d = 'M12 118C60 84 150 34 206 16C236 12 252 30 250 58V190C250 206 238 214 226 204C216 216 202 218 194 204C182 220 164 220 156 204C142 220 122 218 114 204C102 218 84 216 76 202C62 214 40 212 34 200C22 208 8 202 10 186Z'; s.leib(d, ['#fff6b0', '#ffd22e', '#e8962a'], { saum: false });
            s.in(d, () => { s.form('M12 118C60 84 150 34 206 16C236 12 252 30 250 58C170 70 80 96 12 118Z', { f: ['#fffbd8', '#ffe77a'], l: 4, h: .9 }); }); for (const [x, y, a, b] of [[40, 158, 14, 12], [226, 96, 14, 16], [224, 162, 10, 9], [150, 186, 12, 8], [76, 184, 8, 7], [196, 44, 16, 7], [140, 72, 11, 5], [232, 40, 7, 5]]) { s.form(O.oval(x, y, a, b), { f: ['#b8661e', '#e89a2a'], l: 3.4, h: .4 }); }
            s.form('M250 58C256 62 258 74 256 90V180C254 190 250 190 250 184Z', { f: '#f0604a', l: 3, h: .8 }); },
        gesicht: { x: .52, y: .58, ab: 58, augen: 'gross', gr: .84, mund: 'zahn' }, lachen: { art: 'quiek', h: 1.1 }, quatsch: ['pupsen', 'purzeln', 'schluckauf'], teilchen: 'kruemel', satz: 'Der Käsegeist!' });
    // jam: a jar with a spotted cloth cap, jam dripping out
    GH.geist('marmelade', { name: 'Marmeladengeist', raum: 'speisekammer', ort: ['marmelade', 'brot'], farbe: '#ff3f74', w: 220, h: 256,
        male(s) { s.leib('M40 66C22 78 18 96 18 118V206C18 222 28 228 40 222C48 240 66 244 76 228C88 250 112 250 120 230C132 248 152 244 158 226C170 236 194 236 200 212V118C202 96 196 78 180 66Z', ['#ffc4d4', '#ff4a7c', '#b81f58'], { saum: false }); s.strich('M34 96C28 130 30 170 36 200', { f: '#ffffff', l: 9, a: .55 });
            s.form('M10 74C4 34 56 12 110 12C164 12 216 34 210 74L196 62L182 78L166 62L150 80L132 63L110 82L90 63L70 80L54 62L38 78L24 62Z', { f: ['#fffaf0', '#f4d0c0'], m: 'stoff', l: 5, h: .9 }); for (const [x, y] of [[54, 36], [86, 26], [122, 24], [156, 34], [72, 50], [108, 44], [142, 50], [184, 54], [34, 56]]) { s.tupf(x, y, 6, '#ff5a7a', { h: .95 }); } s.strich('M28 62C70 76 150 76 192 62', { f: '#3f9a6a', l: 8, h: 1 }); s.form('M110 70L88 60V84ZM110 70L132 60V84Z', { f: ['#6fd09a', '#2f7a58'], l: 3.4, h: 1 });
            for (const [x, y, k] of [[40, 204, .8], [180, 196, .8]]) { s.bei(x, y, x < 90 ? -.3 : .3, k, () => { s.form('M0 20C-18 12 -20 -8 -12 -12C-6 -15 6 -15 12 -12C20 -8 18 12 0 20Z', { f: ['#ff8a7a', '#e02a44'], l: 4, h: .9 }); s.form('M-10 -12L0 -6L10 -12L4 -19H-4Z', { f: '#6fc05a', l: 3, h: 1 }); }); } },
        gesicht: { y: .54, ab: 56, augen: 'rund', gr: 1.05, mund: 'zunge' }, lachen: { art: 'hihi', h: 1.2 }, quatsch: ['aufblasen', 'zerfliessen', 'grimasse'], teilchen: 'herz', satz: 'Der Marmeladengeist!' });
    // ice cream: scoops on top, cone pointing down
    GH.geist('eis', { name: 'Eisgeist', raum: 'speisekammer', ort: ['truhe', 'milch'], farbe: '#5fe0f8', w: 206, h: 280,
        male(s) { s.form('M34 146H172L116 270C112 278 100 278 96 270Z', { f: ['#ffd890', '#e8a04a', '#a8643a'], l: 5, h: .7 }); s.in('M34 146H172L116 270C112 278 100 278 96 270Z', () => { for (let i = -4; i < 9; i++) { s.strich(`M${i * 24} 140L${i * 24 + 90} 290M${i * 24 + 60} 140L${i * 24 - 30} 290`, { f: '#a8643a', l: 3.4, h: .5 }); } });
            s.form('M36 74C30 28 62 8 96 10C104 -2 126 2 124 16C156 22 172 44 168 78Z', { f: { k: ['#ffe0ee', '#ff9fc8', '#d85a9a'] }, l: 5, h: .75, w: 'kissen' });
            s.leib('M24 130C4 82 48 50 102 50C158 50 202 82 182 130C196 146 186 164 174 158C168 184 154 180 150 160C140 174 126 170 122 158C112 188 96 184 92 158C80 172 68 168 62 156C54 172 38 172 36 154C22 164 10 146 24 130Z', ['#e8ffff', '#6fe4f8', '#2fa0d0'], { saum: false });
            for (const [x, y, r, f] of [[60, 40, .5, '#ffd23f'], [84, 28, -.7, '#7fe06a'], [134, 34, .9, '#ff5f6f'], [150, 56, .2, '#ffd23f'], [54, 64, -.4, '#8a7aff']]) { s.bei(x, y, r, 1, () => s.form(O.kasten(-8, -3, 16, 6, 3), { f, l: 2.2, h: 1 })); } s.form(O.oval(110, 10, 12, 10), { f: { k: ['#ff9a9a', '#e02a44'] }, l: 3.6, h: 1, w: 'kugel', g: .8 }); s.form('M160 60L186 6L198 10L172 66Z', { f: ['#ffe0a0', '#c8803a'], l: 4, h: .6 }); },
        gesicht: { y: .36, ab: 54, augen: 'rund', mund: 'welle' }, lachen: { art: 'glucks', h: 1.4 }, quatsch: ['bibbern', 'tanzen', 'niesen'], teilchen: 'flocke', satz: 'Der Eisgeist!' });
    // onion: round with a sprout and roots, always a bit weepy
    GH.geist('zwiebel', { name: 'Zwiebelgeist', raum: 'speisekammer', ort: ['zopf', 'fass'], farbe: '#c47aff', w: 224, h: 268,
        male(s) { for (const [a, b] of [[80, 24], [112, 4], [146, 30]]) { s.strich(`M112 74C110 50 ${(a + 112) / 2} 40 ${a} ${b + 10}`, { f: '#2a5a3a', l: 18, h: .5 }); s.strich(`M112 74C110 50 ${(a + 112) / 2} 40 ${a} ${b + 10}`, { f: '#8fe06a', l: 11, h: .8, rund: true }); }
            for (const x of [84, 100, 116, 132]) { s.strich(`M${x} 238C${x - 4} 250 ${x + (x - 108) * .5} 254 ${x + (x - 108) * .7} 264`, { f: '#7a4a6a', l: 9 }); s.strich(`M${x} 238C${x - 4} 250 ${x + (x - 108) * .5} 254 ${x + (x - 108) * .7} 264`, { f: '#ffe9c4', l: 5, h: .5 }); }
            const d = 'M112 50C122 78 214 92 214 162C214 216 168 244 112 244C56 244 10 216 10 162C10 92 102 78 112 50Z'; s.leib(d, ['#ffe4ff', '#c98aff', '#7a3fc0'], { saum: false }); s.in(d, () => { s.strich('M112 56C70 100 40 130 44 236M112 56C96 96 84 100 78 120M112 56C154 100 184 130 180 236M112 56C128 96 140 100 146 120M76 206C76 220 80 234 88 246M148 206C148 220 144 234 136 246', { f: '#8a4ad0', l: 5, a: .55 }); }); },
        gesicht: { y: .58, ab: 60, augen: 'muede', gr: 1.1, mund: 'o' }, lachen: { art: 'hoho', h: 1.25 }, quatsch: ['drehen', 'platt', 'verbeugen'], teilchen: 'tropfen', satz: 'Der Zwiebelgeist!' });
})();
