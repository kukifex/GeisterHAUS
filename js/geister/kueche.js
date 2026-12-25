/* GeisterHAUS - the five ghosts of the kitchen. */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, L = GH.leib;
    // soup: steam-shaped green ghost sitting in its bowl, spoon in the soup
    GH.geist('suppe', { name: 'Suppengeist', raum: 'kueche', ort: ['topf', 'spuele'], farbe: '#8fdc3f', w: 236, h: 244,
        male(s) { s.stab('M184 120L222 22', { f: '#c2cde8', l: 10, h: .7, g: .9 }); s.form(O.oval(222, 22, 13, 17), { f: ['#f4f8ff', '#8d99c4'], m: 'metall', l: 4, h: .9 });
            s.bei(24, 6, 0, 1, () => s.leib(L.wolke(188, 196), ['#e4ffac', '#8fdc3f', '#4a9a3a'], { saum: false })); for (const [x, y, f] of [[66, 42, '#ff9a3a'], [160, 34, '#ff9a3a'], [112, 24, '#ffe08a']]) { s.form(O.oval(x, y, 9, 8), { f, l: 3, h: .9, w: 'kugel' }); }
            s.form('M10 152H226C226 200 188 226 160 230H76C48 226 10 200 10 152Z', { f: { x: ['#ffb48a', '#f0714a', '#b8403f'] }, m: 'keramik', w: 'rolle', l: 5, h: .9 }); s.form('M4 144C40 156 196 156 232 144C236 160 230 166 224 168C180 176 56 176 12 168C4 166 0 160 4 144Z', { f: ['#ffd0a8', '#e8744a'], l: 4, h: 1 }); for (const x of [58, 96, 138, 178]) { s.tupf(x, x === 58 || x === 178 ? 194 : 200, 8, '#ffe9b0', { l: 2.5, h: 1 }); } s.form('M80 228H156V241H80Z', { f: '#c8503f', l: 4, h: .8 }); },
        gesicht: { y: .33, ab: 54, augen: 'gross', gr: .82, mund: 'laecheln' }, lachen: { art: 'blubb', h: 1 }, quatsch: ['blasen', 'ruelpsen', 'verbeugen'], teilchen: 'tropfen', satz: 'Der Suppengeist!' });
    // pancake: wide, flat, a stack with butter and syrup
    GH.geist('pfannkuchen', { name: 'Pfannkuchengeist', raum: 'kueche', ort: ['herd', 'gewuerze'], farbe: '#ffb03a', w: 264, h: 206,
        male(s) { s.bei(8, 76, 0, 1, () => s.leib(L.fladen(248, 130), ['#ffd890', '#e8963a', '#a85f2a'])); s.bei(0, 22, 0, 1, () => s.leib(L.fladen(264, 156), ['#fff2b4', '#ffb94a', '#c8762c'], { saum: false }));
            s.form('M36 58C60 34 200 32 230 56C240 78 232 100 224 98C214 96 220 74 206 74C196 76 200 92 190 92C180 90 184 72 170 72H92C80 72 82 98 72 98C60 96 66 74 54 74C44 76 46 88 38 86C30 82 30 68 36 58Z', { f: ['#d8743a', '#8f3a24'], l: 4, h: .85, g: .8 });
            s.form('M104 36L140 26L168 38L132 50Z', { f: '#fff3a0', l: 4, h: 1 }); s.form('M104 36L132 50V66L104 52Z', { f: '#ffd84f', l: 4, h: .95 }); s.form('M132 50L168 38V54L132 66Z', { f: '#f0bc3a', l: 4, h: .9 }); },
        gesicht: { y: .56, ab: 66, augen: 'rund', mund: 'zunge' }, lachen: { art: 'hoho', h: 1.1 }, quatsch: ['purzeln', 'platt', 'drehen'], teilchen: 'kruemel', satz: 'Der Pfannkuchengeist!' });
    // noodle: long, wild noodle hair, noodle feet
    GH.geist('nudel', { name: 'Nudelgeist', raum: 'kueche', ort: ['pfannen', 'besen'], farbe: '#ffe24a', w: 196, h: 276,
        male(s) { const f = '#ffe07a', nudel = (d, l) => { s.strich(d, { f: '#8a5a2a', l: l + 6, h: .5 }); s.strich(d, { f, l, h: .9, rund: true }); s.strich(d, { f: '#fff6c8', l: l * .3, a: .8 }); };
            for (const [a, b] of [[62, 40], [84, 78], [106, 116], [130, 156]]) { nudel(`M${a} 200C${a - 12} 224 ${b + 20} 236 ${b} 266`, 10); }
            s.bei(32, 34, 0, 1, () => s.leib(L.birne(136, 206), ['#fffbd0', '#ffe25a', '#e0a02e'], { saum: false }));
            s.strich('M48 176C74 190 122 190 150 176M44 200C74 214 126 214 154 198', { f: '#d89a30', l: 5 });
            nudel('M74 52C40 44 18 62 10 98C6 116 20 118 22 104', 10); nudel('M122 52C156 40 182 60 186 96C188 114 174 116 174 102', 10); nudel('M88 44C70 12 40 14 34 34', 10); nudel('M108 44C126 10 158 12 164 34', 10);
            s.form('M54 60C48 38 72 28 98 28C124 28 148 38 142 60C136 74 126 58 116 64C106 76 96 60 86 66C76 76 60 74 54 60Z', { f: ['#ff7a5a', '#c8322e'], l: 4, h: .95, g: .5 }); s.form(O.oval(98, 24, 19, 17), { f: { k: ['#d8905a', '#94502f'] }, l: 4, h: 1, w: 'kugel' }); s.form('M98 8C104 -2 116 0 118 6C112 12 104 12 98 8Z', { f: '#7ac85a', m: 'blatt', l: 3, h: 1 }); },
        gesicht: { y: .42, ab: 46, augen: 'rund', gr: .88, mund: 'kuss' }, lachen: { art: 'keck', h: 1.3 }, quatsch: ['tanzen', 'dehnen', 'pfeifen'], teilchen: 'note', satz: 'Der Nudelgeist!' });
    // pot lid: a lid as a hat, two spoons as arms
    GH.geist('topf', { name: 'Topfdeckelgeist', raum: 'kueche', ort: ['kuehlschrank', 'teller'], farbe: '#4fb8ff', w: 248, h: 240,
        male(s) { for (const q of [-1, 1]) { s.stab(`M${124 + q * 52} 196L${124 + q * 88} 158`, { f: '#d9924a', l: 9, h: .7 }); s.bei(124 + q * 98, 144, q * .7, 1, () => { s.form(O.oval(0, 0, 16, 23), { f: ['#ffc890', '#b06a38'], m: 'holz', l: 4, h: .9 }); s.form(O.oval(0, -2, 9, 14), { f: ['#b8703c', '#e0a060'], l: 0, h: .6 }); }); }
            s.bei(34, 40, 0, 1, () => s.leib(L.glocke(180, 198), ['#d4f2ff', '#5fbcff', '#2f6fc8']));
            s.form('M14 82C20 44 70 28 124 28C178 28 228 44 234 82C190 98 58 98 14 82Z', { f: ['#ffd0a0', '#e0804a', '#94452f'], m: 'metall', w: 'walze', l: 5, h: 1 }); s.form('M6 78C60 98 188 98 242 78C246 90 238 96 230 98C180 110 68 110 18 98C10 96 2 90 6 78Z', { f: ['#ffe0b8', '#b85f3a'], m: 'metall', l: 4, h: 1 }); s.strich('M124 28V20', { f: '#ffe08a', l: 14, h: 1 }); s.form(O.oval(124, 14, 17, 12), { f: ['#fff0b0', '#d99a3a'], l: 4, h: 1, w: 'kugel', g: .9 }); },
        gesicht: { y: .58, ab: 54, augen: 'rund', mund: 'zaehne' }, lachen: { art: 'brumm', h: 1.1 }, quatsch: ['bibbern', 'hopsen', 'grimasse'], teilchen: 'funke', satz: 'Der Topfdeckelgeist!' });
    // crumbs: a round biscuit with a bite missing, chocolate chips, crumbs around it
    GH.geist('kruemel', { name: 'Krümelgeist', raum: 'kueche', ort: ['keksdose', 'matte'], farbe: '#f08a6a', w: 232, h: 226,
        male(s) { const d = 'M112 8C136 8 154 16 160 28C150 40 160 54 176 50C176 66 190 76 206 70C216 84 220 100 218 116C214 160 188 188 160 198C158 214 142 220 130 214C128 206 118 204 112 206C104 220 84 222 78 206C36 192 12 158 12 112C12 52 56 8 112 8Z'; s.leib(d, ['#ffdcb4', '#ee9560', '#a8503f'], { saum: false });
            for (const [x, y, r] of [[46, 74, 10], [92, 34, 9], [128, 44, 7], [34, 126, 9], [186, 106, 9], [180, 144, 10], [66, 172, 9], [146, 178, 8], [110, 190, 6]]) { s.form(O.oval(x, y, r * 1.15, r), { f: ['#8a4a34', '#5a2430'], l: 3, h: .95, w: 'kugel', g: .5 }); }
            for (const [x, y, r] of [[190, 34, 9], [212, 48, 6], [180, 14, 6], [208, 20, 5]]) { s.form(O.vieleck([x - r, y - r * .5, x + r * .3, y - r, x + r, y + r * .4, x - r * .2, y + r]), { f: '#ffd09a', l: 3, h: .8, e: .3 }); } },
        gesicht: { x: .48, y: .46, ab: 52, augen: 'rund', gr: 1.05, mund: 'grins' }, lachen: { art: 'hihi', h: 1.35 }, quatsch: ['jonglieren', 'niesen', 'winken'], teilchen: 'staub', satz: 'Der Krümelgeist!' });
})();
