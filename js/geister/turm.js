/* GeisterHAUS - the five ghosts of the observatory tower. */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, L = GH.leib, GOLD = ['#ffe89a', '#f0b040', '#b06a2e'], SILBER = ['#f4f8ff', '#b0bce4', '#7480b8'];

    // shooting star: a round-cornered star with a waving tail in three colours
    GH.geist('schnuppe', { name: 'Sternschnuppengeist', raum: 'turm', ort: ['sternkarte', 'tisch'], farbe: '#ffd93c', w: 266, h: 256,
        male(s) {
            for (const [d, f] of [['M150 130C96 150 60 196 6 196C28 212 26 222 12 240C70 246 128 214 170 180Z', '#ff8fc8'], ['M160 116C100 120 56 156 4 148C24 168 20 182 8 194C70 204 126 186 170 156Z', '#8fc8ff'], ['M166 96C110 90 62 112 14 98C30 118 26 134 12 146C70 160 126 156 174 136Z', '#d0a8ff']]) { s.form(d, { f: { x: [f, F.hell(f, .5)] }, l: 4.5, h: .6, a: .92 }); }
            s.leib('M166 10C178 10 186 46 196 62C214 66 252 66 256 78C260 90 230 112 222 126C224 146 236 180 226 188C214 194 186 174 168 168C150 176 122 198 110 190C102 180 114 148 114 128C104 114 74 94 78 80C84 68 122 68 138 62C146 46 154 10 166 10Z', ['#fffbd0', '#ffd93c', '#ff9f3c'], { saum: false });
            for (const [x, y] of [[166, 26], [240, 80], [214, 174], [122, 176], [92, 82]]) { s.tupf(x, y, 5, '#ffffff', { a: .85 }); }
        },
        gesicht: { x: .632, y: .385, ab: 50, augen: 'rund', gr: .86, mund: 'lachen', mundAb: 40 }, lachen: { art: 'hihi', h: 1.35 }, quatsch: ['flitzen', 'purzeln', 'verdoppeln'], teilchen: 'stern', satz: 'Der Sternschnuppengeist!' });

    // moon: a fat crescent with a chin, a star hangs from its tip
    GH.geist('mond', { name: 'Mondgeist', raum: 'turm', ort: ['mondlampe', 'fernrohr'], farbe: '#ffb46a', w: 246, h: 264,
        male(s) {
            s.strich('M204 40V96', { f: '#8a4a5a', l: 6 }); s.strich('M204 40V96', { f: '#ffe9a8', l: 3, h: .8 });
            s.leib('M216 26C224 32 220 42 210 46C172 62 156 92 158 130C160 170 182 200 220 212C232 218 230 230 218 236C170 262 96 260 48 214C6 172 2 100 42 52C84 6 160 -2 216 26Z', ['#fff6d0', '#ffb46a', '#f0705a'], { saum: false });
            for (const [x, y, r] of [[72, 58, 13], [36, 118, 9], [66, 206, 15], [122, 226, 10], [128, 40, 8]]) { s.form(O.oval(x, y, r, r * .9), { f: ['#ff9a5a', '#ffc890'], l: 0, h: .4, a: .55 }); }
            s.form(O.stern(204, 112, 27, 5, 13), { f: ['#ffffff', '#bcd0ff', '#7a94f0'], l: 4.5, h: 1, w: 'kissen' }); s.tupf(196, 110, 3, '#2a1748'); s.tupf(212, 110, 3, '#2a1748'); s.strich('M197 119C202 124 207 124 211 119', { f: '#2a1748', l: 3 });
            s.form('M158 126C176 118 196 128 192 144C188 158 168 156 159 148Z', { f: ['#ffd8a8', '#ffa060'], l: 4.5, h: 1, w: 'kugel' });
        },
        gesicht: { x: .37, y: .45, ab: 52, augen: 'muede', gr: .95, mund: 'laecheln' }, lachen: { art: 'brumm', h: .9 }, quatsch: ['schnarchen', 'drehen', 'aufblasen'], teilchen: 'zett', satz: 'Der Mondgeist!' });

    // rocket: pointed nose, two fins, a flame for a skirt
    GH.geist('rakete', { name: 'Raketengeist', raum: 'turm', ort: ['rakete', 'zahnraeder'], farbe: '#ff5a6e', w: 222, h: 278,
        male(s) {
            s.form('M70 214C62 240 74 252 82 276C92 262 98 262 111 278C124 262 130 262 140 276C148 252 160 240 152 214Z', { f: ['#fff6b0', '#ffc03c', '#ff7a3a'], l: 4.5, h: .5, e: .3 }); s.form('M92 214C88 234 100 242 111 258C122 242 134 234 130 214Z', { f: ['#ffffff', '#fff0a0'], l: 0, s: 0, e: .5, h: .5 });
            for (const q of [0, 1]) { s.bei(q ? 222 : 0, 0, 0, [q ? -1 : 1, 1], () => s.form('M54 128C16 146 2 188 8 232C24 216 42 210 66 208Z', { f: ['#b0f4ff', '#3fc0e8', '#2a78c8'], l: 5, h: .7 })); }
            s.leib('M111 4C150 40 178 96 170 156C168 180 162 204 156 218H66C60 204 54 180 52 156C44 96 72 40 111 4Z', ['#ffd8d0', '#ff5a6e', '#c82a6a'], { saum: false });
            s.form('M111 4C132 24 150 48 160 74C130 88 92 88 62 74C72 48 90 24 111 4Z', { f: ['#ffffff', '#ffe0d0'], l: 4.5, h: .9, w: 'rolle' }); s.form('M58 204C88 214 134 214 164 204L156 224H66Z', { f: SILBER, m: 'metall', l: 4.5, h: 1 });
            for (const x of [84, 111, 138]) { s.tupf(x, 198, 5, '#ffe9a8', { l: 2.6, h: 1 }); }
        },
        gesicht: { y: .455, ab: 52, augen: 'gross', gr: .80, mund: 'zunge', mundAb: 46 }, lachen: { art: 'quiek', h: 1.1 }, quatsch: ['dehnen', 'flitzen', 'pupsen'], teilchen: 'dampf', satz: 'Der Raketengeist!' });

    // cloud: wide and lumpy, a little umbrella of rain underneath
    GH.geist('wolke', { name: 'Wolkengeist', raum: 'turm', ort: ['wolkenmaschine', 'armillar'], farbe: '#7ab8ff', w: 264, h: 240,
        male(s) {
            for (const [x, y, r] of [[64, 200, 11], [98, 218, 12], [134, 206, 11], [168, 220, 12], [202, 200, 11]]) { s.strich(`M${x} ${y - 34}V${y - 18}`, { f: '#4a80d8', l: 4, a: .6 }); s.form(O.tropfen(x, y, r), { f: ['#e8fbff', '#3fa0f0'], l: 3.6, h: .9, w: 'kugel', g: 1 }); }
            s.leib(L.wolke(264, 200), ['#ffffff', '#7ab8ff', '#4a68e0'], { saum: false });
            s.strich('M44 84C34 74 36 58 50 56M214 60C228 62 232 78 222 88M74 150C66 158 52 154 50 144M196 146C206 150 216 144 216 134', { f: '#4a80e0', l: 6, a: .6 });
            s.form('M176 40C166 18 182 2 198 10L186 34ZM184 42C200 22 222 32 218 48L192 50Z', { f: ['#ff9fc0', '#e8487a'], l: 4, h: .9 }); s.form(O.oval(184, 42, 9), { f: '#ff6f9a', l: 3.4, h: 1, w: 'kugel' });
        },
        gesicht: { y: .37, ab: 64, augen: 'rund', mund: 'o' }, lachen: { art: 'glucks', h: 1.1 }, quatsch: ['niesen', 'blasen', 'hopsen'], teilchen: 'tropfen', satz: 'Der Wolkengeist!' });

    // telescope: lies in the air, three tubes, the big end with one huge eye
    GH.geist('fernrohr', { name: 'Fernrohrgeist', raum: 'turm', ort: ['roboter', 'zahnraeder'], farbe: '#4fe0a8', w: 268, h: 236,
        male(s) {
            s.leib('M10 156C8 130 34 116 58 110L66 158C78 182 60 196 66 214C48 222 44 204 34 204C24 212 14 206 16 190C8 180 10 168 10 156Z', ['#d8ffe8', '#4fe0a8', '#2a94a8']);
            s.leib('M50 108L112 88L132 158L70 178Z', ['#d8ffe8', '#4fe0a8', '#2a94a8'], { saum: false }); s.leib('M108 78C122 74 200 14 218 12C254 40 270 124 250 186C236 194 150 180 136 172C116 146 108 108 108 78Z', ['#e8fff0', '#4fe0a8', '#2a94a8'], { saum: false });
            s.form('M46 104L62 99L82 178L66 184Z', { f: GOLD, l: 4.5, h: 1, g: .8 }); s.form('M102 80L120 74L142 162L124 168Z', { f: GOLD, l: 4.5, h: 1, g: .8 }); s.form(O.oval(188, 86, 55, 57), { f: { k: ['#ffffff', '#d8f8ff'] }, l: 0, h: .9, g: 1, a: .8 }); s.form(O.ring(188, 86, 61, 50), { f: SILBER, m: 'metall', l: 4.5, h: 1 }); for (let i = 0; i < 8; i++) { const a = i * .785 + .39; s.tupf(188 + Math.cos(a) * 55.5, 86 + Math.sin(a) * 55.5, 3, '#6a74b4'); }
        },
        gesicht: { x: .70, y: .365, ab: 40, augen: 'eins', gr: .96, mund: 'schief', mundAb: 78, backen: false }, lachen: { art: 'hoho', h: 1.1 }, quatsch: ['grimasse', 'verbeugen', 'verstecken'], teilchen: 'funke', satz: 'Der Fernrohrgeist!' });
})();
