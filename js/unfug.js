/* GeisterHAUS - unfug.js: what ghosts do to the house. Every hidden ghost bewitches some things of the room; putting them right (one tap) sets free a
   glowing blob of its slime, the last one flies to the hiding place. Lantern light shows the prints the ghost has left on the way there.
   How hard: GH.koennen() 0..1 = chosen step (1-3 stars on the start picture) plus what worked well lately. */
(function () {
    'use strict';
    const GH = window.GH, K = GH.klemm, O = GH.form, F = GH.farbe;
    const ton = (n, x, o) => { if (GH.ton) { GH.ton.spiel(n, Object.assign({ pan: K((x || 0) / 700, -1, 1) }, o)); } };

    // ---------- how much the children can do ----------
    const BEREICH = { 1: [0, .34], 2: [.36, .66], 3: [.70, 1] };
    GH.knobel = () => K(GH.einst.knobel || 1, 1, 3);
    GH.koennen = () => { const [a, b] = BEREICH[GH.knobel()], u = (GH.stand.uebung || {})[GH.knobel()] || 0; return a + (b - a) * u; };
    // after every ghost: few mistakes = a bit harder, help needed = a bit easier - always inside the chosen step
    GH.gelernt = (fehler, hilfe) => { const u = GH.stand.uebung = GH.stand.uebung || {}, s = GH.knobel(); u[s] = K((u[s] || 0) + (hilfe ? -.22 : fehler === 0 ? .20 : fehler < 3 ? .08 : -.08), 0, 1); };

    // ---------- silly things ghosts put on furniture ----------
    const g = (id, w, h, male) => GH.gemeinDazu([{ id: 'u-' + id, w, h, ax: w / 2, ay: h / 2, mitte: true, male }]);
    g('bart', 170, 80, s => s.form('M0 -8C-26 -34 -62 -18 -78 12C-52 4 -30 24 0 8C30 24 52 4 78 12C62 -18 26 -34 0 -8Z', { f: ['#7a4a3a', '#3a2030'], m: 'fell', h: .8, l: 5 }));
    g('nase', 190, 120, s => { for (const q of [-1, 1]) { s.form(O.oval(q * 48, -14, 36, 33), { f: 'rgba(190,235,255,.55)', l: 0, h: .5, g: 1 }); s.form(O.ring(q * 48, -14, 40, 31), { f: '#4a2f78', l: 3, h: .8 }); s.form(O.oval(q * 48, -12, 17, 19), { f: '#ffffff', l: 3, h: .7 }); s.tupf(q * 48 + 4, -8, 8, '#2a1450', { h: .8 }); } s.strich('M-12 -18C-6 -26 6 -26 12 -18', { f: '#4a2f78', l: 7 }); s.form(O.oval(0, 22, 27, 26), { f: { k: ['#ffb0a0', '#ff4f4f', '#b8283f'] }, w: 'kugel', l: 5, h: 1, g: .8 }); });
    g('hose', 170, 110, s => { s.form('M-72 -40H72L64 34L18 40L0 4L-18 40L-64 34Z', { f: ['#ffffff', '#dcd8ff'], m: 'stoff', l: 5, h: .7 }); for (const [x, y] of [[-46, -8], [-20, -20], [22, -14], [48, 4], [-34, 18], [38, -28]]) { s.form(O.herz(x, y, 9), { f: '#ff5f8a', l: 0, h: .8 }); } s.strich('M-72 -33H72', { f: '#ff8fb0', l: 9, h: .9 }); });
    g('huetchen', 110, 130, s => { s.form('M-42 50L4 -56L44 46C16 58 -18 60 -42 50Z', { f: ['#ffd35c', '#ff8a4a'], l: 5, h: .8, w: 'rolle' }); for (const [x, y, f] of [[-12, 20, '#5ce0c6'], [16, 30, '#ff6fae'], [4, -8, '#8aa4ff'], [-22, 42, '#ff6fae']]) { s.tupf(x, y, 8, f, { l: 2.5, h: .95 }); } s.tupf(4, -56, 13, '#ff6fae', { l: 4, w: 'kugel', h: 1 }); });
    g('patsch', 80, 92, s => { const c = s.c; c.fillStyle = '#ffffff'; for (const [x, y, a, b2, r] of [[0, 14, 22, 25, 0], [-23, -4, 8, 15, -.6], [-9, -22, 8, 17, -.15], [9, -22, 8, 17, .15], [24, -2, 8, 14, .7]]) { c.beginPath(); c.ellipse(x, y, a, b2, r, 0, 7); c.fill(); } });
    g('zauberhut', 190, 180, s => { s.form('M-54 64C-62 10 -54 -40 -46 -62H46C54 -40 62 10 54 64Z', { f: { x: ['#7a5ad0', '#4a34a0', '#2f2070'] }, m: 'samt', w: 'rolle', l: 6, h: .9 }); s.form('M-56 34C-20 46 20 46 56 34L58 60C20 74 -20 74 -58 60Z', { f: '#ff8f5a', l: 4, h: 1 }); s.form(O.stern(0, -8, 21, 5, 10), { f: '#ffe08a', l: 4, h: 1 }); s.form('M-88 66C-60 48 60 48 88 66C76 88 -76 88 -88 66Z', { f: ['#6a4fc0', '#33207a'], m: 'samt', l: 6, h: 1 }); });
    g('gedanke', 300, 250, s => { for (const [x, y, a, b2] of [[-62, 14, 70, 62], [0, -36, 84, 66], [66, 8, 70, 64], [2, 40, 90, 58]]) { s.form(O.oval(x, y, a, b2), { f: '#fffdf4', l: 0, h: .5 }); } s.c.globalCompositeOperation = 'destination-over'; for (const [x, y, a, b2] of [[-62, 14, 75, 67], [0, -36, 89, 71], [66, 8, 75, 69], [2, 40, 95, 63]]) { s.form(O.oval(x, y, a, b2), { f: '#4a3480', l: 0, s: 0, h: .4 }); } s.c.globalCompositeOperation = 'source-over'; });
    g('korb', 260, 230, s => { s.stab('M-86 -20C-90 -110 90 -110 86 -20', { f: '#c88a4a', l: 17 }); s.form('M-108 -26H108C104 40 90 88 72 100H-72C-90 88 -104 40 -108 -26Z', { f: '#e0a860', m: 'korb', l: 6, h: .7, w: 'rolle' }); s.form('M-118 -40C-60 -58 60 -58 118 -40C120 -14 60 -6 0 -6C-60 -6 -120 -14 -118 -40Z', { f: ['#ffd98a', '#c8803e'], l: 6, h: 1 }); s.form(O.oval(0, -28, 92, 13), { f: '#4a2f5a', l: 4, h: .3 }); s.form(O.herz(0, 48, 24), { f: '#ff6f9a', l: 5, h: 1 }); });

    // ---------- the pranks: each frame they set the wanted place of the thing ----------
    // h = d.hex, t = seconds since bewitched, s = +-1
    const STREICHE = {
        schwebt: (h, d, t, s) => { h.y = -Math.min(d.my - 200, 90 + d.def.h * .15) + Math.sin(t * 1.8) * 16; h.rot = Math.sin(t * 1.3) * .16 * s; h.x = Math.sin(t * .9) * 14; },
        kopf: (h, d, t, s) => { h.rot = Math.PI + Math.sin(t * 2) * .06; h.y = -14; void s; },
        riesig: (h, d, t) => { h.k = Math.min(1.55, 330 / Math.max(d.def.w, d.def.h) + .25) + Math.sin(t * 3) * .05; if (h.k < 1.25) { h.k = 1.25 + Math.sin(t * 3) * .05; } },
        winzig: (h, d, t) => { h.k = Math.max(.42, 74 / Math.max(d.def.w, d.def.h)) + Math.sin(t * 4) * .03; h.y = d.def.h * .2; },
        kreist: (h, d, t, s) => { h.x = Math.cos(t * 1.9 * s) * 46; h.y = -50 + Math.sin(t * 1.9 * s) * 34; h.rot = Math.sin(t * 1.9) * .2; },
        zappelt: (h, d, t) => { h.rot = Math.sin(t * 17) * .09; h.y = -Math.abs(Math.sin(t * 6)) * 24; },
        liegt: (h, d, t, s) => { h.rot = s * (1.35 + Math.sin(t * 2.2) * .07); h.y = d.def.h * .12; },
        wandert: (h, d, t, s) => { h.x = Math.sin(t * 1.1 * s) * 78; h.y = -Math.abs(Math.sin(t * 5)) * 26; h.rot = Math.sin(t * 5) * .1; },
        bunt: (h, d, t) => { h.k = 1 + Math.sin(t * 2.4) * .04; h.stark = 1; }, bart: h => { h.deko = 'bart'; }, nase: h => { h.deko = 'nase'; }, hose: h => { h.deko = 'hose'; }, huetchen: h => { h.deko = 'huetchen'; }, tausch: () => { /* places are set at the start */ }
    };
    const LEICHT = ['schwebt', 'kopf', 'riesig', 'kreist', 'zappelt', 'nase', 'liegt'], ALLE = Object.keys(STREICHE);

    // one ghost's mischief in a room
    class Unfug {
        constructor(gast, sz) {
            this.gast = gast; this.sz = sz; this.farbe = gast.g.farbe; this.t = 0; this.liste = []; this.blobs = []; this.k = GH.koennen(); this.neuT = GH.von(6, 9); const n = Math.round(GH.misch(3, 5, this.k)) - (sz.gaeste.length ? 1 : 0), frei = GH.mische(sz.raum.dinge.filter(d => d.def.tu && d !== gast.ding && !d.hex && !sz.gaeste.some(q => q.ding === d) && !d.def.weh && Math.max(d.def.w, d.def.h) < 420 && d.def.h > 60));
            for (const d of frei) { if (this.liste.length >= Math.max(2, n)) { break; } if (d.hex) { continue; } if (this.liste.some(q => GH.abstand(q.mx, q.my, d.mx, d.my) < 150)) { continue; } this.verhexe(d, true); } this.spuren();
        }
        verhexe(d, still) {
            const kleb = Math.max(d.def.w, d.def.h); let art = GH.eins(this.k < .3 ? LEICHT : ALLE); if (art === 'riesig' && kleb > 250 || art === 'liegt' && d.def.h < d.def.w) { art = 'kopf'; } if (art === 'winzig' && kleb < 130) { art = 'riesig'; }
            const h = d.hex = { x: 0, y: 0, rot: 0, k: 1, art, t: GH.von(0, 5), s: GH.zufall() < .5 ? -1 : 1, gast: this.gast };
            if (art === 'tausch') { const p = GH.eins(this.sz.raum.dinge.filter(q => q.def.tu && q !== d && !q.hex && q !== this.gast.ding && !this.sz.gaeste.some(g2 => g2.ding === q) && !q.def.weh && Math.abs(q.def.h - d.def.h) < 90 && GH.abstand(q.mx, q.my, d.mx, d.my) > 220)); if (!p) { h.art = 'nase'; } else { h.x = p.mx - d.mx; h.y = p.my - d.my; h.partner = p; p.hex = { x: -h.x, y: -h.y, rot: 0, k: 1, art, t: 0, s: 1, gast: this.gast, partner: d, zweiter: true }; } }
            const st = GH.misch(.55, .10, this.k); h.ton = this.farbe.map(v => 1 + (v * 1.25 - 1) * (art === 'bunt' ? .85 : st)); this.liste.push(d); if (!still) { ton('zauber', d.mx, { v: .5 }); GH.teilchen.neu('stern', 8, { x: d.mx, y: d.my, farbe: this.farbe }); d.quetsch(1); }
        }
        // prints lead from the things to the hiding place; only lantern light shows them
        spuren() { this.weg = []; const g = this.gast.ding, von = this.liste[0]; if (!von) { return; } const x0 = von.mx, y0 = Math.min(900, von.my + von.def.h * .3), x1 = g.mx, y1 = Math.min(900, g.my + g.def.h * .25), n = Math.max(4, Math.round(GH.abstand(x0, y0, x1, y1) / 88)), a = Math.atan2(y1 - y0, x1 - x0); for (let i = 1; i <= n; i++) { const u = i / (n + .4), q = i % 2 ? 1 : -1; this.weg.push({ x: GH.misch(x0, x1, u) - Math.sin(a) * 26 * q, y: GH.misch(y0, y1, u) + Math.cos(a) * 26 * q - Math.sin(u * Math.PI) * 40, rot: a + Math.PI / 2 + q * .2, q, a: 0 }); } }
        takt(dt) {
            this.t += dt; for (const d of this.liste) { const h = d.hex; if (!h) { continue; } h.t += dt; (STREICHE[h.art] || STREICHE.zappelt)(h, d, h.t, h.s); if (h.art !== 'tausch') { h.x = K(d.mx + h.x, Math.min(d.mx, -560), Math.max(d.mx, 560)) - d.mx; h.y = K(d.my + h.y, Math.min(d.my, 100), Math.max(d.my, 940)) - d.my; } if (GH.zufall() < dt * GH.misch(1.6, .25, this.k)) { GH.teilchen.neu('funke', 1, { x: d.cx, y: d.cy, breit: d.def.w * .3, hoch: d.def.h * .3, farbe: this.farbe }); } }
            for (const p of this.weg) { let l = 0; for (const x of GH.laternen.l) { l = Math.max(l, x.k * K(1.35 - GH.abstand(x.x, x.y - 40, p.x, p.y) / 230, 0, 1)); } p.a = GH.nah(p.a, l, l > p.a ? 6 : .8, dt); }
            for (let i = this.blobs.length - 1; i >= 0; i--) { const q = this.blobs[i]; q.t += dt / q.d; if (GH.zufall() < .7) { const [x, y] = this.ort(q); GH.teilchen.neu('funke', 1, { x, y, streu: .25, farbe: this.farbe }); } if (q.t >= 1) { this.blobs.splice(i, 1); this.gast.getroffen(this.liste.length === 0); } }
            // while the children are busy elsewhere the ghost adds another prank now and then
            this.neuT -= dt; if (this.neuT < 0 && this.liste.length && this.liste.length < 3 + this.k * 2 && this.k > .2 && !this.extra) { this.extra = true; const f = this.sz.raum.dinge.filter(d => d.def.tu && !d.hex && d !== this.gast.ding && !d.def.weh && Math.max(d.def.w, d.def.h) < 330 && !this.sz.gaeste.some(q => q.ding === d)); if (f.length) { this.gast.g.kicher(.6); this.verhexe(GH.eins(f)); } }
        }
        ort(q) { const k = GH.weich(q.t); return [GH.misch(q.x, this.gast.vx, k) + Math.sin(k * Math.PI) * q.b, GH.misch(q.y, this.gast.vy, k) - Math.sin(k * Math.PI) * 150]; }
        // a tap on a bewitched thing puts it right -> true
        heile(d, still) {
            const h = d.hex; if (!h || h.gast !== this.gast) { return false; } if (h.zweiter) { return this.heile(h.partner, still); } d.hex = null; if (h.partner) { h.partner.hex = null; h.partner.quetsch(1.2); GH.teilchen.neu('stern', 5, { x: h.partner.cx, y: h.partner.cy }); } this.liste = this.liste.filter(q => q !== d); d.quetsch(1.4); d.wackel(.8);
            GH.teilchen.neu('stern', 9, { x: d.cx, y: d.cy, farbe: this.farbe }); if (h.deko) { GH.teilchen.neu('konfetti', 6, { x: d.cx, y: d.cy }); } ton(GH.eins(['plopp', 'boing', 'zauber']), d.mx, { h: 1 + (3 - this.liste.length) * .12 });
            if (!still) { d.tu(); this.blobs.push({ x: d.cx, y: d.cy, t: 0, d: this.liste.length ? .95 : 1.25, b: GH.von(-120, 120) }); this.sz.fortschritt(); } return true;
        }
        // the ghost has been found: everything jumps back by itself, one after the other
        ende() { this.liste.slice().forEach((d, i) => { d.nachher(.12 + i * .16, () => this.heile(d, true)); }); this.aus = true; }
        weg_() { for (const d of this.liste) { if (d.hex && d.hex.partner) { d.hex.partner.hex = null; } d.hex = null; } this.liste = []; }
        zeichne(b) {
            const G = GH.gemein.b, s = GH.misch(.62, .06, this.k); for (const d of this.liste) { const h = d.hex; if (!h) { continue; } b.bild('glanz', G.halo, d.cx, d.cy, { sx: d.def.w * d.hk / 150, sy: d.def.h * d.hk / 150, a: s * (.7 + .3 * Math.sin(GH.zeit * 3 + d.t0)), ton: this.farbe }); if (h.deko) { const k = K(d.def.w / 190, .55, 1.25) * d.hk, oben = h.deko === 'huetchen' ? -.52 : h.deko === 'hose' ? -.40 : -.10; b.bild('welt', G['u-' + h.deko], d.cx, d.cy + d.def.h * oben, { sx: k, sy: k, z: Math.min(.8, d.z + .34), dick: .1, rot: Math.sin(GH.zeit * 2 + d.t0) * .07 }); } }
            for (const p of this.weg) { if (p.a > .02 && !this.aus) { b.bild('glanz', G['u-patsch'], p.x, p.y, { rot: p.rot, sx: .62 * p.q, sy: .62, a: p.a * .85, ton: this.farbe }); } }
            for (const q of this.blobs) { const [x, y] = this.ort(q); b.bild('glanz', G.halo, x, y, { sx: .55, sy: .55, a: .9, ton: this.farbe }); b.bild('glanz', GH.gemein.teil('stern', 0), x, y, { sx: 1.2, sy: 1.2, rot: q.t * 8, ton: this.farbe }); b.licht(x, y, .6, 240, this.farbe, .9, false); }
        }
    }
    GH.Unfug = Unfug; GH.STREICHE = STREICHE; void F;
})();
