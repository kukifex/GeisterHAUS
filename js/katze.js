/* GeisterHAUS - katze.js: the house cat. Sits on the floor, looks at what is going on, shows the way, and is the second hand for a child
   playing alone. GH.Katze: x, y; geh(x, y, then); zeig(x, y, sec) = points there; hand(griff) = works a handle of a big ghost. */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, K = GH.klemm, f1 = '#7a68b8', f2 = '#4c3d88', hell = '#d8ccff';
    const g = (id, w, h, ax, ay, male) => GH.gemeinDazu([{ id: 'kat-' + id, w, h, ax, ay, male }]);
    g('koerper', 170, 170, 85, 164, s => {
        s.form('M50 58C26 84 12 116 18 146C22 164 60 166 85 166C110 166 148 164 152 146C158 116 144 84 120 58C106 44 64 44 50 58Z', { f: [f1, f2], m: 'fell', h: .7, w: 'kissen', l: 5 });
        s.form('M66 76C56 104 58 136 70 158H100C112 136 114 104 104 76C94 66 76 66 66 76Z', { f: [hell, '#a898dc'], m: 'fell', h: .85, l: 0, s: .5 });
        for (const x of [56, 114]) { s.form(O.oval(x, 154, 21, 13), { f: [hell, '#b4a4e4'], h: 1, w: 'kugel', l: 4 }); s.strich(`M${x - 5} 150V161M${x + 6} 150V161`, { f: '#5a4a90', l: 2.6 }); }
        s.form('M48 58C66 74 104 74 122 58L126 74C106 92 64 92 44 74Z', { f: ['#ffb04a', '#e8782e'], m: 'stoff', h: 1, l: 4 }); s.form(O.oval(85, 88, 12), { f: { k: ['#fff3b8', '#ffd04a', '#c8842e'] }, h: 1, w: 'kugel', l: 3.5, g: .9 }); s.form(O.stern(85, 89, 8, 5, 4), { f: '#fff8dc', l: 0, s: 0, h: 1 }); });
    g('kopf', 176, 150, 88, 128, s => {
        for (const q of [-1, 1]) { s.bei(88, 0, 0, [q, 1], () => { s.form('M20 46L52 4C62 20 70 44 68 66Z', { f: [f1, f2], m: 'fell', h: .6, l: 5 }); s.form('M34 44L52 20C57 32 60 44 58 54Z', { f: '#ff9fc4', h: .5, l: 0, s: .5 }); }); }
        s.form('M88 30C132 28 162 56 160 88C158 124 122 138 88 138C54 138 18 124 16 88C14 56 44 28 88 30Z', { f: [F.hell(f1, .1), f2], m: 'fell', h: .8, w: 'kissen', l: 5 }); s.form('M88 96C70 92 52 104 56 118C64 134 112 134 120 118C124 104 106 92 88 96Z', { f: [hell, '#b4a4e4'], h: .95, l: 0, s: .6, m: 'fell' });
        for (const x of [70, 88, 106]) { s.strich(`M${x} 38L${88 + (x - 88) * .8} 54`, { f: f2, l: 6 }); } s.form('M78 95H98C98 104 92 108 88 108C84 108 78 104 78 95Z', { f: ['#ffb0cc', '#e8608e'], h: 1, l: 3 }); s.strich('M88 108C88 116 78 120 72 115M88 108C88 116 98 120 104 115', { f: '#3a2a68', l: 4 }); for (const q of [-1, 1]) { for (const y of [0, 9]) { s.strich(`M${88 + q * 34} ${106 + y}L${88 + q * 74} ${100 + y * 2}`, { f: '#e8e0ff', l: 2.4 }); } } });
    g('auge', 52, 56, 26, 28, s => { s.form(O.oval(26, 28, 21, 23), { f: ['#b8fff0', '#3fd0b8'], l: 4, h: .8, w: 'kugel', e: .34 }); });
    g('pupille', 30, 42, 15, 21, s => { s.form(O.oval(15, 21, 9, 16), { f: '#1f1040', l: 0, s: 0, h: .8 }); s.tupf(12, 13, 4.5, '#ffffff', { h: .8, e: .5 }); });
    g('lid', 56, 36, 28, 18, s => s.strich('M8 14C16 28 40 28 48 14', { f: '#2f2060', l: 6.5, h: .8 }));
    g('schwanz', 60, 170, 30, 164, s => { s.form('M18 166C10 120 8 60 16 20C22 0 46 2 46 22C46 60 46 120 42 166Z', { f: { x: [f1, f2] }, m: 'fell', h: .7, w: 'rolle', l: 5 }); s.form('M15 26C22 -2 46 0 46 24C40 34 22 36 15 26Z', { f: [hell, '#b4a4e4'], h: .8, l: 0, s: .6 }); });
    g('pfote', 54, 110, 27, 98, s => { s.form('M12 100V32C10 2 46 2 44 32V100C40 110 16 110 12 100Z', { f: [f1, f2], m: 'fell', h: .8, w: 'rolle', l: 5 }); s.form(O.oval(28, 24, 18, 17), { f: [hell, '#b4a4e4'], h: 1, w: 'kugel', l: 4 }); s.strich('M22 14V26M33 14V26', { f: '#5a4a90', l: 2.6 }); });

    class Katze {
        constructor() { this.x = 0; this.y = 940; this.sp = null; this.hy = 0; this.q = 0; this.qv = 0; this.blick = [0, 0]; this.blinz = 2; this.zeigT = 0; this.rot = 0; this.pf = 0; this.weh = 0; this.schlaf = 0; this.t = GH.zufall() * 9; this.weg = []; this.kopf = 0; this.redT = 0; }
        ton(n, o) { GH.ton && GH.ton.spiel(n, Object.assign({ pan: K(this.x / 700, -1, 1) }, o)); }
        get z() { return GH.tiefe(this.y) + .02; }
        // hops there in a few bounds
        geh(x, y, dann) { this.weg = []; const n = Math.max(1, Math.round(GH.abstand(this.x, this.y, x, y) / 190)), x0 = this.x, y0 = this.y; for (let i = 1; i <= n; i++) { this.weg.push({ x: x0 + (x - x0) * i / n, y: y0 + (y - y0) * i / n, dann: i === n ? dann : null }); } this.schlaf = 0; }
        zeig(x, y, s) { this.ziel = { x, y }; this.zeigT = s || 3; this.schlaf = 0; }
        tipp() { this.schlaf = 0; this.qv += 5; this.redT = .6; this.ton(GH.zufall() < .6 ? 'miau' : 'schnurr'); GH.teilchen.neu('herz', 3, { x: this.x, y: this.y - 190 }); }
        trifft(x, y) { return Math.abs(x - this.x) < 88 && y < this.y + 24 && y > this.y - 250; }
        takt(dt) {
            this.t += dt; this.qv += (-this.q * 240 - this.qv * 8) * dt; this.q += this.qv * dt; this.redT -= dt;
            if (!this.sp && this.weg.length) { const w = this.weg.shift(); this.sp = { x0: this.x, y0: this.y, x1: w.x, y1: w.y, t: 0, dann: w.dann }; this.qv -= 2.4; }
            if (this.sp) { const s = this.sp; s.t += dt / .34; const k = Math.min(1, s.t); this.x = GH.misch(s.x0, s.x1, k); this.y = GH.misch(s.y0, s.y1, k); this.hy = -Math.sin(k * Math.PI) * 84; this.rot = GH.nah(this.rot, K((s.x1 - s.x0) * .0016, -.24, .24) * Math.cos(k * 3.1), 12, dt); if (k >= 1) { this.sp = null; this.hy = 0; this.qv += 3.6; this.ton('trippel', { v: .25, h: 1.3 }); if (s.dann) { s.dann(); } } } else { this.rot = GH.nah(this.rot, 0, 9, dt); }
            this.zeigT -= dt; let b; if (this.zeigT > 0 && this.ziel) { const e = GH.abstand(this.x, this.y - 170, this.ziel.x, this.ziel.y) || 1; b = [(this.ziel.x - this.x) / e, (this.ziel.y - this.y + 170) / e]; } else { b = GH.blickziel(this.x, this.y - 170); }
            this.blick[0] = GH.nah(this.blick[0], b[0], 7, dt); this.blick[1] = GH.nah(this.blick[1], b[1], 7, dt); this.pf = GH.nah(this.pf, this.zeigT > 0 || this.arbeit ? 1 : 0, 9, dt); this.blinz -= dt; if (this.blinz < -.15) { this.blinz = GH.von(1.5, 5); }
            this.kopf = GH.nah(this.kopf, this.schlaf > 0 ? 1 : 0, 2, dt);
        }
        zeichne(b, ox, zusatz) {
            const G = GH.gemein.b, x = this.x + (ox || 0), y = this.y + this.hy, z = this.z + (zusatz || 0), at = Math.sin(this.t * 1.8) * .012, sx = 1 + this.q * .3, sy = 1 - this.q * .3 + at, c = Math.cos(this.rot), s = Math.sin(this.rot), p = (dx, dy) => [x + dx * sx * c - dy * sy * s, y + dx * sx * s + dy * sy * c], o = (dz, m) => Object.assign({ rot: this.rot, sx, sy, z: z + dz, dick: .10 }, m);
            b.bild('vorn', G.schatten, x, this.y - 2, { sx: .95 + this.hy * .002, sy: .8, a: .6 + this.hy * .003 });
            const w = p(56, -14), st = GH.zeit * 2.2; b.netz('welt', G['kat-schwanz'], 2, 8, (u, v, q) => { const k = 1 - v, e = k * k; q[0] = w[0] + (u - .5) * 60 * sx + Math.sin(st + k * 2.6) * 30 * e + 44 * k * Math.sin(k * 1.8); q[1] = w[1] - k * 150 * sy + Math.abs(Math.sin(st * .5)) * 12 * e; }, o(-.01));
            b.bild('welt', G['kat-koerper'], x, y, o(0));
            if (this.pf > .02) { const r = this.arbeit ? Math.sin(GH.zeit * 14) * .5 : 0, a = Math.atan2(this.blick[1], this.blick[0]) + Math.PI / 2, q = p(this.blick[0] > 0 ? 34 : -34, -88); b.bild('welt', G['kat-pfote'], q[0], q[1], o(.08, { rot: a * this.pf + r, sy: .35 + .85 * this.pf, a: Math.min(1, this.pf * 3) })); }
            const kr = this.rot + this.blick[0] * .10 + this.kopf * .25, kp = p(this.blick[0] * 9, -108 + this.kopf * 26 + this.blick[1] * 5), cc = Math.cos(kr), ss = Math.sin(kr), k = (dx, dy) => [kp[0] + dx * sx * cc - dy * sy * ss, kp[1] + dx * sx * ss + dy * sy * cc], ko = (dz, m) => Object.assign({ rot: kr, sx, sy, z: z + dz, dick: .10 }, m);
            b.bild('welt', G['kat-kopf'], kp[0], kp[1], ko(.05)); const zu = this.blinz < 0 || this.schlaf > 0;
            for (const e of [-1, 1]) { const q = k(e * 33, -56); if (zu) { b.bild('welt', G['kat-lid'], q[0], q[1], ko(.09, { dick: .05 })); } else { b.bild('welt', G['kat-auge'], q[0], q[1], ko(.08, { dick: .05 })); const r = k(e * 33 + this.blick[0] * 7, -56 + this.blick[1] * 7); b.bild('welt', G['kat-pupille'], r[0], r[1], ko(.10, { dick: .04, sx: sx * (this.redT > 0 ? 1.3 : 1) })); } }
        }
    }
    GH.Katze = Katze;
})();
