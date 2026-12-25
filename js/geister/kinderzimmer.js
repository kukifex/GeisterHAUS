/* GeisterHAUS - the five ghosts of the playroom (see js/geist.js). */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, L = GH.leib, D = '#2a1450';
    GH.geist('pups', { name: 'Pups-Geist', raum: 'kinderzimmer', ort: ['roboter', 'bett', 'kiste'], farbe: '#9be03c', w: 252, h: 232,
        male(s, w, h) {
            // a green little cloud with puffs trailing behind and a clothes peg on its head
            for (const [x, y, r] of [[226, 196, 17], [240, 160, 9], [206, 220, 10]]) { s.form(O.oval(x, y, r, r * .92), { f: ['#e8ffb0', '#a8e05a'], l: 4, h: .6, w: 'kugel', a: .92 }); }
            s.bei(6, 30, 0, 1, () => s.leib(L.wolke(214, 194), ['#eaffb0', '#9be03c', '#4fa040'], { saum: false }));
            s.strich('M44 176C34 190 46 198 56 190C66 182 58 172 50 178', { f: '#4f9a3a', l: 4.5, h: .8 }); s.strich('M170 164C184 160 192 172 184 180C176 186 168 180 172 174', { f: '#4f9a3a', l: 4.5, h: .8 });
            s.bei(112, 34, -.22, 1, () => { s.form('M-12 -30L-3 -32L4 26H-9Z', { f: ['#ffd8a0', '#d8904a'], m: 'holz', l: 3.6, h: 1 }); s.form('M12 -30L3 -32L-1 26H11Z', { f: ['#ffe4b8', '#e0a058'], m: 'holz', l: 3.6, h: 1 }); s.strich('M-10 -4H11', { f: '#8a92c0', l: 6, h: 1, g: 1 }); });
        },
        gesicht: { x: .45, y: .46, ab: 66, augen: 'rund', mund: 'grins' }, lachen: { art: 'brumm', h: 1.1 }, quatsch: ['pupsen', 'aufblasen', 'grimasse'], teilchen: 'pups', satz: 'Der Pups-Geist!' });
    GH.geist('bauklotz', { name: 'Bauklotzgeist', raum: 'kinderzimmer', ort: ['kloetze', 'burg'], farbe: '#ffc81e', w: 224, h: 270,
        male(s, w, h) {
            // three blocks, each a little askew, on a ghostly hem
            s.form('M112 6L150 62H76Z', { f: ['#ff9f8a', '#f0505a'], m: 'holz', l: 5, h: .8 });
            s.leib('M22 62L198 54C208 56 210 62 210 72L214 178L204 184L212 250C200 266 186 246 172 252C160 268 146 268 136 252C124 266 106 268 96 252C84 268 70 268 60 252C46 246 32 264 16 250L20 188L10 180L12 72C12 66 16 62 22 62Z', ['#fff0a0', '#ffc81e', '#f08a2e']);
            s.strich('M12 182L212 178', { f: '#a8581e', l: 5, h: .4 });
            for (const [x, y, f] of [[46, 214, '#5cc4e8'], [112, 216, '#ff7f8a'], [178, 212, '#8fd86a']]) { s.form(O.kasten(x - 20, y - 18, 40, 36, 6), { f: [F.hell(f, .3), f], m: 'holz', l: 3.6, h: 1 }); } s.form(O.stern(46, 214, 11, 5, 5), { f: '#fff', l: 0, h: 1 }); s.form(O.herz(112, 215, 9), { f: '#fff', l: 0, h: 1 }); s.tupf(178, 212, 8, '#fff', { h: 1 });
            s.form('M20 70L30 64L32 76Z', { f: '#fff8d0', l: 0, h: 1 }); s.tupf(112, 42, 8, '#fff0c0', { l: 3, h: 1 });
        },
        gesicht: { y: .42, ab: 78, augen: 'gross', gr: .92, mund: 'zaehne' }, lachen: { art: 'hoho', h: 1.15 }, quatsch: ['hopsen', 'bibbern', 'purzeln'], teilchen: 'konfetti', satz: 'Der Bauklotzgeist!' });
    GH.geist('kreisel', { name: 'Kreiselgeist', raum: 'kinderzimmer', ort: ['springteufel', 'tafel'], farbe: '#ff5a5f', w: 256, h: 262,
        male(s, w, h) {
            s.strich('M128 60V14', { f: '#7a3f5a', l: 20, h: .5 }); s.strich('M128 60V14', { f: '#ffe27a', l: 12, h: .9, rund: true }); s.form(O.oval(128, 16, 17, 14), { f: ['#a8ecff', '#3fa8e0'], l: 4, h: 1, w: 'kugel' });
            const d = 'M128 44C176 44 246 64 250 104C252 142 196 170 160 200C146 214 146 236 156 250C142 264 126 256 118 238C112 222 108 210 96 200C60 170 4 142 6 104C10 64 80 44 128 44Z';
            const q = s.leib(d, ['#ffc0b0', '#ff5a5f', '#c02a5a'], { saum: false });
            s.in(q, () => { s.form('M-4 128C60 164 196 164 260 128V146C196 188 60 188 -4 146Z', { f: '#ffe27a', l: 4, h: .9 }); s.form('M40 178C90 204 166 204 216 178V190C166 220 90 220 40 190Z', { f: '#7fe0f8', l: 4, h: .9 }); for (const x of [30, 78, 128, 178, 226]) { s.form(O.stern(x, 150 + (1 - Math.pow((x - 128) / 110, 2)) * 13, 9, 5, 4.5), { f: '#f0505a', l: 0, h: 1 }); } });
            s.strich('M14 60C4 74 0 90 2 104M242 60C252 74 256 90 254 104', { f: '#ffffff', l: 5, a: .7 });
        },
        gesicht: { y: .355, ab: 72, augen: 'rund', gr: .95, mund: 'laecheln', mundAb: 34 }, lachen: { art: 'keck', h: 1.2 }, quatsch: ['drehen', 'flitzen', 'tanzen'], teilchen: 'stern', satz: 'Der Kreiselgeist!' });
    GH.geist('buntstift', { name: 'Buntstiftgeist', raum: 'kinderzimmer', ort: ['tafel', 'murmelbahn', 'giraffe'], farbe: '#2fa8ff', w: 136, h: 278,
        male(s, w, h) {
            s.form('M68 4L118 78H18Z', { f: ['#ffe9c8', '#f0c08a'], m: 'holz', l: 5, h: .8 }); s.form('M68 4L88 34C76 40 60 40 48 34Z', { f: ['#7fd0ff', '#1f8ae8'], l: 4, h: 1, g: .6 });
            s.leib('M16 78C26 68 36 86 46 78C56 68 64 86 72 78C82 68 92 86 102 78C108 72 114 74 120 78L122 216C124 238 130 250 128 264C114 274 104 252 92 256C82 274 66 274 58 256C46 252 26 276 8 264C6 250 12 238 14 216Z', ['#c0ecff', '#2fa8ff', '#2a5ae0']);
            s.strich('M46 84V206M92 84V206', { f: '#1f6ad0', l: 4, a: .55, h: .9 }); s.form('M14 194C40 204 96 204 122 194V214C96 224 40 224 14 214Z', { f: ['#ffe9a0', '#ffc04a'], m: 'metall', l: 4, h: 1 });
            s.strich('M22 236C36 222 40 250 54 236C66 224 72 250 86 236', { f: '#ffffff', l: 4.5, a: .9, h: .9 });
        },
        gesicht: { y: .46, ab: 50, augen: 'rund', gr: .92, mund: 'o' }, lachen: { art: 'piep', h: 1 }, quatsch: ['dehnen', 'pfeifen', 'verbeugen'], teilchen: 'seite', satz: 'Der Buntstiftgeist!' });
    GH.geist('ballon', { name: 'Luftballongeist', raum: 'kinderzimmer', ort: ['drachen', 'nachtlicht'], farbe: '#ff4fa8', w: 210, h: 276,
        male(s, w, h) {
            s.strich('M104 208C70 224 140 236 104 252C90 260 100 270 108 272', { f: D, l: 7 }); s.strich('M104 208C70 224 140 236 104 252C90 260 100 270 108 272', { f: '#fff0cf', l: 4, h: .8 });
            s.form('M88 212L104 188L122 212C110 218 98 218 88 212Z', { f: ['#ff8fc8', '#d82a88'], l: 4.5, h: .9 });
            s.leib('M104 6C164 6 204 50 202 98C200 150 146 194 106 196C64 194 10 150 8 98C6 50 46 6 104 6Z', ['#ffc4e4', '#ff4fa8', '#c02a90'], { saum: false });
            s.bei(56, 50, -.7, 1, () => s.form(O.oval(0, 0, 26, 12), { f: '#ffffff', l: 0, s: 0, h: .9, a: .8 })); s.tupf(36, 82, 6, '#ffffff', { a: .8, h: .9 });
            for (const [x, y] of [[172, 60], [186, 112], [150, 158], [28, 128], [64, 168], [140, 26]]) { s.form(O.stern(x, y, 11, 5, 5.5), { f: '#ffe27a', l: 2.6, h: 1 }); }
            s.form('M104 214L70 200L74 232ZM104 214L140 200L136 232Z', { f: ['#8fe8ff', '#3fa8e0'], l: 4, h: 1 }); s.tupf(104, 214, 9, '#ffe27a', { l: 3.4, h: 1, w: 'kugel' });
        },
        gesicht: { y: .36, ab: 66, augen: 'gross', mund: 'kuss' }, lachen: { art: 'quiek', h: 1.2 }, quatsch: ['aufblasen', 'schluckauf', 'winken'], teilchen: 'herz', satz: 'Der Luftballongeist!' });
})();
