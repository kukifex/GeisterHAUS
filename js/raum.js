/* GeisterHAUS - raum.js: rooms and the things in them.

   GH.raum('kueche', {
       name: 'Küche', satz: 'Das ist die Küche.',                      spoken on entering
       stimmung: { oben, unten, mond, mondR, nebel },                   optional: differences to the standard night
       lampen: [{ x, y, z, r, farbe: [r,g,b], st, flacker }],           fixed lamps (max. 3)
       fenster: [{ x, y, w, h, strahl: 1 }],                            where the weather is seen; strahl = moonbeam to the right (-1 left)
       hinten(s, B) { },                                                back wall and floor. Origin = middle of the top edge; paint from -B to B, 0 to 1000
       dinge: [ ... ]
   })
   Thing:
       { id, x, y, w, h, ax, ay,      x, y = place of the anchor in the room, ax, ay = anchor in the drawing (default: bottom middle)
         z, dick,                     z = distance from the back wall 0..1, dick = own thickness (height of the drawing x dick)
         male(s, w, h) { },           drawing, origin = top left corner
         teile: [{ id, x, y, w, h, ax, ay, z, male, unter, a, weh, schaut }],     moving parts; x, y = place of the part's anchor in the drawing of
                                      the thing; z = extra distance; unter = painted before the thing; a = opacity at rest
         tu(d) { },                   what it does when touched (MUST do something visible and audible)
         immer(d, dt, t) { },         every frame (pendulum, flame ...)
         versteck: 'hinter' | 'in' | 'unter' | 'ueber' | false,           where a ghost can hide (default 'hinter'), vx, vy = shift of the hiding place
         weh: 12,                     cloth: waves by itself and in the draught of passing fingers (fixed at the top; wehU: 1 = fixed at the bottom)
         schaut: 7 }                  (parts) follows the nearest light by up to 7 units
   In tu(d) / immer(d):
       d.wackel(k) d.huepf(k) d.quetsch(k)                              shake, jump, squash (springy, can be repeated at once)
       d.nach(part | null, { rot, dx, dy, sx, sy, a, leucht }, sec, 'weich' | 'feder' | 'linear', fn)   move there
       d.auf(part, { rot ... }, sec, stay)                              open; closes by itself after stay seconds (5); true = it opens now
       d.nachher(sec, fn)   d.ton(name, { h, v })                       sound comes from where the thing is
       d.teilchen(kind, count, { x, y, vx, vy, streu, g, r, t, farbe }) particles; x, y in the drawing of the thing
       d.leuchte(sec, { x, y, r, farbe, st })                           a light of its own for a moment
       d.t('part')  -> { rot, dx, dy, sx, sy, a, leucht }               d.wert = place for own notes       d.offen = { part: true } */
