/* GeisterHAUS - the five ghosts of the cellar. */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, L = GH.leib;
    // coal: a flame with lumps of coal round its feet and a sooty cap
    GH.geist('kohle', { name: 'Kohlengeist', raum: 'keller', ort: ['ofen', 'kohlen'], farbe: '#ff6a1f', w: 216, h: 270,
        male(s) { s.bei(14, 0, 0, 1, () => s.leib(L.flamme(188, 238), ['#fff08a', '#ff8a2e', '#d8361f'], { saum: false }));
            const kl = (x, y, r, a) => s.bei(x, y, a, r, () => { s.form(O.vieleck([-24, 4, -18, -16, 2, -24, 20, -15, 25, 6, 12, 22, -14, 21]), { f: { k: ['#8f84c8', '#51468a', '#2f2658'] }, l: 4, h: .95, w: 'kugel', g: .6 }); s.strich('M-16 -14L-2 -4L18 -13M-2 -4L0 18', { f: '#ff9a3a', l: 3.4, e: .7 }); });
            kl(34, 226, 1.05, .2); kl(182, 226, 1.05, -.3); kl(74, 240, 1.1, -.2); kl(144, 241, 1.1, .3); kl(109, 246, .95, .1); kl(44, 190, .62, .5); kl(178, 188, .62, .1); },
        gesicht: { y: .46, ab: 54, augen: 'rund', mund: 'grins' }, lachen: { art: 'hoho', h: .9 }, quatsch: ['aufblasen', 'niesen', 'purzeln'], teilchen: 'funke', satz: 'Der Kohlengeist!' });
    // rattler: the classic sheet ghost with a chain and an iron ball
    GH.geist('rassel', { name: 'Rasselgeist', raum: 'keller', ort: ['fass', 'waschmaschine'], farbe: '#6f9cff', w: 250, h: 256,
        male(s) { s.bei(28, 0, 0, 1, () => s.leib(L.klassisch(186, 238), ['#dce8ff', '#7aa4ff', '#4358d0']));
            const kette = p => p.forEach(([x, y, r], i) => s.bei(x, y, r, 1, () => { if (i % 2) { s.strich('M-9 0H9', { f: '#33306a', l: 14, h: .7 }); s.strich('M-9 0H9', { f: '#ffe9a0', l: 8, h: 1, rund: true, g: .9 }); } else { s.form(O.oval(0, 0, 14, 10) + 'M-7 0C-7 6 7 6 7 0C7 -6 -7 -6 -7 0Z', { f: ['#fff0b8', '#d89a3a'], m: 'metall', l: 4, h: .95 }); } }));
            kette([[48, 142, .5], [66, 154, .6], [84, 166, .45], [104, 173, .2], [125, 176, 0], [146, 172, -.2], [165, 163, -.5], [182, 151, -.6], [198, 138, -.7]]); kette([[208, 158, 1.4], [212, 178, 1.5], [213, 196, 1.57]]);
            s.form(O.oval(212, 222, 33, 32), { f: { k: ['#b0a4e8', '#6a5cb0', '#3a3070'] }, l: 5, h: 1, w: 'kugel', g: .8 }); s.form(O.oval(200, 211, 8, 6), { f: '#e4dcff', l: 0, h: 1, a: .8 }); },
        gesicht: { x: .48, y: .33, ab: 56, augen: 'gross', gr: .82, mund: 'zaehne' }, lachen: { art: 'brumm', h: .9 }, quatsch: ['bibbern', 'tanzen', 'verdoppeln'], teilchen: 'muenze', satz: 'Der Rasselgeist!' });
    // mouse: big round ears, whiskers, a long tail
    GH.geist('maus', { name: 'Mausgeist', raum: 'keller', ort: ['werkbank', 'werkzeugkasten'], farbe: '#ff8fd0', w: 262, h: 240,
        male(s) { s.strich('M178 206C214 226 250 206 244 176C240 156 220 160 224 176', { f: '#8a2f6a', l: 15, h: .5 }); s.strich('M178 206C214 226 250 206 244 176C240 156 220 160 224 176', { f: '#ffa8dc', l: 9, h: .8, rund: true });
            for (const x of [58, 188]) { s.leib(O.oval(x, 58, 54, 53), ['#ffe0f4', '#ff9ad6', '#d8509a'], { saum: false }); s.form(O.oval(x, 61, 33, 33), { f: ['#ff7fb0', '#ffb4d0'], l: 0, h: .5 }); }
            s.bei(34, 40, 0, 1, () => s.leib(L.kugel(178, 194), ['#ffeaf8', '#ffa4da', '#d0509a'], { saum: false }));
            for (const q of [-1, 1]) { s.strich(`M${123 + q * 42} 160L${123 + q * 96} 148M${123 + q * 42} 167L${123 + q * 98} 168M${123 + q * 40} 174L${123 + q * 92} 188`, { f: '#7a2f6a', l: 3.6 }); } },
        gesicht: { x: .47, y: .50, ab: 54, augen: 'rund', mund: 'zahn' }, lachen: { art: 'piep', h: 1.3 }, quatsch: ['flitzen', 'verstecken', 'hopsen'], teilchen: 'kruemel', satz: 'Der Mausgeist!' });
    // bottle: green glass body with a neck, a cork and a label
    GH.geist('flasche', { name: 'Flaschengeist', raum: 'keller', ort: ['flaschen', 'eimer'], farbe: '#2fe08a', w: 172, h: 278,
        male(s) { s.form('M66 6C76 0 98 0 108 6L104 38H70Z', { f: ['#ffd8a0', '#c8834a'], m: 'holz', l: 4.5, h: .9 }); s.leib('M62 34H110V66C110 96 158 98 158 140V226C158 240 150 244 144 238C136 256 120 256 112 242C102 260 74 260 62 242C52 256 36 256 28 238C20 244 14 240 14 226V140C14 98 62 96 62 66Z', ['#d4ffd8', '#36e090', '#149a6a']);
            s.form('M56 32H116V46H56Z', { f: ['#c8ffd8', '#4fd89a'], l: 4, h: 1 }); s.strich('M32 134C28 160 28 196 34 222', { f: '#ffffff', l: 9, a: .6 }); s.strich('M76 54V70', { f: '#ffffff', l: 6, a: .6 });
            for (const [x, y, r] of [[132, 128, 7], [120, 112, 5], [138, 214, 8], [52, 224, 6], [94, 82, 5]]) { s.form(O.oval(x, y, r), { f: '#eafff2', l: 2.4, a: .7, h: .9 }); }
            s.form('M20 206C60 218 112 218 152 206V228C112 240 60 240 20 228Z', { f: ['#ffe9a0', '#ffb84a'], l: 3.6, h: .95 }); s.form(O.stern(86, 224, 12, 5, 6), { f: '#ff6f6a', l: 2.6, h: 1 }); },
        gesicht: { y: .54, ab: 54, augen: 'muede', mund: 'laecheln' }, lachen: { art: 'blubb', h: 1.2 }, quatsch: ['schluckauf', 'singen', 'drehen'], teilchen: 'blase', satz: 'Der Flaschengeist!' });
    // shiverer: ragged zigzag outline, woolly hat with bobble, scarf
    GH.geist('bibber', { name: 'Bibbergeist', raum: 'keller', ort: ['leine', 'kuerbisse'], farbe: '#6ff0f0', w: 220, h: 272,
        male(s) { let d = 'M110 62C150 62 178 84 186 116'; const r = [[202, 128], [184, 140], [206, 156], [188, 170], [210, 188], [190, 200], [208, 222], [188, 228]]; r.forEach(p => { d += `L${p[0]} ${p[1]}`; }); d += 'L176 262L160 234L142 266L126 236L108 268L92 236L74 264L60 234L42 260L32 228'; r.slice().reverse().slice(1).forEach(p => { d += `L${220 - p[0]} ${p[1]}`; }); d += 'L34 116C42 84 70 62 110 62Z'; s.leib(d, ['#f0ffff', '#7af0f0', '#2fa4c8']);
            s.form('M44 176C84 194 136 194 176 176L180 198C138 216 82 216 40 198Z', { f: ['#ff9a5a', '#e0582f'], m: 'stoff', l: 4.5, h: .9 }); for (const x of [66, 96, 126, 154]) { s.strich(`M${x} ${188 + (x > 84 && x < 140 ? 2 : -2)}l-4 20`, { f: '#ffe07a', l: 8, h: .95 }); } s.form('M140 196H166L170 244L160 240L154 248L148 240L140 246Z', { f: ['#ff9a5a', '#e0582f'], m: 'stoff', l: 4, h: 1 }); s.strich('M142 218H168', { f: '#ffe07a', l: 7, h: 1 });
            s.form('M38 92C34 40 72 26 110 26C148 26 186 40 182 92C150 78 70 78 38 92Z', { f: ['#ff7a9a', '#c8305f'], m: 'stoff', l: 4.5, h: .9 }); for (const x of [64, 88, 112, 136, 158]) { s.strich(`M${x} ${x < 80 || x > 146 ? 42 : 32}C${x + (x - 110) * .1} 52 ${x + (x - 110) * .14} 66 ${x + (x - 110) * .16} 80`, { f: '#ffd0dc', l: 4.4, a: .8 }); } s.form('M34 84C66 66 154 66 186 84C190 98 188 106 182 108C150 94 70 94 38 108C32 106 30 98 34 84Z', { f: ['#fff6e0', '#f0c8b8'], m: 'stoff', l: 4.5, h: 1 }); s.form(O.oval(110, 21, 21, 19), { f: ['#ffffff', '#ffd8e0'], m: 'fell', l: 4, h: 1, w: 'kugel' }); },
        gesicht: { y: .49, ab: 52, augen: 'gross', gr: .82, mund: 'welle' }, lachen: { art: 'hihi', h: .95 }, quatsch: ['bibbern', 'niesen', 'platt'], teilchen: 'flocke', satz: 'Der Bibbergeist!' });
})();
