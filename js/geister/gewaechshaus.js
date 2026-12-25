/* GeisterHAUS - the five ghosts of the greenhouse. */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, L = GH.leib;
    const petal = (s, x, y, r, f, n, m) => { for (let i = 0; i < n; i++) { const a = i * 6.283 / n - 1.57; s.tupf(x + Math.cos(a) * r * .6, y + Math.sin(a) * r * .6, r * .46, f, { l: 3, h: .9, w: 'kugel' }); } s.tupf(x, y, r * .36, m, { l: 3, h: 1 }); };

    // cactus: tall column with two bent arms and a flower on its head
    GH.geist('kaktus', { name: 'Kaktusgeist', raum: 'gewaechshaus', ort: ['kaktus', 'schlauch'], farbe: '#4fe07a', w: 230, h: 264,
        male(s) {
            s.leib('M115 40C156 40 168 70 168 104V128C176 130 184 126 184 112V92C184 74 214 74 214 94V122C214 154 194 166 168 166C168 196 176 226 188 246C172 260 160 244 148 238C140 256 124 258 116 242C106 258 90 256 82 238C70 244 58 260 42 246C54 226 62 208 62 186C36 186 16 174 16 142V120C16 100 46 100 46 118V134C46 148 54 152 62 150V104C62 70 74 40 115 40Z', ['#d0ffb0', '#4fe07a', '#1f9a78']);
            for (const x of [84, 146]) { s.strich(`M${x} 60C${x - (115 - x) * .1} 110 ${x} 160 ${x - 2} 216`, { f: '#1f8a5a', l: 4, a: .35 }); }
            for (const [x, y] of [[30, 128], [28, 156], [200, 100], [198, 134], [78, 186], [152, 190], [115, 206], [98, 222], [134, 224], [74, 72], [156, 74]]) { s.strich(`M${x - 6} ${y - 5}L${x} ${y}L${x + 6} ${y - 6}M${x} ${y}V${y + 8}`, { f: '#ffffff', l: 3.2, h: .9 }); }
            petal(s, 115, 30, 30, '#ff6fae', 6, '#ffe05a');
        },
        gesicht: { y: .41, ab: 48, augen: 'rund', gr: .92, mund: 'laecheln' }, lachen: { art: 'keck', h: 1 }, quatsch: ['tanzen', 'winken', 'niesen'], teilchen: 'funke', satz: 'Der Kaktusgeist!' });

    // flower: a wreath of petals around the face, stem body with two leaves
    GH.geist('blume', { name: 'Blumengeist', raum: 'gewaechshaus', ort: ['riesenblume', 'korb'], farbe: '#ff5fb0', w: 236, h: 268,
        male(s) {
            s.leib('M96 150H140C146 180 176 206 186 250C170 262 158 246 146 242C136 262 124 260 116 244C108 260 96 260 88 242C76 246 64 262 50 250C60 206 90 180 96 150Z', ['#b8ffb0', '#4fd88a', '#2a9a80']);
            for (const q of [-1, 1]) { s.bei(118 + q * 30, 208, 0, [q, 1], () => s.form('M0 0C10 -26 46 -32 66 -16C54 8 20 18 0 0Z', { f: ['#b8ffa0', '#3fbe74'], m: 'blatt', l: 4, h: .9 })); }
            for (let i = 0; i < 9; i++) { const a = i * .698 - 1.57; s.bei(118 + Math.cos(a) * 68, 92 + Math.sin(a) * 62, a, 1, () => s.form('M-34 -20C-6 -34 30 -28 32 0C30 28 -6 34 -34 20Z', { f: { x: ['#e83a92', '#ff9fd0'] }, l: 4.5, h: .7, w: 'kissen' })); }
            s.leib(O.oval(118, 94, 62, 58), ['#fff6c0', '#ffd23f', '#ff9f4a'], { saum: false });
        },
        gesicht: { y: .31, ab: 48, augen: 'gross', gr: .74, mund: 'lachen', mundAb: 48 }, lachen: { art: 'hihi', h: 1.2 }, quatsch: ['niesen', 'drehen', 'singen'], teilchen: 'falter', satz: 'Der Blumengeist!' });

    // watering can: round belly, spout with rose, big handle
    GH.geist('giesskanne', { name: 'Gießkannengeist', raum: 'gewaechshaus', ort: ['kanne', 'brunnen'], farbe: '#38c8ff', w: 266, h: 236,
        male(s) {
            s.strich('M176 92C238 72 256 160 182 176', { f: '#1a5a9a', l: 24 }); s.strich('M176 92C238 72 256 160 182 176', { f: '#8fe8ff', l: 15, h: .8, rund: true });
            s.strich('M92 58C100 6 166 6 176 58', { f: '#1a5a9a', l: 21 }); s.strich('M92 58C100 6 166 6 176 58', { f: '#8fe8ff', l: 13, h: .8, rund: true });
            s.leib('M82 62C110 48 158 48 186 62C200 100 204 160 210 206C198 222 184 206 170 204C160 224 144 222 136 206C126 224 110 222 102 206C90 208 76 222 64 206C70 190 72 176 74 160C48 150 40 122 34 92L56 80C62 100 68 110 78 116C78 96 78 78 82 62Z', ['#d0f8ff', '#38c8ff', '#2a78d8']);
            s.form('M6 82L54 52L68 78L24 108Z', { f: ['#ffe9a0', '#e8a03c'], m: 'metall', l: 4.5, h: 1 }); for (const [x, y] of [[20, 88], [32, 80], [28, 96], [42, 72], [40, 88]]) { s.tupf(x, y, 3.4, '#7a4a2a'); }
            s.strich('M86 74C112 64 156 64 182 74', { f: '#ffffff', l: 6, a: .8 }); s.form(O.tropfen(12, 128, 11), { f: ['#e8fbff', '#5ab8f0'], l: 3, h: .9, g: 1, w: 'kugel' });
        },
        gesicht: { x: .51, y: .50, ab: 52, augen: 'rund', mund: 'zunge' }, lachen: { art: 'glucks', h: 1 }, quatsch: ['blasen', 'verbeugen', 'aufblasen'], teilchen: 'tropfen', satz: 'Der Gießkannengeist!' });

    // snail: low long body, tall neck with the face, spiral shell on its back
    GH.geist('schnecke', { name: 'Schneckengeist', raum: 'gewaechshaus', ort: ['karre', 'pilze'], farbe: '#ffa53c', w: 264, h: 230,
        male(s) {
            for (const [a, b] of [[176, 150], [214, 236]]) { s.strich(`M${a} 62C${a} 40 ${b} 34 ${b} 20`, { f: '#a85a2a', l: 15 }); s.strich(`M${a} 62C${a} 40 ${b} 34 ${b} 20`, { f: '#ffd894', l: 8, h: .8 }); s.tupf(b, 17, 12, '#ff6f9a', { l: 4, h: 1, w: 'kugel' }); }
            s.leib('M194 50C232 50 252 78 248 112C246 150 236 178 240 204C228 218 212 204 200 202C188 218 172 214 164 202C150 216 134 214 124 202C108 216 92 212 84 202C66 212 40 216 8 204C22 178 60 168 100 164C130 160 140 140 138 106C138 72 160 50 194 50Z', ['#fff0b8', '#ffa53c', '#e8643c']);
            s.form(O.oval(78, 112, 70, 66), { f: { k: ['#e8c8ff', '#a86af0', '#5a34b0'] }, l: 5, h: 1, w: 'kugel', g: .7 }); let p = 'M80 114'; for (let i = 1; i < 46; i++) { const a = i * .38, r = i * 1.2; p += `L${80 + Math.cos(a) * r * 1.06} ${114 + Math.sin(a) * r}`; } s.strich(p, { f: '#3a1f7a', l: 9 }); s.strich(p, { f: '#ffe08a', l: 4, h: 1 });
        },
        gesicht: { x: .735, y: .43, ab: 44, augen: 'muede', gr: .88, mund: 'schief' }, lachen: { art: 'hoho', h: .9 }, quatsch: ['dehnen', 'schnarchen', 'zerfliessen'], teilchen: 'blase', satz: 'Der Schneckengeist!' });

    // mushroom: huge spotted cap on a short round stem
    GH.geist('pilz', { name: 'Pilzgeist', raum: 'gewaechshaus', ort: ['maulwurf', 'pflanztisch'], farbe: '#ff4f5f', w: 250, h: 244,
        male(s) {
            s.leib('M70 104H180C180 130 204 166 206 218C194 236 178 220 166 218C156 238 138 236 126 220C114 236 96 238 86 218C74 220 58 236 44 218C46 166 70 130 70 104Z', ['#ffffff', '#ffd8d0', '#ff8f9a']);
            s.form('M8 108C2 44 62 8 125 8C188 8 248 44 242 108C226 134 180 122 125 122C70 122 24 134 8 108Z', { f: { k: ['#ffb0a0', '#ff4f5f', '#c8285a'] }, l: 5, h: .9, w: 'kugel', g: .7 }); s.strich('M24 112C70 104 180 104 226 112', { f: '#ffd0c8', l: 5, a: .7 });
            for (const [x, y, r] of [[60, 66, 17], [118, 40, 20], [180, 62, 18], [30, 98, 10], [146, 88, 12], [94, 94, 10], [222, 94, 11]]) { s.tupf(x, y, r, '#fffaf0', { ry: r * .84, l: 3.4, h: 1, w: 'kugel' }); }
        },
        gesicht: { y: .66, ab: 52, augen: 'rund', gr: .9, mund: 'zaehne', mundAb: 40 }, lachen: { art: 'blubb', h: 1.1 }, quatsch: ['hopsen', 'pupsen', 'verstecken'], teilchen: 'stern', satz: 'Der Pilzgeist!' });
})();