(function () {
    'use strict';
    const GH = window.GH, K = GH.klemm;
    GH.raum = (id, def) => { def.id = id; GH.raeume[id] = def; };

    // ---------- movements ----------
    const ARTEN = { weich: GH.weich, linear: t => t, feder: GH.federn, rein: t => t * t, raus: t => 1 - (1 - t) * (1 - t) };
    const NULL = { rot: 0, dx: 0, dy: 0, sx: 1, sy: 1, a: 1, leucht: 0 };
    const lage = a => ({ rot: 0, dx: 0, dy: 0, sx: 1, sy: 1, a: a == null ? 1 : a, leucht: 0 });

    class Ding {
        constructor(def, raum) {
            this.def = def; this.raum = raum; this.id = def.id; this.x = def.x; this.y = def.y; this.z = def.z == null ? .2 : def.z;
            this.eigen = lage(def.a); this.teile = {}; for (const t of def.teile || []) { this.teile[t.id] = lage(t.a); }
            this.zuege = []; this.wert = {}; this.offen = {}; this.spaeter = [];
            this.wr = 0; this.wv = 0; this.hy = 0; this.hv = 0; this.q = 0; this.qv = 0; this.weh = 0; this.wehV = 0; this.angefasst = 0; this.hex = null; this.hx = this.hy2 = this.hr = 0; this.hk = 1; this.ht = 0; this.t0 = GH.saatVon(def.id) % 100;
            const ax = def.ax == null ? def.w / 2 : def.ax, ay = def.ay == null ? def.h : def.ay; this.ax = ax; this.ay = ay;
            this.mx = this.x - ax + def.w / 2; this.my = this.y - ay + def.h / 2;
        }
        // middle on the screen, bewitched or not
        get cx() { return this.mx + this.hx; } get cy() { return this.my + this.hy2; }
        t(id) { return id ? this.teile[id] || (GH.fehlerMelden(new Error(this.raum.id + '/' + this.id + ': Teil fehlt: ' + id)), this.eigen) : this.eigen; }
        wackel(k) { this.wv += (k || 1) * 1.7 * (GH.zufall() < .5 ? -1 : 1); }
        huepf(k) { if (this.hy === 0) { this.hv = -330 * Math.sqrt(k || 1); this.qv += 3; } }
        quetsch(k) { this.qv += 4.5 * (k || 1); }
        nach(teil, ziel, dauer, art, dann) {
            const o = this.t(teil); this.zuege = this.zuege.filter(z => !(z.o === o && Object.keys(ziel).some(k => k in z.zu)));
            const von = {}; for (const k in ziel) { von[k] = o[k]; } this.zuege.push({ o, von, zu: ziel, t: 0, d: Math.max(.01, dauer || .4), art: ARTEN[art || 'weich'] || GH.weich, dann });
        }
        auf(teil, ziel, dauer, bleibt) {
            const k = teil || '_'; if (this.offen[k]) { return false; }
            const d = (this.def.teile || []).find(t => t.id === teil), ruhe = {}; for (const n in ziel) { ruhe[n] = n === 'a' && d && d.a != null ? d.a : NULL[n]; }
            this.offen[k] = true; this.nach(teil, ziel, dauer || .45, 'feder');
            this.nachher(bleibt || 5, () => { this.nach(teil, ruhe, .5, 'weich', () => { this.offen[k] = false; }); }); return true;
        }
        nachher(s, fn) { this.spaeter.push({ t: s, fn }); }
        ton(name, o) { GH.ton && GH.ton.spiel(name, Object.assign({ pan: K((this.mx + (this.raum.ox || 0)) / 700, -1, 1) }, o)); }
        ort(x, y) { return [this.x - this.ax + (x == null ? this.def.w / 2 : x), this.y - this.ay + (y == null ? this.def.h / 2 : y)]; }
        teilchen(art, n, o) { o = Object.assign({}, o); const [x, y] = this.ort(o.x, o.y); o.x = x; o.y = y; GH.teilchen.neu(art, n || 1, o); }
        leuchte(s, o) { const [x, y] = this.ort(o && o.x, o && o.y); this.raum.blitzer.push({ x, y, z: this.z + .25, r: o && o.r || 260, farbe: o && o.farbe || [1, .8, .45], st: o && o.st || 1, t: 0, d: s || 1 }); }
        takt(dt) {
            const d = this.def;
            // hex = { x, y, rot, k, ton } wanted by unfug.js (null = back to normal), reached softly
            { const h = this.hex, g = h ? 7 : 11; this.hx = GH.nah(this.hx, h ? h.x || 0 : 0, g, dt); this.hy2 = GH.nah(this.hy2, h ? h.y || 0 : 0, g, dt); this.hr = GH.nah(this.hr, h ? h.rot || 0 : 0, g, dt); this.hk = GH.nah(this.hk, h ? h.k || 1 : 1, g, dt); this.ht = GH.nah(this.ht, h && h.ton ? 1 : 0, 6, dt); if (h && h.ton) { this.hton = h.ton; } }
            this.wv += (-this.wr * 190 - this.wv * 5.5) * dt; this.wr += this.wv * dt;
            this.qv += (-this.q * 260 - this.qv * 9) * dt; this.q += this.qv * dt;
            if (this.hv || this.hy) { this.hv += 1500 * dt; this.hy += this.hv * dt; if (this.hy >= 0) { this.hy = 0; this.qv += Math.min(4, Math.abs(this.hv) / 110); this.hv = Math.abs(this.hv) > 130 ? -this.hv * .34 : 0; } }
            for (let i = this.zuege.length - 1; i >= 0; i--) { const z = this.zuege[i]; if (!z) { continue; } z.t += dt; const p = K(z.t / z.d, 0, 1), e = z.art(p); for (const k in z.zu) { z.o[k] = z.von[k] + (z.zu[k] - z.von[k]) * e; } if (p >= 1) { const j = this.zuege.indexOf(z); if (j >= 0) { this.zuege.splice(j, 1); } if (z.dann) { z.dann(); } } }
            if (this.spaeter.length) { const l = this.spaeter; this.spaeter = []; for (const s of l) { s.t -= dt; if (s.t <= 0) { s.fn(); } else { this.spaeter.push(s); } } }
            if (d.weh || this.wehTeil) { let k = 0; for (const f of GH.finger.values()) { const dx = f.x - this.mx, dy = f.y - this.my; if (Math.abs(dx) < d.w * .8 + 60 && Math.abs(dy) < d.h * .7) { k += K(f.vx / 260, -3, 3); } } this.wehV += (k * 60 - this.weh * 26 - this.wehV * 2.6) * dt; this.weh += this.wehV * dt; }
            if (d.immer) { d.immer(this, dt, GH.zeit + this.t0); }
            this.angefasst = Math.max(0, this.angefasst - dt);
        }
        tu() {
            this.angefasst = .3; this.quetsch(.5);
            if (this.def.tu) { this.def.tu(this); } else { this.wackel(); this.ton('klopf'); }
        }
        // hit test in room coordinates; small things get a zone of at least 116 units
        trifft(x, y, extra) { const w = Math.max(116, this.def.w * .92) / 2 + (extra || 0), h = Math.max(116, this.def.h * .92) / 2 + (extra || 0); return Math.abs(x - this.cx) < w && Math.abs(y - this.cy) < h; }
        zeichne(b, ox, oy, bl) {
            const d = this.def, e = this.eigen, s = bl[d.id]; if (!s) { return; }
            const hk = this.hk, rot = e.rot + this.wr * .12 + this.hr, sx = e.sx * (1 + this.q * .32) * hk, sy = e.sy * (1 - this.q * .32) * hk, c = Math.cos(rot), si = Math.sin(rot);
            let X = this.x + e.dx + ox, Y = this.y + e.dy + this.hy + oy; if (hk !== 1 || this.hr || this.hx || this.hy2) { const mx = this.mx - this.x, my = this.my - this.y, ch = Math.cos(this.hr), sh = Math.sin(this.hr); X += this.hx + mx - (mx * ch - my * sh) * hk; Y += this.hy2 + my - (mx * sh + my * ch) * hk; }      // around its middle
            const ton = this.faerbe || (this.ht > .02 ? this.hton.map(v => 1 + (v - 1) * this.ht) : undefined), zz = this.zPlus || 0;
            const male = (t, sp) => {
                const o = this.teile[t.id]; if (o.a * e.a < .01) { return; }
                let px = (t.x - this.ax) * sx, py = (t.y - this.ay) * sy; let ddx = o.dx, ddy = o.dy;
                if (t.schaut) { const m = GH.blickziel(X, Y); o.bx = GH.nah(o.bx || 0, m[0] * t.schaut, 7, .016); o.by = GH.nah(o.by || 0, m[1] * t.schaut, 7, .016); ddx += o.bx; ddy += o.by; }
                px += ddx * hk; py += ddy * hk; const x = X + px * c - py * si, y = Y + px * si + py * c, opt = { rot: rot + o.rot, sx: sx * o.sx, sy: sy * o.sy, z: this.z + zz + (t.z == null ? .02 : t.z), dick: t.dick == null ? .06 : t.dick, a: o.a * e.a, leucht: o.leucht + e.leucht, ton };
                if (t.weh) { this.wehTeil = true; this.stoff(b, sp, x, y, opt, t); } else { b.bild('welt', sp, x, y, opt); }
            };
            for (const t of d.teile || []) { if (t.unter) { male(t, bl[d.id + '/' + t.id]); } }
            const opt = { rot, sx, sy, z: this.z + zz, dick: d.dick == null ? .12 : d.dick, a: e.a, leucht: e.leucht, ton };
            if (d.weh) { this.stoff(b, s, X, Y, opt, d); } else { b.bild('welt', s, X, Y, opt); }
            for (const t of d.teile || []) { if (!t.unter) { male(t, bl[d.id + '/' + t.id]); } }
        }
        // cloth: waves run through it, fastened at the top (or bottom)
        stoff(b, s, x, y, o, t) {
            const z = GH.zeit * 1.5 + this.t0, am = t.weh, unten = t.wehU, zug = K(this.weh * 26, -s.h * .3, s.h * .3), c = Math.cos(o.rot || 0), si = Math.sin(o.rot || 0);
            b.netz('welt', s, 6, 8, (u, v, p) => { const k = unten ? 1 - v : v, w = k * k; const lx = (u * s.w - s.ax) * o.sx + Math.sin(z + v * 4.2 + u * 1.6) * am * w + zug * w, ly = (v * s.h - s.ay) * o.sy + Math.cos(z * .8 + u * 5) * am * .22 * w - Math.abs(zug) * .18 * w; p[0] = x + lx * c - ly * si; p[1] = y + lx * si + ly * c; }, o);
        }
    }
    GH.Ding = Ding;

    // where do eyes look? -> direction to the nearest finger, otherwise wandering about
    GH.blickziel = (x, y) => {
        let best = null, bd = 1e9; for (const f of GH.finger.values()) { const d = GH.abstand(x, y, f.x, f.y); if (d < bd) { bd = d; best = f; } }
        if (!best && GH.blick) { best = GH.blick; bd = GH.abstand(x, y, best.x, best.y); }
        if (best) { const k = Math.max(60, bd); return [(best.x - x) / k, (best.y - y) / k]; }
        const t = GH.zeit * .5 + x * .01; return [Math.sin(t) * .8, Math.sin(t * .7 + 1) * .4];
    };

    // ---------- a loaded room ----------
    class Raum {
        constructor(def) {
            this.def = def; this.id = def.id; this.blitzer = []; this.dinge = def.dinge.map(d => new Ding(d, this)); this.sortiert = this.dinge.slice().sort((a, b) => a.z - b.z); this.ding = {}; for (const d of this.dinge) { this.ding[d.id] = d; }
            this.bereit = !!GH.ohneBild; if (this.bereit) { this.bilder = {}; }
        }
        // drawings, a slice at a time
        baue(ms) {
            if (this.bereit) { return true; }
            if (!this.blatt) {
                const B = Math.max(GH.breit, 1333) / 2 + 60, liste = [{ id: '_hinten', w: B * 2, h: 1000, ax: B, ay: 0, mitte: true, allein: true, male: s => { this.def.hinten(s, B); } },
                    { id: '_boden', w: B * 2, h: 236, ax: B, ay: 0, allein: true, saat: GH.saatVon(this.id), male: s => { for (const q of [s.c, s.t]) { q.translate(B, 0); } GH.bodenBild(s, B, this.def.boden); } }];
                for (const d of this.def.dinge) { liste.push({ id: d.id, w: d.w, h: d.h, ax: d.ax, ay: d.ay == null ? d.h : d.ay, male: d.male, saat: d.saat }); for (const t of d.teile || []) { liste.push({ id: d.id + '/' + t.id, w: t.w, h: t.h, ax: t.ax, ay: t.ay, male: t.male, saat: t.saat }); } }
                this.blatt = new GH.Blatt(liste);
            }
            if (this.blatt.arbeite(ms)) { this.bilder = this.blatt.bilder; this.bereit = true; }
            return this.bereit;
        }
        frei() { if (this.blatt) { this.blatt.frei(); this.blatt = null; } this.bereit = !!GH.ohneBild; }
        takt(dt) { for (const d of this.dinge) { d.takt(dt); } for (let i = this.blitzer.length - 1; i >= 0; i--) { const l = this.blitzer[i]; l.t += dt; if (l.t > l.d) { this.blitzer.splice(i, 1); } } }
        triff(x, y) {
            for (let i = this.sortiert.length - 1; i >= 0; i--) { const d = this.sortiert[i]; if (d.def.tu && Math.abs(x - d.cx) < d.def.w / 2 * d.hk && Math.abs(y - d.cy) < d.def.h / 2 * d.hk) { return d; } }
            let best = null, bd = 1e9; for (const d of this.dinge) { if (d.def.tu && d.trifft(x, y, 14)) { const e = GH.abstand(x, y, d.cx, d.cy); if (e < bd) { bd = e; best = d; } } } return best;
        }
        // layers nearer to the viewer move faster: ox, oy = shift of the whole room while walking on, ka = small camera sway
        zeichne(b, ox, oy) {
            if (!this.bereit) { return; }
            this.ox = ox; const ka = GH.kamera ? GH.kamera.x : 0, tief = z => ox * (1 + z * .30) + ka * z, tiefY = z => oy * (1 + z * .16), bl = this.bilder;
            b.bild('welt', bl._hinten, ox, oy, { z: 0, dick: .16 });
            b.bild('welt', bl._boden, ox, 764 + oy, { z: 0, dick: .86 });
            this.wege(b, ox, oy);
            for (const d of this.sortiert) { const zx = tief(d.z); if (Math.abs(d.cx + zx) > GH.breit / 2 + d.def.w) { continue; } d.zeichne(b, zx, tiefY(d.z), bl); }
            const t = GH.zeit;
            for (const l of this.def.lampen || []) { if (l.wenn && !l.wenn(this)) { continue; } const f = l.flacker ? 1 + (GH.rauschen(t * 5.2, l.x * .1) - .5) * .34 * l.flacker : 1; b.licht(l.x + tief(l.z || .3), l.y + oy, l.z || .3, l.r || 380, l.farbe || [1, .7, .38], (l.st || .8) * 1.35 * f * (this.dimm == null ? 1 : Math.max(.15, this.dimm)), !!l.schatten); }
            for (const l of this.blitzer) { const k = Math.sin(Math.min(1, l.t / l.d) * Math.PI); b.licht(l.x + ox, l.y + oy, Math.min(.95, l.z), l.r, l.farbe, l.st * k, false); }
            for (const f of this.def.fenster || []) { this.fenster(b, f, ox, oy); }
        }
        // ways out left and right: arches with glowing stairs; light runs up (or down) the steps
        wegX(seite) { return seite * K(GH.breit / 2 - 100, 566, 720); }
        wege(b, ox, oy) {
            const G = GH.gemein; if (!G || !GH.nachbar) { return; }
            for (const q of [-1, 1]) {
                const n = GH.nachbar(this.id, q); if (!n || !n.id && !GH.frage.has('probe')) { continue; }
                const x = this.wegX(q) + ox, y = 806 + oy, p = GH.puls && GH.puls(q) || 0; b.bild('welt', G.b['weg-' + n.art], x, y, { sx: q, z: .02, dick: .13, leucht: p * .5 });
                b.licht(x - q * 10, y - 120, .34, 300 + p * 60, [1, .66, .30], .55 + p * .35, false);
                for (let i = 0; i < 5; i++) { const k = (GH.zeit * .7 + i / 5) % 1, s = n.art === 'runter' ? 1 - k : k; b.bild('glanz', G.halo, x + q * (n.art === 'eben' ? 0 : (s - .4) * 62), y - 30 - s * (n.art === 'eben' ? 60 : 190), { sx: .3, sy: .16, a: Math.sin(k * Math.PI) * (.28 + p * .4), ton: [1, .8, .42] }); }
            }
        }
        fenster(b, f, ox, oy) {
            const G = GH.gemein, w = GH.wetter || 'klar', m = GH.bild.stimmung.mond; if (!G) { return; }
            if (f.strahl) {
                const k = (w === 'regen' || w === 'schnee' ? .45 : w === 'vollmond' ? 1.5 : 1) * (f.k || 1), r = f.strahl, zx = f.x + ox, zy = f.y + f.h / 2 + oy;
                b.netz('glanz', G.strahl, 1, 6, (u, v, p) => { const e = v * 560; p[0] = zx + (u - .5) * (f.w * (.75 + v * .85)) + r * e * .62; p[1] = zy + e - 40; }, { a: .15 * k, ton: [.62, .70, 1] });
                b.licht(zx + r * 270, 850 + oy, 1.15, 560, [m[0] * 1.1, m[1] * 1.05, m[2] * .9], .40 * k, false);
            }
            GH.wetterFenster && GH.wetterFenster(b, f, ox, oy);
        }
    }
    GH.Raum = Raum;

    // ---------- keeping rooms: the current one, its neighbours are prepared in quiet moments ----------
    const da = new Map();
    GH.raumHolen = id => { let r = da.get(id); if (!r) { r = new Raum(GH.raeume[id]); da.set(id, r); } r.zuletzt = GH.zeit; return r; };
    GH.raumPflege = (aktuell, wunsch) => {
        // first give back what is far away, then build: never more than four rooms at once
        const max = GH.breit > 1900 ? 3 : 4; while (da.size > max) { let alt = null; for (const [id, r] of da) { if (id !== aktuell && !wunsch.includes(id) && (!alt || r.zuletzt < alt.zuletzt)) { alt = r; } } if (!alt) { break; } alt.frei(); da.delete(alt.id); }
        for (const id of wunsch) { const r = GH.raumHolen(id); if (!r.bereit) { r.baue(5); return; } }
    };
    GH.raeumeDa = () => da.size;
    GH.raeumeFrei = () => { for (const r of da.values()) { r.frei(); } da.clear(); };
    GH.an('groesse', () => { GH.masstab(); });

    // ---------- particles ----------
    const T = GH.teilchen = { l: [] };
    // kinds: stern funke herz note blase wolke tropfen blatt flocke zett konfetti staub feder seite pups krümel  (sprites in gemein.js)
    const VOR = { stern: { g: 130, r: 13, t: 1.1, v: 230 }, funke: { g: 60, r: 9, t: .8, v: 190 }, herz: { g: -90, r: 15, t: 1.6, v: 90 }, note: { g: -80, r: 19, t: 1.9, v: 80, dreh: .4 }, blase: { g: -70, r: 15, t: 2.4, v: 60 }, wolke: { g: -40, r: 26, t: 1.3, v: 70, wachs: 1.6 }, tropfen: { g: 900, r: 9, t: 1, v: 260 }, blatt: { g: 60, r: 14, t: 2.6, v: 120, dreh: 2 }, flocke: { g: 40, r: 8, t: 3, v: 50, dreh: 1 }, zett: { g: -70, r: 17, t: 2.2, v: 20, dreh: .3 }, konfetti: { g: 260, r: 9, t: 2, v: 420, dreh: 5 }, staub: { g: -10, r: 16, t: 1.2, v: 60, wachs: 1.8 }, feder: { g: 45, r: 17, t: 2.8, v: 140, dreh: 1.4 }, seite: { g: 90, r: 19, t: 2.2, v: 260, dreh: 2.5 }, pups: { g: -50, r: 30, t: 1.5, v: 80, wachs: 1.9 }, kruemel: { g: 900, r: 7, t: .9, v: 280, dreh: 4 }, socke: { g: 240, r: 24, t: 2, v: 360, dreh: 3 }, motte: { g: 0, r: 15, t: 3.4, v: 110, flatter: 1 }, falter: { g: -30, r: 20, t: 3.6, v: 130, flatter: 1 }, dampf: { g: -60, r: 24, t: 1.9, v: 45, wachs: 2 }, muenze: { g: 700, r: 13, t: 1.2, v: 380, dreh: 2 } };
    T.VOR = VOR;
    T.neu = (art, n, o) => {
        const v = VOR[art]; if (!v) { GH.fehlerMelden(new Error('Teilchen fehlt: ' + art)); return; }
        n = Math.max(1, Math.round(n * (n > 3 ? GH.bild.q.teilchen : 1))); const st = o.streu == null ? 1 : o.streu;
        for (let i = 0; i < n && T.l.length < 420; i++) { const a = GH.zufall() * 6.283, k = v.v * (.4 + GH.zufall() * .6) * st; T.l.push({ art, x: o.x + GH.von(-1, 1) * (o.breit || 0), y: o.y + GH.von(-1, 1) * (o.hoch || 0), vx: Math.cos(a) * k + (o.vx || 0), vy: Math.sin(a) * k + (o.vy || 0), g: o.g == null ? v.g : o.g, r: (o.r || v.r) * GH.von(.7, 1.25), t: 0, d: (o.t || v.t) * GH.von(.75, 1.2), rot: v.dreh ? GH.von(-1, 1) * (v.dreh > 1 ? 3 : .3) : 0, vr: v.dreh ? GH.von(-v.dreh, v.dreh) : 0, wachs: v.wachs || 0, flatter: v.flatter, farbe: o.farbe ? (Array.isArray(o.farbe[0]) ? GH.eins(o.farbe) : o.farbe) : null, ph: GH.zufall() * 9, bild: Math.floor(GH.zufall() * 6) }); }
    };
    T.takt = dt => { for (let i = T.l.length - 1; i >= 0; i--) { const p = T.l[i]; p.t += dt; if (p.t > p.d) { T.l[i] = T.l[T.l.length - 1]; T.l.pop(); continue; } p.vy += p.g * dt; const br = Math.exp(-(p.g > 400 ? .3 : 1.5) * dt); p.vx *= br; p.vy *= p.g > 400 ? 1 : br; if (p.flatter) { p.vx += Math.sin(p.t * 7 + p.ph) * 420 * dt; p.vy += Math.cos(p.t * 9 + p.ph) * 320 * dt; } p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; } };
    T.zeichne = b => { const G = GH.gemein; if (!G) { return; } for (const p of T.l) { const k = p.t / p.d, a = Math.min(1, p.t * 9) * (k > .6 ? 1 - (k - .6) / .4 : 1), s = G.teil(p.art, p.bild), gr = p.r * 2 / s.w * (1 + p.wachs * k) * (k < .1 ? .4 + k * 6 : 1), fl = p.flatter ? .35 + .65 * Math.abs(Math.sin(p.t * 16 + p.ph)) : 1; b.bild(G.leuchtet[p.art] ? 'glanz' : 'vorn', s, p.x, p.y, { rot: p.rot, sx: gr * fl, sy: gr, a: a * (G.deckt[p.art] || .95), ton: p.farbe }); } };
})();
