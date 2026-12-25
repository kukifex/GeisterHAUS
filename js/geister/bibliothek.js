/* GeisterHAUS - the five ghosts of the library. */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, L = GH.leib, GOLD = ['#ffe89a', '#f0b040', '#b06a2e'];

    // bookworm: fat rings, standing in an open book
    GH.geist('buecherwurm', { name: 'Bücherwurm-Gespenst', raum: 'bibliothek', ort: ['regaloben', 'stapel'], farbe: '#8fe83c', w: 250, h: 270,
        male(s) {
            for (const [q, f] of [[-1, '#ff7f5a'], [1, '#ff7f5a']]) { s.strich(`M${112 + q * 26} 34C${112 + q * 28} 12 ${112 + q * 44} 12 ${112 + q * 46} 4`, { f: '#3a7a1e', l: 11 }); s.strich(`M${112 + q * 26} 34C${112 + q * 28} 12 ${112 + q * 44} 12 ${112 + q * 46} 4`, { f: '#d0ff8a', l: 6, h: .8 }); s.form(O.oval(112 + q * 48, 10, 10), { f, l: 3.6, h: 1, w: 'kugel' }); }
            s.leib('M112 22C160 18 188 52 184 92C182 116 172 126 176 142C184 150 212 144 232 160C240 170 238 178 228 184C200 178 186 192 188 212C186 232 160 238 128 236C84 238 52 226 54 196C56 178 66 172 58 158C48 146 58 132 52 116C32 74 58 22 112 22Z', ['#f4ffb8', '#8fe83c', '#2fa85a']);
            for (const d of ['M54 130C84 146 142 146 174 130', 'M62 160C92 174 146 174 184 158', 'M56 190C92 204 150 204 188 192']) { s.strich(d, { f: '#3f9a3a', l: 5, a: .55 }); }
            s.form('M4 212C40 196 90 200 122 220C154 200 204 196 242 212L248 258C206 244 158 248 124 268C90 248 42 244 0 258Z', { f: ['#c83a5a', '#8a1e48'], m: 'leder', l: 5, h: .9 }); s.form('M14 208C46 194 92 198 122 216C152 198 200 194 232 208L236 246C200 234 156 238 123 256C92 238 48 234 12 246Z', { f: ['#fffaf0', '#f0dcc8'], m: 'papier', l: 4, h: 1 }); s.strich('M122 218V254', { f: '#c0a0b0', l: 4 }); for (const y of [218, 228]) { s.strich(`M28 ${y}C56 ${y - 6} 88 ${y - 2} 108 ${y + 8}M138 ${y + 8}C158 ${y - 2} 190 ${y - 6} 218 ${y}`, { f: '#b098c0', l: 3 }); }
        },
        gesicht: { x: .47, y: .29, ab: 54, augen: 'gross', gr: .84, mund: 'zahn' }, lachen: { art: 'keck', h: 1.1 }, quatsch: ['dehnen', 'ruelpsen', 'verstecken'], teilchen: 'seite', satz: 'Das Bücherwurm-Gespenst!' });

    // ink: a fat drop with a quill in its curl and little blots around
    GH.geist('tinte', { name: 'Tintengeist', raum: 'bibliothek', ort: ['regalunten', 'karte'], farbe: '#4a6cff', w: 248, h: 272,
        male(s) {
            s.form('M158 88C164 52 190 18 240 4C246 48 222 86 178 106L172 98L166 100Z', { f: ['#fffaf0', '#ffb0c8', '#ff6f9a'], m: 'fell', wind: -.8, l: 4.5, h: .8 }); s.strich('M236 10C206 34 180 66 164 104', { f: '#a83a6a', l: 4 });
            s.leib('M108 4C120 44 206 92 204 168C204 206 184 226 170 228C166 246 158 264 146 262C136 260 138 242 128 238C118 246 110 256 102 248C96 240 92 232 82 234C76 240 72 252 62 248C54 242 58 230 48 222C24 208 14 188 14 162C16 92 98 52 108 4Z', ['#c8dcff', '#4a6cff', '#2a2fc0']);
            for (const [x, y, r] of [[24, 74, 13], [48, 46, 8], [220, 214, 14], [232, 184, 8], [14, 232, 10]]) { s.form(O.oval(x, y, r, r * .9), { f: { k: ['#d0e0ff', '#5a7cff', '#2a38c0'] }, l: 3.6, h: .9, w: 'kugel', g: .9 }); }
            s.form('M58 116C44 136 38 160 44 184C58 176 66 136 72 118Z', { f: '#ffffff', l: 0, s: 0, a: .5 });
        },
        gesicht: { x: .45, y: .58, ab: 60, augen: 'rund', mund: 'grins' }, lachen: { art: 'blubb', h: .9 }, quatsch: ['zerfliessen', 'jonglieren', 'platt'], teilchen: 'tropfen', satz: 'Der Tintengeist!' });

    // glasses: two huge round lenses, wider than the ghost itself
    GH.geist('brille', { name: 'Brillengeist', raum: 'bibliothek', ort: ['sessel', 'eule'], farbe: '#2fe6d8', w: 262, h: 234,
        male(s) {
            s.bei(46, 6, 0, 1, () => s.leib(L.klassisch(170, 224), ['#d8fff8', '#2fe6d8', '#2a94c8']));
            s.strich('M108 22C104 4 122 -2 128 10M128 20C132 2 152 4 146 18', { f: '#1f8a9a', l: 7, h: .8 });
            for (const q of [-1, 1]) { s.strich(`M${131 + q * 98} 84C${131 + q * 122} 78 ${131 + q * 126} 100 ${131 + q * 118} 116`, { f: '#7a1a3a', l: 14 }); s.strich(`M${131 + q * 98} 84C${131 + q * 122} 78 ${131 + q * 126} 100 ${131 + q * 118} 116`, { f: '#ff6f7a', l: 8, h: 1 }); s.form(O.oval(131 + q * 50, 90, 48), { f: { k: ['#ffffff', '#e0fbff', '#a8e4f0'] }, l: 0, h: .8, g: 1, a: .75 }); s.form(O.ring(131 + q * 50, 90, 53, 41), { f: ['#ff9f9f', '#ff4f6a', '#c82a5a'], l: 4.5, h: 1, g: .8 }); s.strich(`M${131 + q * 50 - 28} 72C${131 + q * 50 - 24} 62 ${131 + q * 50 - 16} 58 ${131 + q * 50 - 8} 56`, { f: '#ffffff', l: 5 }); }
            s.strich('M80 160C100 172 160 172 184 160', { f: '#ffffff', l: 6, a: .5 });
        },
        gesicht: { y: .385, ab: 100, augen: 'gross', gr: .90, mund: 'laecheln', mundAb: 64, backen: false }, lachen: { art: 'hihi', h: .9 }, quatsch: ['grimasse', 'bibbern', 'verdoppeln'], teilchen: 'funke', satz: 'Der Brillengeist!' });

    // bookmark: a long ribbon with swallowtail and a tassel on top
    GH.geist('lesezeichen', { name: 'Lesezeichengeist', raum: 'bibliothek', ort: ['globus', 'kamin'], farbe: '#ff4a5c', w: 156, h: 278,
        male(s) {
            s.strich('M78 50C78 34 60 30 62 16C66 4 88 6 84 20C80 30 78 34 78 48', { f: '#8a4a1e', l: 11 }); s.strich('M78 50C78 34 60 30 62 16C66 4 88 6 84 20C80 30 78 34 78 48', { f: '#ffd45a', l: 6, h: .9 });
            s.strich('M84 18C112 10 126 24 128 40', { f: '#ffd45a', l: 5, h: .9 }); s.form('M116 40H140L148 78H108Z', { f: ['#ffe89a', '#f0a83c'], m: 'stoff', l: 4, h: .9 }); s.strich('M120 50L116 76M128 50V77M136 50L140 76', { f: '#b86a2e', l: 3 });
            s.leib('M34 44C60 38 98 38 122 44C128 90 118 130 124 170C126 206 122 240 128 268C110 262 94 248 78 228C62 248 46 262 28 268C34 240 28 206 32 170C36 130 28 90 34 44Z', ['#ffc0b8', '#ff4a5c', '#b81e58'], { saum: false });
            s.form(O.ring(78, 54, 9, 5), { f: GOLD, l: 2.6, h: 1 }); s.strich('M44 60C40 100 48 140 44 180C46 206 42 226 44 244M112 60C118 100 108 140 114 180C112 206 116 226 112 244', { f: '#ffd45a', l: 5, h: .9 });
            for (const y of [180, 206]) { s.form(O.stern(78, y, 12, 5, 5.5), { f: '#ffe08a', l: 3, h: 1 }); }
        },
        gesicht: { y: .37, ab: 46, augen: 'schlitz', gr: .86, mund: 'schief' }, lachen: { art: 'glucks', h: 1.2 }, quatsch: ['flitzen', 'tanzen', 'winken'], teilchen: 'konfetti', satz: 'Der Lesezeichengeist!' });

    // hush: bun with knitting needles, a finger at its lips
    GH.geist('pssst', { name: 'Pssst-Geist', raum: 'bibliothek', ort: ['papierkorb', 'teekanne'], farbe: '#b46cff', w: 232, h: 272,
        male(s) {
            s.stab('M66 8L170 56', { f: '#ffd45a', l: 8 }); s.stab('M166 8L62 56', { f: '#ffd45a', l: 8 }); for (const x of [62, 170]) { s.form(O.oval(x, 9, 9), { f: '#ff6f9a', l: 3.4, h: 1, w: 'kugel' }); }
            s.form(O.oval(116, 34, 36, 30), { f: { k: ['#ffffff', '#d8ccf0', '#a894d0'] }, m: 'fell', l: 4.5, h: .9, w: 'kugel' }); s.strich('M116 34C106 30 112 18 124 24C138 34 118 54 100 44', { f: '#8a74b8', l: 4 });
            s.bei(12, 46, 0, 1, () => s.leib(L.glocke(208, 222), ['#ecd8ff', '#b46cff', '#6a38c8']));
            s.form('M66 74C84 48 148 48 166 74C150 64 134 62 116 72C98 62 82 64 66 74Z', { f: ['#ffffff', '#c8b8e4'], m: 'fell', l: 4, h: .9 });
            s.form('M36 222C60 206 90 214 104 222L98 238C76 232 54 236 34 240Z', { f: ['#8fe8d8', '#3fa8b8'], m: 'stoff', l: 3.6, h: .85 }); s.form('M196 222C172 206 142 214 128 222L134 238C156 232 178 236 198 240Z', { f: ['#8fe8d8', '#3fa8b8'], m: 'stoff', l: 3.6, h: .85 });
            // hand with the raised finger, just below the mouth
            s.form('M104 172C104 160 122 160 122 172V190C134 186 146 194 146 206C146 222 134 230 118 230C102 230 92 220 94 204C94 196 98 192 104 190Z', { f: ['#fff0ff', '#cfa8ff'], l: 4.5, h: 1, w: 'kissen' }); s.strich('M106 206C112 210 124 210 130 204M108 216C114 220 124 220 130 214', { f: '#8a5ac8', l: 3 });
        },
        gesicht: { x: .49, y: .43, ab: 54, augen: 'rund', gr: .95, mund: 'kuss', mundAb: 40 }, lachen: { art: 'brumm', h: 1.4 }, quatsch: ['schnarchen', 'pupsen', 'verbeugen'], teilchen: 'zett', satz: 'Der Pssst-Geist!' });
})();
