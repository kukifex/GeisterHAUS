/* GeisterHAUS - the five ghosts of the bedroom (see js/geist.js). */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, L = GH.leib, D = '#2a1450';
    GH.geist('socke', { name: 'Sockengeist', raum: 'schlafzimmer', ort: ['kommode', 'schrank'], farbe: '#ffd02e', w: 236, h: 268,
        male(s, w, h) {
            const d = 'M34 14C70 4 120 4 152 14C156 60 150 110 156 142C182 150 222 164 228 200C232 238 200 258 160 256C110 258 62 244 44 206C26 168 30 70 34 14Z';
            const q = s.leib(d, ['#fff2a0', '#ffd02e', '#f0962e'], { saum: false });
            s.in(q, () => { for (const [y, f] of [[44, '#ff6f7a'], [172, '#3fb8d8']]) { s.form(`M0 ${y}C60 ${y + 14} 120 ${y + 12} 240 ${y - 4}V${y + 16}C120 ${y + 32} 60 ${y + 32} 0 ${y + 20}Z`, { f, m: 'stoff', l: 3, h: .9 }); } s.form(O.oval(226, 214, 40, 48), { f: ['#ff8f8a', '#ff5f7a'], m: 'stoff', l: 4, h: .9 }); s.form(O.oval(54, 236, 34, 34), { f: ['#6fd8f0', '#3fa8d0'], m: 'stoff', l: 4, h: .9 }); });
            s.form('M28 10C66 -2 122 -2 158 10L160 36C120 24 66 24 26 36Z', { f: ['#ff8f8a', '#f0506e'], m: 'stoff', l: 4.5, h: 1 }); for (let x = 42; x < 154; x += 14) { s.strich(`M${x} 9V28`, { f: '#c8385a', l: 3, h: .9 }); }
            s.form(O.oval(180, 204, 16, 15), { f: '#8fe07a', m: 'stoff', l: 3, h: 1 }); s.strich('M168 192l24 24M192 192l-24 24', { f: '#fff', l: 3 });
        },
        gesicht: { x: .39, y: .37, ab: 54, augen: 'rund', mund: 'zunge' }, lachen: { art: 'hihi', h: 1.2 }, quatsch: ['jonglieren', 'hopsen', 'niesen'], teilchen: 'socke', satz: 'Der Sockengeist!' });
    GH.geist('kissen', { name: 'Kissengeist', raum: 'schlafzimmer', ort: ['kissen', 'bett'], farbe: '#5cc8ff', w: 262, h: 212,
        male(s, w, h) {
            s.leib('M14 12C60 34 200 34 248 12C258 40 230 60 234 100C236 142 260 164 248 198C222 206 214 184 190 188C170 204 156 204 138 188C116 206 102 204 84 188C64 184 48 208 14 198C4 164 26 142 28 100C30 60 4 40 14 12Z', ['#dff6ff', '#5cc8ff', '#3a7ae0'], { saum: false });
            s.strich('M36 38C80 52 182 52 226 38M40 172C80 162 182 162 222 172', { f: '#ffffff', l: 4, a: .8, h: .9 });
            for (const [x, y] of [[18, 16], [244, 16], [18, 194], [244, 194]]) { s.form(O.oval(x, y, 14, 13), { f: ['#ffe9a0', '#ffb03c'], l: 4, h: 1, w: 'kugel' }); }
            for (const [x, y] of [[52, 142], [210, 146], [60, 66], [204, 66]]) { s.form(O.stern(x, y, 11, 5, 5.5), { f: '#fff4b8', l: 2.6, h: 1 }); }
            s.form('M196 24C206 2 222 0 226 6C222 14 210 26 198 30Z', { f: '#ffffff', l: 3, h: .9 }); s.strich('M196 28L222 8', { f: '#8a9ae0', l: 2.4 });
        },
        gesicht: { y: .44, ab: 76, augen: 'muede', mund: 'laecheln' }, lachen: { art: 'glucks', h: .95 }, quatsch: ['platt', 'purzeln', 'schnarchen'], teilchen: 'feder', satz: 'Der Kissengeist!' });
    GH.geist('schnarch', { name: 'Schnarchgeist', raum: 'schlafzimmer', ort: ['bett', 'mondlampe', 'schaukelstuhl'], farbe: '#8a6cff', w: 268, h: 220,
        male(s, w, h) {
            // lies on its belly; out of the big nose grows a bubble
            s.leib('M20 120C20 66 66 44 118 46C172 46 206 78 208 122C210 142 222 150 240 146C254 140 262 152 254 164C240 186 214 184 200 194C182 214 166 196 148 200C130 218 112 200 94 202C74 218 60 198 42 200C24 206 6 196 8 178C12 160 20 144 20 120Z', ['#dccfff', '#8a6cff', '#5a3fd0']);
            s.form('M10 178C60 150 160 152 226 174C232 188 214 198 200 196C182 214 166 198 148 202C130 218 112 202 94 204C74 218 60 200 42 202C20 208 4 198 10 178Z', { f: ['#ffb88a', '#f07a5e'], m: 'stoff', l: 4.5, h: .95 }); for (const [x, y] of [[44, 184], [80, 176], [118, 180], [156, 178], [192, 184]]) { s.form(O.stern(x, y, 8, 5, 4), { f: '#fff0c0', l: 0, h: 1 }); }
            s.form(O.oval(176, 44, 40, 39), { f: { k: ['#ffffff', '#d0f4ff', '#8fd0f8'] }, l: 4, h: .9, w: 'kugel', a: .82, g: 1 }); s.form(O.oval(162, 30, 10, 13), { f: '#ffffff', l: 0, s: 0, a: .9, h: 1 }); s.strich('M144 76C138 84 134 88 128 94', { f: '#8fd0f8', l: 7, h: .8 });
            s.form(O.oval(112, 116, 24, 19), { f: ['#ff9fc0', '#e8508a'], l: 4.5, h: 1, w: 'kugel' }); for (const x of [104, 121]) { s.form(O.oval(x, 122, 4, 5), { f: '#7a1f58', l: 0, h: .7 }); }
        },
        gesicht: { x: .42, y: .43, ab: 84, augen: 'zu', gr: .95, mund: 'gaehn', mundAb: 62 }, lachen: { art: 'brumm', h: .8 }, quatsch: ['schnarchen', 'schluckauf', 'zerfliessen'], teilchen: 'zett', satz: 'Der Schnarchgeist!' });
    GH.geist('nachtmuetze', { name: 'Nachtmützengeist', raum: 'schlafzimmer', ort: ['nachttisch', 'spiegel', 'himmel'], farbe: '#ff8f4f', w: 250, h: 270,
        male(s, w, h) {
            s.bei(20, 88, 0, 1, () => s.leib(L.klassisch(166, 180), ['#ffe0b0', '#ff9a5a', '#e0584e']));
            // the cap: long tip hanging down to the right, with a bobble
            const p = 'M20 112C16 40 60 6 118 6C186 6 224 50 228 132C230 150 218 158 208 146C196 104 178 82 158 78C174 92 182 102 184 114C130 90 70 92 20 112Z'; s.form(p, { f: ['#7f8cff', '#4a54d0', '#3a3a9a'], m: 'samt', l: 5, h: .9, w: 'kissen' }); for (const [x, y, r] of [[64, 60, 12], [106, 34, 9], [118, 68, 8], [152, 40, 11], [194, 76, 9], [40, 88, 7], [212, 116, 7]]) { s.form(O.stern(x, y, r, 5, r * .5), { f: '#ffe27a', l: 0, h: 1, e: .25 }); }
            s.form('M10 104C60 78 140 76 194 104C200 116 196 126 188 128C134 106 66 108 16 130C8 126 4 114 10 104Z', { f: ['#ffffff', '#e4d8fa'], m: 'fell', l: 4.5, h: 1, w: 'walze' }); s.form(O.oval(218, 160, 22, 21), { f: { k: ['#ffffff', '#f0e8ff', '#c8b8e8'] }, m: 'fell', l: 4, h: 1, w: 'kugel' });
        },
        gesicht: { x: .41, y: .60, ab: 56, augen: 'rund', mund: 'gaehn', gr: .92 }, lachen: { art: 'hoho', h: 1.1 }, quatsch: ['tanzen', 'drehen', 'schnarchen'], teilchen: 'stern', satz: 'Der Nachtmützengeist!' });
    GH.geist('pantoffel', { name: 'Pantoffelgeist', raum: 'schlafzimmer', ort: ['spieluhr', 'topf', 'teppich'], farbe: '#ff5f9a', w: 270, h: 206,
        male(s, w, h) {
            // a big slipper from the side: round toe left, open heel right
            s.leib('M12 132C8 78 44 40 98 38C140 38 158 62 176 96C194 118 226 112 250 100C262 96 266 108 262 124C258 146 262 160 254 174C240 190 226 172 208 178C192 196 172 192 160 178C142 194 122 194 110 178C92 194 70 192 60 176C44 188 22 182 14 168C10 156 14 146 12 132Z', ['#ffd0e0', '#ff5f9a', '#c82a80']);
            s.form('M134 52C158 62 170 88 184 104C206 118 232 110 252 98C246 78 214 82 196 70C178 58 156 42 134 52Z', { f: ['#fff6ea', '#ffd8b8'], m: 'fell', l: 4.5, h: .95 }); s.form('M10 154C60 176 200 176 258 150C262 162 260 172 252 180C200 200 60 202 16 180C10 172 8 164 10 154Z', { f: ['#a878e0', '#6a3fb0'], m: 'leder', l: 4.5, h: .9 }); for (let x = 30; x < 246; x += 24) { s.strich(`M${x} 177v9`, { f: '#d8b8ff', l: 4, h: 1 }); }
            s.form(O.oval(112, 32, 25, 24), { f: { k: ['#ffffff', '#fff0c8', '#ffd07a'] }, m: 'fell', l: 4, h: 1, w: 'kugel' }); for (const [x, y] of [[36, 82], [176, 134], [222, 134]]) { s.form(O.herz(x, y, 9), { f: '#ffe0ec', l: 0, h: 1 }); }
        },
        gesicht: { x: .35, y: .46, ab: 64, augen: 'gross', gr: .82, mund: 'zahn', mundAb: 40 }, lachen: { art: 'quiek', h: 1 }, quatsch: ['flitzen', 'hopsen', 'verbeugen'], teilchen: 'staub', satz: 'Der Pantoffelgeist!' });
})();
