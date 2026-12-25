/* GeisterHAUS - the five ghosts of the bathroom. */
(function () {
    'use strict';
    const GH = window.GH, O = GH.form;
    const perle = (s, x, y, r) => { s.form(O.oval(x, y, r), { f: { k: ['#ffffff', '#e8f4ff', '#b8c8ff'] }, l: 3.4, lf: '#7a78c0', h: .95, w: 'kugel', g: .9, a: .92 }); s.tupf(x - r * .32, y - r * .34, r * .24, '#ffffff', { h: 1 }); };
    // tooth with a brush over the shoulder and a moustache of foam
    GH.geist('zahnputz', { name: 'Zahnputzgeist', raum: 'bad', ort: ['becher', 'spiegel'], farbe: '#2fe8b0', w: 240, h: 258,
        male(s) { s.stab('M196 236L214 66', { f: '#ff7fa8', l: 15, h: .8, g: .7 }); s.form('M200 74L232 78L238 14C236 4 212 2 208 12Z', { f: ['#ffb4cc', '#f0608f'], l: 4, h: 1 }); for (let i = 0; i < 5; i++) { s.strich(`M${203 + i * 1.4} ${66 - i * 11.4}L${184 + i * 1.4} ${63 - i * 11.4}`, { f: i % 2 ? '#6fc8ff' : '#ffffff', l: 8, h: .8 }); }
            s.leib('M56 24C76 14 88 34 104 34C120 34 132 14 152 24C194 38 196 92 184 128C176 154 182 190 170 226C162 248 142 248 136 224C130 196 122 178 104 178C86 178 78 196 72 224C66 248 46 248 38 226C26 190 32 154 24 128C12 92 14 38 56 24Z', ['#e4fff4', '#4fecba', '#17a08a'], { saum: false });
            for (const [x, y, r] of [[62, 168, 13], [80, 176, 15], [104, 178, 16], [128, 176, 15], [146, 168, 13]]) { perle(s, x, y, r); } s.form(O.stern(48, 62, 13, 4, 4.5), { f: '#ffffff', l: 0, h: 1, e: .5 }); perle(s, 190, 24, 9); },
        gesicht: { x: .433, y: .38, ab: 56, augen: 'rund', gr: 1.05, mund: 'grins' }, lachen: { art: 'hihi', h: 1.1 }, quatsch: ['grimasse', 'winken', 'blasen'], teilchen: 'stern', satz: 'Der Zahnputzgeist!' });
    // bar of soap: wide and rounded, a crown of bubbles
    GH.geist('seife', { name: 'Seifengeist', raum: 'bad', ort: ['wanne', 'matte'], farbe: '#ff6fd0', w: 264, h: 216,
        male(s) { for (const [x, y, r] of [[52, 56, 20], [86, 38, 24], [126, 30, 22], [166, 38, 24], [204, 52, 21], [230, 78, 14], [32, 82, 13], [146, 14, 10], [106, 14, 8]]) { perle(s, x, y, r); }
            s.leib('M66 60H198C240 60 254 84 252 118C254 150 244 172 226 180C216 200 200 198 192 184C180 206 158 206 148 188C136 208 112 206 104 188C92 204 70 204 62 184C48 196 34 188 34 176C16 166 10 146 12 118C10 84 24 60 66 60Z', ['#ffe8fa', '#ff8cdc', '#c848b0'], { saum: false }); s.strich('M64 76H200C224 76 236 92 236 116M28 122C28 146 36 158 46 164', { f: '#ffffff', l: 6, a: .55 }); for (const [x, y, r] of [[216, 160, 10], [48, 98, 8], [232, 140, 6]]) { perle(s, x, y, r); } },
        gesicht: { y: .52, ab: 66, augen: 'gross', gr: .82, mund: 'laecheln' }, lachen: { art: 'blubb', h: 1.35 }, quatsch: ['blasen', 'flitzen', 'aufblasen'], teilchen: 'blase', satz: 'Der Seifengeist!' });
    // toilet roll with a long paper tail
    GH.geist('klopapier', { name: 'Klopapiergeist', raum: 'bad', ort: ['klo', 'kasten'], farbe: '#a88aff', w: 236, h: 272,
        male(s) { s.form('M150 96H214C222 140 200 170 214 206C220 226 232 240 226 262L212 252L200 264L188 252L176 262C182 236 166 222 164 196C160 160 156 130 150 96Z', { f: ['#f8f2ff', '#c4b0ff'], m: 'papier', l: 4.5, h: .6 }); for (const y of [146, 196, 232]) { s.strich(`M${y > 220 ? 178 : 160} ${y}L${y === 146 ? 208 : 216} ${y - 2}`, { f: '#8a70d8', l: 3 }); }
            s.leib('M14 58C14 22 60 12 110 12C160 12 208 22 208 58V206C206 226 190 226 182 210C170 236 146 236 136 216C124 238 98 238 88 216C78 236 52 236 42 210C34 226 16 226 14 206Z', ['#f4eeff', '#b29cff', '#7458d8'], { saum: false });
            s.form(O.oval(111, 54, 95, 38), { f: ['#ffffff', '#d8ccff'], m: 'papier', l: 4.5, h: 1 }); for (const k of [.78, .58]) { s.strich(O.oval(111, 54, 95 * k, 38 * k), { f: '#a890f0', l: 2.6, a: .8 }); } s.form(O.oval(111, 54, 34, 14), { f: ['#8a5a3a', '#d8a06a'], l: 4, h: .5 }); s.form(O.oval(111, 58, 24, 8), { f: '#4a2a5a', l: 0, h: .3 }); for (const [x, y] of [[36, 182], [184, 176], [110, 204]]) { s.form(O.herz(x, y, 8), { f: '#e8deff', l: 0, h: .95 }); } },
        gesicht: { x: .465, y: .50, ab: 56, augen: 'muede', gr: 1.05, mund: 'zunge' }, lachen: { art: 'glucks', h: .95 }, quatsch: ['drehen', 'pupsen', 'tanzen'], teilchen: 'seite', satz: 'Der Klopapiergeist!' });
    // rubber duck seen from the front: head on body, wings, tuft
    GH.geist('badeente', { name: 'Badeentengeist', raum: 'bad', ort: ['ente', 'becken'], farbe: '#ffd21f', w: 256, h: 264,
        male(s) { for (const q of [0, 1]) { s.bei(q ? 256 : 0, 0, 0, [q ? -1 : 1, 1], () => s.form('M62 158C36 142 10 146 6 168C10 176 18 176 22 176C16 188 24 194 34 192C34 206 58 210 72 198Z', { f: ['#fff08a', '#f0a628'], l: 4.6, h: .7, w: 'kissen' })); }
            s.strich('M122 30C112 8 96 8 92 20M130 28C132 4 150 2 154 14M126 28V12', { f: '#8a5a1a', l: 13, h: .5 }); s.strich('M122 30C112 8 96 8 92 20M130 28C132 4 150 2 154 14M126 28V12', { f: '#ffd83a', l: 7, h: .9 });
            s.leib('M128 24C176 24 202 56 200 92C200 118 190 132 178 142C208 154 222 178 216 206C210 232 192 238 182 230C172 252 150 254 140 238C128 256 106 254 98 238C86 252 66 248 62 230C48 238 38 224 38 206C34 178 50 154 78 142C66 132 56 118 56 92C54 56 80 24 128 24Z', ['#fffbc0', '#ffd936', '#e8962a'], { saum: false });
            s.form('M84 118C92 104 112 108 128 104C144 108 164 104 172 118C180 134 156 148 128 148C100 148 76 134 84 118Z', { f: ['#ffb84a', '#f0702a'], l: 4.6, h: 1, w: 'kissen', g: .7 }); for (const x of [118, 138]) { s.tupf(x, 112, 2.6, '#8a3a1a'); } },
        gesicht: { y: .30, ab: 56, augen: 'rund', mund: 'laecheln', mundAb: 44, gr: 1 }, lachen: { art: 'keck', h: 1.2 }, quatsch: ['hopsen', 'schluckauf', 'verbeugen'], teilchen: 'tropfen', satz: 'Der Badeentengeist!' });
    // hair dryer: round body, nozzle on one side, handle and cable as tail
    GH.geist('foen', { name: 'Föngeist', raum: 'bad', ort: ['handtuch', 'vorhang'], farbe: '#ff6a3f', w: 268, h: 262,
        male(s) { s.strich('M166 224C172 256 214 262 220 230C224 206 250 210 250 230', { f: '#4a2a6a', l: 13, h: .5 }); s.strich('M166 224C172 256 214 262 220 230C224 206 250 210 250 230', { f: '#8a78e0', l: 7, h: .8 }); s.form(O.kasten(238, 226, 22, 18, 5), { f: ['#ffe9a0', '#c8883a'], m: 'metall', l: 3.4, h: 1 });
            s.form('M8 58L82 40V140L8 122C2 100 2 80 8 58Z', { f: { x: ['#7a68d0', '#b8a8ff'] }, l: 5, h: .75 }); s.form(O.oval(15, 90, 9, 28), { f: ['#ffd06a', '#ff8a2e'], l: 3.6, h: .5, e: .7 }); s.strich('M40 52V128M58 48V133', { f: '#5a48b0', l: 4.4 });
            s.leib('M128 162H190C188 188 198 206 192 226C186 242 172 236 166 230C158 242 142 240 138 226C130 208 134 184 128 162Z', ['#ffb48a', '#ff7a4a', '#c8402f'], { saum: false }); s.leib('M70 90C70 36 112 12 162 12C218 12 258 44 258 92C258 142 220 172 162 172C112 172 70 146 70 90Z', ['#ffe0c0', '#ff8250', '#c83f38'], { saum: false });
            s.form(O.kasten(151, 186, 22, 30, 8), { f: ['#a8fff0', '#3fc0b8'], l: 3.6, h: 1 }); for (const y of [70, 88, 106]) { s.strich(`M234 ${y}H248`, { f: '#8a2a34', l: 5, h: .9 }); } s.strich('M128 14C120 -2 138 -4 142 10M160 11C162 -6 178 -4 176 11', { f: '#c83f38', l: 7 }); },
        gesicht: { x: .59, y: .32, ab: 60, augen: 'rund', gr: 1.05, mund: 'zahn' }, lachen: { art: 'hoho', h: 1.15 }, quatsch: ['purzeln', 'dehnen', 'niesen'], teilchen: 'feder', satz: 'Der Föngeist!' });
})();
