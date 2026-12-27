/* GeisterHAUS - spiel.js: playing in a room. Lanterns, hiding, finding, catching, walking on, help.
   A tap is always enough: it puts up a lantern for a few seconds, wakes things, finds and tickles ghosts. */
(function () {
    'use strict';
    const GH = window.GH, K = GH.klemm, M = GH.misch, STEHT = 4.2;
    const ton = (n, x, o) => { if (GH.ton) { GH.ton.spiel(n, Object.assign({ pan: K((x || 0) / 700, -1, 1) }, o)); } };

    // ---------- lanterns: one per finger; after lifting the finger it stays for a while ----------
    const L = GH.laternen = { l: [] };
    L.leeren = () => { L.l.length = 0; };
    // one standing lantern per colour: tapping again carries it to the new place instead of piling lanterns up
    L.runter = f => { for (const x of L.l) { if (!x.f && x.nr === f.nr && !x.muss) { x.t = STEHT + .01; x.alt = true; } } if (L.l.length >= 8) { const i = L.l.findIndex(x => !x.f); if (i >= 0) { L.l.splice(i, 1); } else { return null; } } const l = { x: f.x, y: f.y, nr: f.nr, farbe: f.farbe, f, t: 0, k: 0, rot: 0, rv: 0, gross: 0, gv: 0, alter: 0 }; f.laterne = l; L.l.push(l); ton('laterne', f.x, { v: .5, h: 1 + f.nr * .12 }); return l; };
    L.hoch = f => { if (f.laterne) { f.laterne.f = null; f.laterne.t = 0; } };
    L.takt = dt => { for (let i = L.l.length - 1; i >= 0; i--) { const l = L.l[i]; let ax = 0; if (l.alter != null) { l.alter += dt; } if (l.f) { if (!GH.finger.has(l.f.id)) { l.f = null; l.t = 0; } else { ax = l.f.vx; l.x = l.f.x; l.y = l.f.y; if (l.f.hand) { l.t += dt; } } } else { l.t += dt; l.y += Math.sin(GH.zeit * 2 + l.nr) * 3 * dt; } l.k = GH.nah(l.k, l.t > STEHT ? 0 : 1, l.t > STEHT ? 5 : 16, dt); l.rv += (-l.rot * 60 - l.rv * 3.2 - ax * .010) * dt; l.rot = K(l.rot + l.rv * dt, -.9, .9); l.gv += (-l.gross * 210 - l.gv * 8) * dt; l.gross += l.gv * dt; if (l.t > STEHT && l.k < .03) { L.l.splice(i, 1); } } };
    L.halt = l => { if (l.alt) { return; } l.t = Math.min(l.t, STEHT - 1.4); };                 // needed for something: does not go out now
    L.licht = b => { for (const l of L.l) { const fl = 1 + (GH.rauschen(GH.zeit * 4 + l.nr * 7, l.nr) - .5) * .10; GH.laterneLicht(b, l.x, l.y - 40, l.farbe, l.k * fl * (1 + l.gross * .4)); } };
    L.male = b => { const s = GH.gemein.b.laterne; for (const l of L.l) { if (l.nurLicht) { continue; } const alter = l.alter == null ? 1 : K((l.alter - .16) / .2, 0, 1); if (alter <= 0) { continue; } const k = .74 * (.7 + .3 * l.k) * (1 + l.gross * .3); b.bild('vorn', s, l.x, l.y - 152, { rot: l.rot, sx: k, sy: k, a: l.k * alter, ton: [.55 + l.farbe[0] * .5, .55 + l.farbe[1] * .5, .55 + l.farbe[2] * .5] }); } };
    // which children's lights fall on this point? -> list of lanterns, one per finger colour
    L.auf = (x, y, r) => { const n = [], w = []; for (const l of L.l) { if (!l.alt && l.k > .3 && GH.abstand(l.x, l.y - 34, x, y) < r && !n.includes(l.nr)) { n.push(l.nr); w.push(l); } } return w; };

    // ---------- a ghost in the game ----------
    // state: versteckt (its mischief is all over the room: unfug.js) -> raus -> spiel (its little game: fangspiele.js) -> lachanfall -> fang -> weg
    class Gast {
        constructor(eintrag, sz) { this.e = eintrag; this.def = GH.geister[eintrag.id]; this.g = new GH.Geist(this.def); this.sz = sz; this.z = 'versteckt'; this.ding = sz.raum.ding[eintrag.ding]; this.lach = 0; this.t = 0; this.zeichenT = GH.von(1.6, 3); this.guck = 0; this.offen = false; this.offenT = 0; this.hilfen = 0; this.k = GH.koennen(); this.setzVersteck(); }
        get wach() { return this.z !== 'weg'; }
        beginne() { this.unfug = new GH.Unfug(this, this.sz); }
        setzVersteck() {
            const d = this.ding, q = d.def, g = this.g; this.vgr = K(Math.min(q.w * .86 / this.def.w, q.h * .92 / this.def.h), .56, .92); this.vx = d.mx + (q.vx || 0); this.vy = d.my + (q.vy || 0); this.vz = K(d.z + .03, .075, .80); g.x = this.vx; g.y = this.vy; g.vx = g.vy = 0; g.z = this.vz; g.gr = this.vgr; g.da = 0;
            // sides where it can look out: above, left or right of the thing
            const oben = d.my - q.h / 2 > 190 && q.versteck !== 'unter', l = []; if (oben) { l.push([0, -q.h / 2 - this.def.h * this.vgr * .10], [0, -q.h / 2 - this.def.h * this.vgr * .10]); } l.push([-q.w / 2 - this.def.w * this.vgr * .10, 0], [q.w / 2 + this.def.w * this.vgr * .10, 0]); this.seiten = l;
        }
        // giggling, peeking, shaking: the thing gives itself away. Clever ones do it rarely - until their mischief has been put right
        zeichen(art) {
            const k = this.k; art = art || (this.offen ? GH.eins(['guck', 'wackel', 'wackel']) : GH.eins(k < .35 ? ['kicher', 'guck', 'wackel'] : ['kicher', 'kicher', 'guck'])); const d = this.ding; this.zeichenT = this.offen ? GH.von(1.5, 2.4) : GH.von(M(4, 8, k), M(7, 15, k)); if (k < .35 || this.offen) { this.sz.blick(d.mx, d.my, 1.4); }
            if (art === 'guck') { this.guck = M(1.7, 1, k); this.guckD = this.guck; this.gs = GH.eins(this.seiten); this.g.miene(GH.eins(['zwinkert', 'kichert', 'staunt']), 2); this.g.kicher(.55); }
            else if (art === 'wackel') { d.wackel(.7); ton('klopf', d.mx, { v: .5 }); GH.teilchen.neu('staub', 3, { x: d.mx, y: d.my, breit: d.def.w * .3 }); this.g.kicher(.4); }
            else { this.g.kicher(.7); if (k < .5) { d.wackel(.3); } }
        }
        // a blob of slime has arrived; alle = nothing is bewitched any more: now the hiding place shows itself
        getroffen(alle) { const d = this.ding; d.wackel(.5); GH.teilchen.neu('stern', 5, { x: d.mx, y: d.my, farbe: this.g.farbe }); if (alle && !this.offen) { this.offen = true; this.offenT = 0; this.zeichenT = .1; ton('zauber', d.mx, { v: .7 }); if (this.sz.sagErst('spur', 2)) { GH.sag('versteckt'); } } }
        // harder steps: whoever taps blindly only sees it dash to another place; the prints and the mischief lead there again
        entwischt() { const V = this.sz.raum.dinge.filter(d => d.def.versteck !== false && d !== this.ding && !d.hex && !this.sz.gaeste.some(q => q.ding === d) && GH.abstand(d.mx, d.my, this.vx, this.vy) > 240); if (!V.length) { return false; } const x = this.vx, y = this.vy, alt = this.ding; this.ding = GH.eins(V); this.e.ding = this.ding.id; this.huscht = { x, y, t: 0 }; this.setzVersteck(); this.flucht = (this.flucht || 0) + 1; alt.wackel(1); GH.teilchen.neu(this.def.teilchen, 4, { x, y }); ton('husch', x, { v: .8 }); this.g.kicher(.8); if (this.unfug) { this.unfug.spuren(); } if (this.sz.sagErst('entwischt', 2)) { GH.sag('entwischt'); } this.sz.fortschritt(true); return true; }
        // found: tapped while hiding. While another ghost is playing it only sticks out its tongue
        raus(blind) {
            if (this.z !== 'versteckt') { return false; } if (this.sz.gaeste.some(q => q !== this && ['raus', 'spiel', 'lachanfall', 'fang'].includes(q.z))) { this.guck = 1.2; this.guckD = 1.2; this.gs = GH.eins(this.seiten); this.g.miene('frech', 1.4); ton('baeh', this.vx, { v: .6, h: this.def.lachen.h }); return false; }
            if (blind && this.k > .35 && !this.offen && this.guck <= 0 && (this.flucht || 0) < 1 + Math.round(this.k * 2) && this.entwischt()) { return false; }
            const d = this.ding; this.z = 'raus'; this.t = 0; d.wackel(1.3); d.quetsch(1); this.g.kicher(.8); this.sz.fortschritt(); this.sz.blick(d.mx, d.my, 2); this.schlau = !this.offen; if (this.unfug) { this.unfug.ende(); } GH.melde('gefunden', this.def); if (GH.nutzung) { GH.nutzung.ereignis('geist', this.def.id, 'gefunden'); } return true;
        }
        takt(dt) {
            const g = this.g, sz = this.sz; this.t += dt; if (this.unfug) { this.unfug.takt(dt); }
            if (this.z === 'versteckt') {
                g.gr = this.vgr; g.z = this.vz; let zx = this.vx, zy = this.vy, da = 0;
                if (this.guck > 0) { this.guck -= dt; const k = GH.weich(Math.min(1, (this.guckD - this.guck) * 3.4, this.guck * 3.4)); zx += this.gs[0] * k; zy += this.gs[1] * k; da = 1; }
                g.x = GH.nah(g.x, zx, 14, dt); g.y = GH.nah(g.y, zy, 14, dt); g.da = GH.nah(g.da, da, 9, dt); g.glueh = .3;
                this.zeichenT -= dt; if (this.zeichenT < 0 && !sz.gang && sz.t > 1) { this.zeichen(); }
                if (this.huscht) { const h = this.huscht; h.t += dt / .7; if (h.t >= 1) { this.huscht = null; } else if (GH.zufall() < .8) { const k = GH.weich(h.t); GH.teilchen.neu('funke', 2, { x: M(h.x, this.vx, k), y: M(h.y, this.vy, k) - Math.sin(k * Math.PI) * 60, streu: .3, farbe: g.farbe }); } }
                // light only makes it nervous - finding means tapping
                if (L.auf(this.vx, this.vy, 170).length) { if (!this.nervoes) { this.nervoes = true; this.ding.wackel(.4); ton('kicher', this.vx, { v: .35, h: this.def.lachen.h * 1.2 }); } } else { this.nervoes = false; }
                if (this.offen) { this.offenT += dt; if (this.offenT > M(9, 40, this.k)) { this.raus(); } }
            } else if (this.z === 'raus') {
                // announced by shaking and giggling first, then it pops out - never a fright
                if (this.t > .5) { if (!this.auf) { this.auf = true; ton('plopp', g.x, { h: .8 }); GH.teilchen.neu('stern', 9, { x: g.x, y: g.y }); GH.teilchen.neu(this.def.teilchen, 5, { x: g.x, y: g.y }); g.miene('frech', 1.6); g.netz.stoss(.5, .8, 0, -900, .6); this.px = K(g.x, -300, 300); this.py = 400; GH.sagSatz(this.def.satz, { vorrang: true }); }
                    const k = K((this.t - .5) / .7, 0, 1), e = GH.federn(k); g.gr = M(this.vgr, 1, e); g.da = 1; g.z = M(this.vz, .88, Math.min(1, k * 3)); g.zu(this.px, this.py, 700, dt); g.glueh = .5;
                    if (this.t > 1.9) { this.z = 'spiel'; this.t = 0; this.spiel = GH.fangspiel(this, sz); sz.fortschritt(); if (sz.sagErst('spiel-' + this.spiel.art, GH.knobel() < 3 ? 3 : 1)) { GH.sag(this.spiel.art); } } }
            } else if (this.z === 'spiel') {
                g.glueh = GH.nah(g.glueh, .30 + this.lach * .6, 6, dt); this.spiel.lauf(dt); if (this.spiel.fertig) { this.fertig(); }
            } else if (this.z === 'lachanfall') {
                g.da = 1; g.vonHinten = false; g.gr = GH.nah(g.gr, .95, 6, dt); g.glueh = 1; g.z = .88; g.zu(this.lat.x, this.lat.y - 300 < 130 ? this.lat.y + 130 : this.lat.y - 290, 520, dt); L.halt(this.lat); g.miene('lacht', .3); this.kt -= dt; if (this.kt < 0) { this.kt = .16; g.netz.stoss(GH.zufall(), GH.zufall(), GH.von(-700, 700), GH.von(-700, 700), .35); }
                if (this.t > 1.5) { this.z = 'fang'; this.t = 0; ton('einsaugen', g.x, { h: this.def.lachen.h }); g.miene('begeistert', 2); }
            } else if (this.z === 'fang') {
                const l = this.lat; L.halt(l); g.zugZiel = [l.x, l.y - 118]; g.zug = K(this.t / .85, 0, 1); g.vx = GH.nah(g.vx, 0, 6, dt); g.vy = GH.nah(g.vy, 0, 6, dt); g.miene('lacht', .3);
                if (g.zug >= 1) { this.z = 'weg'; g.da = 0; l.muss = false; l.gv += 9; l.rv += 3; ton('pling', l.x, { h: 1 }); GH.teilchen.neu('stern', 14, { x: l.x, y: l.y - 80, farbe: [F(this.def.farbe), [1, 1, .8]] }); sz.gefangen(this, l); }
            }
            g.takt(dt);
        }
        // won: it gives back what it has pinched for the party. Stars: 3 = without a mistake and without help
        fertig() {
            const g = this.g; this.z = 'lachanfall'; this.t = 0; this.kt = 0; g.q = null; g.vonHinten = false; const f = this.spiel.fehler + this.hilfen * 2; this.sterne = f === 0 ? 3 : f < 3 ? 2 : 1; GH.gelernt(f, this.hilfen > 0); this.zuZweit = this.sz.zuZweit;
            let l = L.l.filter(q => !q.alt).sort((p, q) => GH.abstand(p.x, p.y, g.x, g.y) - GH.abstand(q.x, q.y, g.x, g.y))[0]; if (!l) { l = { x: K(g.x, -420, 420), y: 760, nr: 0, farbe: GH.LICHTFARBEN[0], t: 0, k: 0, rot: 0, rv: 0, gross: 0, gv: 0 }; L.l.push(l); } l.nurLicht = false; l.muss = true; this.lat = l;
            ton('lachen', g.x, { art: this.def.lachen.art, h: this.def.lachen.h, lang: 1 }); GH.teilchen.neu('konfetti', 14, { x: g.x, y: g.y }); this.beuteX = g.x; this.beuteY = g.y;
        }
        zeichne(b, ox) {
            const g = this.g; if (this.unfug) { this.unfug.zeichne(b); } if (this.z === 'spiel' || this.z === 'lachanfall') { this.spiel.zeichne(b); }
            if (this.z !== 'spiel' && (this.z === 'weg' || g.da < .01)) { if (this.z === 'versteckt' && this.k < .5) { b.licht(this.vx + ox, this.vy, .05, 210, g.farbe, M(.24, .06, this.k * 2) + .08 * Math.sin(GH.zeit * 2 + g.t0), false); } return; }
            if (g.da > .02) { b.licht(g.x + g.pose.dx + ox, g.y + g.pose.dy, this.z === 'versteckt' ? .12 : .5, 300, g.farbe, (.32 + g.glueh * .38) * g.da * (1 - g.zug), false); } if (this.z === 'spiel') { this.spiel.geist(b); this.spiel.vorne(b); } else { g.zeichne(b); if (this.z === 'lachanfall') { this.spiel.vorne(b); } }
            // how much it has laughed already: stars around the top of the picture
            if (this.z === 'spiel' || this.z === 'lachanfall') { const G = GH.gemein.b, n = 10, st = G['stern-form']; for (let i = 0; i < n; i++) { const an = this.lach * n > i + .01, x = (i - (n - 1) / 2) * 43, y = 134 + Math.abs(i - (n - 1) / 2) * -2.4; b.bild('vorn', st, x, y, { sx: .31, sy: .31, ton: an ? [1, 1, 1] : [.40, .34, .66], a: .92, rot: an ? Math.sin(GH.zeit * 3 + i) * .14 : 0 }); if (an) { b.bild('glanz', G.halo, x, y, { sx: .24, sy: .24, a: .5, ton: g.farbe }); } } }
            // the stolen party thing and the stars of this catch
            if (this.z === 'lachanfall') { const G = GH.gemein.b, k = GH.federn(K(this.t / .8, 0, 1)), x = this.beuteX, y = Math.max(240, this.beuteY - 150 * k); if (this.e.beute) { b.bild('glanz', G.halo, x, y, { sx: 1.7 * k, sy: 1.7 * k, a: .7, ton: [1, .9, .6] }); b.bild('vorn', G['fest-' + this.e.beute], x, y + 60, { sx: .8 * k, sy: .8 * k, rot: Math.sin(GH.zeit * 5) * .08 }); } for (let i = 0; i < 3; i++) { const s = GH.federn(K((this.t - .35 - i * .22) / .5, 0, 1)); if (s > 0) { b.bild('vorn', G['stern-form'], x + (i - 1) * 74, y + 128 + (i === 1 ? 14 : 0), { sx: .6 * s, sy: .6 * s, ton: i < this.sterne ? [1, 1, 1] : [.28, .24, .5], a: i < this.sterne ? 1 : .7 }); } } }
        }
    }
    const F = c => GH.farbe.ton(c);
    GH.Gast = Gast;

    // ---------- the string of paper lanterns along the ceiling: tonight's guests ----------
    GH.kette = { flug: [], stellen: {}, ort(i, n) { const w = Math.min(660, n * 74), x = n < 2 ? 0 : -w / 2 + w * i / (n - 1); return [x, 34 + Math.sin(Math.PI * (x / w + .5)) * 26]; },
        takt(dt) { for (let i = this.flug.length - 1; i >= 0; i--) { const f = this.flug[i]; f.t += dt / .9; if (f.t >= 1) { this.flug.splice(i, 1); this.stellen[f.id] = 1; ton('klingel', f.x1, { v: .5, h: 1.3 }); GH.teilchen.neu('funke', 9, { x: f.x1, y: f.y1 + 30 }); } } for (const k in this.stellen) { this.stellen[k] = Math.max(0, this.stellen[k] - dt * 1.2); } },
        zeichne(b) {
            const n = GH.stand.nacht; if (!n) { return; } const G = GH.gemein.b, l = [...n.geister.slice(0, Math.ceil(n.geister.length / 2)), n.gross, ...n.geister.slice(Math.ceil(n.geister.length / 2))], w = G.weiss;
            for (let i = 0; i < l.length - 1; i++) { const a = this.ort(i, l.length), c = this.ort(i + 1, l.length); for (let k = 0; k < 6; k++) { const u = (k + .5) / 6, x = GH.misch(a[0], c[0], u), y = GH.misch(a[1], c[1], u) - 27 + Math.sin(u * Math.PI) * 8; b.bild('vorn', w, x, y, { sx: 1.7, sy: .34, rot: (c[1] - a[1]) / 74 + Math.cos(u * Math.PI) * .3, ton: [.16, .1, .3], a: .9 }); } }
            l.forEach((e, i) => { const [x, y] = this.ort(i, l.length), da = e.da && !this.flug.some(f => f.id === e.id), gr = e === n.gross ? 1.32 : 1, p = 1 + (this.stellen[e.id] || 0) * .5, def = GH.geister[e.id] || GH.grosse[e.id], f = F(def.farbe), r = Math.sin(GH.zeit * 1.4 + i) * .08, kl = GH.geisterKlein.bild(e.id);
                if (da) { b.bild('glanz', G.halo, x, y + 6, { sx: .62 * gr, sy: .62 * gr, a: .5 + .1 * Math.sin(GH.zeit * 3 + i), ton: f }); } b.bild('vorn', G['lampion'], x, y - 24 * gr, { rot: r, sx: .60 * gr * p, sy: .60 * gr * p, ton: da ? f.map(v => .45 + v * .65) : [.30, .27, .50], a: da ? 1 : .8 }); if (da && kl) { const s = 42 * gr / kl.h; b.bild('vorn', kl, x - r * 30, y + 7 * gr, { rot: r, sx: s * p, sy: s * p }); } });
        } };

    // ---------- the scene ----------
    const RAND = 566;
    const sz = GH.szenen.raum = {
        start(o) {
            this.raum = GH.raumHolen(o.raum || 'halle'); this.t = 0; this.gang = null; this.gaeste = []; this.gross = null; this.hilfe = 0; this.stufe = 0; this.ruhig = 0; this.wunsch = null; this.sonne = null; L.leeren(); GH.teilchen.l.length = 0; GH.stoerer = [];
            const n = GH.stand.nacht; GH.wetter = n.wetter; this.katze = this.katze || new GH.Katze(); this.katze.x = GH.eins([-150, 150]); this.katze.y = 948; this.katze.weg = []; this.katze.sp = null; this.katze.arbeit = null;
            GH.kamera = GH.kamera || { x: 0 }; if (this.raum.bereit) { this.betreten(); } else { this.wartet = true; } GH.blende.auf(o.x, o.y);
        },
        betreten() {
            this.wartet = false; const r = this.raum, n = GH.stand.nacht; this.t = 0; this.zuletztRaum = r.id; for (const d of r.dinge) { d.hex = null; } this.gaeste = []; for (const e of n.geister.filter(g => g.raum === r.id && !g.da)) { this.gaeste.push(new Gast(e, this)); } for (const g of this.gaeste) { g.beginne(); } this.gross = n.gross.raum === r.id && !n.gross.da ? new GH.Gross(n.gross.id, this) : null; this.hilfe = 0; this.stufe = 0; this.leerT = 0; this.leerGesagt = false;
            GH.melde('raum', r.id, r.def); if (GH.nutzung) { GH.nutzung.aktiv('raum', r.id); } GH.sagSatz(r.def.satz); if (this.gaeste.length && this.sagErst('unfug', 3)) { GH.sag('unfug'); } this.finger2 = 0;
            for (const g of this.gaeste) { GH.geistBild(g.def.id); }
        },
        ende() { L.leeren(); GH.sichern(); GH.kamera.x = 0; this.gang = null; for (const g of this.gaeste) { if (g.unfug) { g.unfug.weg_(); } g.g.vonHinten = false; } },
        // explanations are spoken only the first n times
        sagErst(was, n) { const e = GH.stand.erkl = GH.stand.erkl || {}; if ((e[was] || 0) >= n) { return false; } e[was] = (e[was] || 0) + 1; return true; },
        get zuZweit() { return this.finger2 > 0; },
        blick(x, y, s) { if (this.katze.zeigT <= 0) { GH.blick = { x, y }; this.blickT = s; } },
        fortschritt(klein) { this.hilfe = klein ? Math.min(this.hilfe, 4) : 0; this.stufe = 0; this.hand = null; },
        gefangen(gast, l) {
            const n = GH.stand.nacht, id = gast.def.id, A = GH.stand.album, neu = !A[id]; gast.e.da = true; A[id] = (A[id] || 0) + 1; { const S = GH.stand.sterne = GH.stand.sterne || {}; S[id] = Math.max(S[id] || 0, gast.sterne || 1); } GH.sichern();
            const alle = [...n.geister.slice(0, Math.ceil(n.geister.length / 2)), n.gross, ...n.geister.slice(Math.ceil(n.geister.length / 2))], i = alle.indexOf(gast.e), [x1, y1] = GH.kette.ort(i, alle.length); GH.kette.flug.push({ id, x: l.x, y: l.y - 80, x1, y1, t: -.25, farbe: F(gast.def.farbe) });
            if (gast.sterne === 3 && GH.zufall() < .5) { GH.sag('meister'); } else if (neu && GH.zufall() < .5) { GH.sag('neuImAlbum'); } else { GH.sag('gefangen'); } this.fortschritt(); this.leerT = 0; GH.melde('gefangen', gast.def, gast.zuZweit); if (GH.nutzung) { GH.nutzung.ereignis('geist', id, gast.zuZweit ? 'zu zweit gefangen' : 'gefangen'); } this.pruefeEnde();
        },
        pruefeEnde() { if (GH.nachtFertig() && !this.festT) { this.festT = 3.2; } },
        // ---------- walking on ----------
        weiter(q) {
            if (this.gang || this.wartet) { return; } const n = GH.nachbar(this.raum.id, q); this.gang = { q, n, t: 0, ziel: GH.raumHolen(n.id), los: false }; ton('treppe', q * 600, { h: n.art === 'runter' ? .85 : 1.1 }); L.leeren(); this.hand = null; for (const g of this.gaeste) { if (g.unfug) { g.unfug.weg_(); } g.g.vonHinten = false; } this.katze.geh(q * 500, 900);
        },
        gangTakt(dt) {
            const g = this.gang; if (!g.ziel.bereit) { g.ziel.baue(12); g.warteT = (g.warteT || 0) + dt; return; }
            const k = this.katze; if (!g.t) { g.kx = k.x; g.ky = k.y; k.weg = []; k.sp = null; } g.t += dt / .95; g.ziel.takt(dt);
            { const u = GH.weich(Math.min(1, g.t)); k.x = GH.misch(g.kx, -g.q * 440, u); k.y = GH.misch(g.ky, 905, u); k.hy = -Math.abs(Math.sin(Math.min(1, g.t) * Math.PI * 3)) * 60; }      // the cat hops along through the doorway
            if (g.t >= 1) { this.gang = null; this.raum = g.ziel; this.gaeste = []; k.x = -g.q * 440; k.y = 905; k.weg = []; k.sp = null; k.hy = 0; k.geh(-g.q * GH.von(110, 170), 948); this.betreten(); }
        },
        // ---------- time ----------
        takt(dt) {
            this.t += dt; GH.wetterTakt(dt); L.takt(dt); GH.teilchen.takt(dt); GH.kette.takt(dt); GH.staubTakt(dt); this.pflege();
            if (this.wartet) { if (this.raum.baue(12)) { this.betreten(); } else { return; } }
            let kx = 0; for (const f of GH.finger.values()) { kx += f.x / GH.finger.size; } GH.kamera.x = GH.nah(GH.kamera.x, -kx * .045, 2.4, dt);
            this.raum.takt(dt); this.katze.takt(dt); this.blickT = (this.blickT || 0) - dt; if (this.blickT <= 0) { GH.blick = null; const w = this.gaeste.find(g => g.z === 'spiel' && g.g.da > .4 || g.z === 'raus'); if (w) { GH.blick = { x: w.g.x, y: w.g.y }; } }
            if (this.gang) { this.gangTakt(dt); return; }
            // two children at work? two fingers down at the same time count for half a minute
            if ([...GH.finger.values()].filter(f => !f.hand).length > 1) { this.finger2 = 30; } this.finger2 -= dt;
            for (const g of this.gaeste) { g.takt(dt); } this.gaeste = this.gaeste.filter(g => g.wach);
            if (this.gross) { this.gross.takt(dt); if (this.gross.z === 'weg') { this.gross = null; this.leerT = 0; this.pruefeEnde(); } }
            for (const f of GH.finger.values()) { if (!f.hand && !f.lang && f.seit > .62 && f.weg < 40) { f.lang = true; this.beruehrt(f.x, f.y, f, true); } }
            if (this.festT) { this.festT -= dt; if (this.festT <= 0) { this.festT = 0; GH.blende.zu(0, 500, () => GH.geh('fest')); return; } }
            this.helfe(dt);
        },
        pflege() { const id = this.raum.id, l = [id]; if (this.gang) { l.push(this.gang.n.id); } const w = GH.wegZu(id); if (w && !this.gang) { l.push(GH.nachbar(id, w[0]).id, GH.nachbar(id, -w[0]).id); } if (this.t > .4) { GH.raumPflege(id, l); } if (GH.bildNr % 30 === 0) { GH.geisterPflege(this.gaeste.map(g => g.def.id).concat(this.gross ? [this.gross.id] : [])); if (!GH.geisterKlein.fertig()) { GH.geisterKlein.baue(4); } } else if (this.raum.bereit && !GH.geisterKlein.fertig() && !this.gang) { GH.geisterKlein.baue(3); } },
        // ---------- help: nobody is ever stuck ----------
        helfe(dt) {
            if (GH.nachtFertig()) { return; } this.hilfe += dt; const spielt = this.gaeste.find(g => g.z === 'spiel'), offen = this.gaeste.filter(g => g.z === 'versteckt'), lang = 1 + GH.koennen() * .5;
            if (spielt) {
                // inside a game: the hand shows the right place, later the ghost gives one step for free
                const p = this.hilfe > 15 * lang ? spielt.spiel.ziel() : null; if (this.hilfe > 15 * lang) { this.hand = p; if (this.stufe < 2) { this.stufe = 2; GH.sag(spielt.spiel.art); } } if (this.hilfe > 27 * lang) { const r = spielt.spiel.helfen(); if (r !== false) { spielt.hilfen++; } this.hilfe = (r === false ? 26.6 : 19) * lang; }
            } else if (offen.length) {
                const g = offen[0], d = g.unfug && g.unfug.liste[0], x = d ? d.cx : g.vx, y = d ? d.cy : g.vy;
                if (this.hilfe > 9 && this.stufe < 1) { this.stufe = 1; if (d) { d.wackel(1); ton('zauber', x, { v: .4 }); } else { g.zeichen('guck'); } }
                if (this.hilfe > 14 * lang && this.stufe < 2) { this.stufe = 2; GH.sag(d ? 'hilfeUnfug' : 'hilfeSuchen'); this.katze.geh(K(x + (x > 0 ? -170 : 170), -430, 430), 944, () => { this.katze.zeig(x, y, 7); this.katze.ton('miau'); }); }
                if (this.hilfe > 20 * lang) { if (this.stufe < 3) { this.stufe = 3; GH.sag('hilfeTippen'); } this.hand = { x, y }; }
                if (this.hilfe > 34 * lang) { g.hilfen++; if (d) { g.unfug.heile(d); } else { g.raus(); } this.hilfe = 24 * lang; }
            } else if (!this.gross && !this.gaeste.length) {
                this.leerT += dt; const w = GH.wegZu(this.raum.id); if (!w) { return; } if (this.leerT > 1.6 && !this.leerGesagt) { this.leerGesagt = true; GH.sag('weiter'); this.katze.geh(w[0] * 400, 930, () => this.katze.zeig(w[0] * 640, 640, 60)); }
                if (this.leerT > 8) { this.hand = { x: this.raum.wegX(w[0]), y: 660 }; }
            }
        },
        // ---------- touches ----------
        runter(f) { if (this.gang || this.wartet) { return; } if (GH.ui.triff(f.x, f.y)) { f.art = 'ui'; return; } if (this.gross && this.gross.runter(f)) { f.art = 'griff'; } const l = L.runter(f); if (l && f.art === 'griff') { l.nurLicht = true; } },
        zieh(f, dx, dy) {
            if (f.art === 'griff' && this.gross) { this.gross.zieh(f, dx, dy); }
            // swipe in from the edge: next room
            if (f.art !== 'griff' && Math.abs(f.x0) > GH.breit / 2 - 60 && Math.abs(f.x - f.x0) > 210 && Math.abs(f.y - f.y0) < 160 && f.seit < 1.1 && !f.wisch && !this.gaeste.some(g => g.z !== 'versteckt')) { f.wisch = true; const q = f.x0 > 0 ? 1 : -1; if ((f.x - f.x0) * q < 0) { this.weiter(q); } }
        },
        hoch(f) { L.hoch(f); if (f.art === 'griff' && this.gross) { this.gross.hoch(f); } },
        tipp(f) { if (f.art === 'ui') { GH.ui.tipp(f); return; } if (!f.lang) { this.beruehrt(f.x, f.y, f); } },
        beruehrt(x, y, f) {
            if (this.gang || this.wartet) { return; }
            const licht = f && f.laterne, still = () => { if (licht && !f.lang) { licht.nurLicht = true; licht.t = Math.max(licht.t, STEHT - .8); } };
            const sp = this.gaeste.find(g => g.z === 'spiel'); if (sp) { if (sp.spiel.tipp(x, y)) { still(); return; } sp.spiel.verfehlt(); }
            if (this.gross && (f.art === 'griff' || this.gross.tipp(x, y))) { return; }
            // put right what a ghost has bewitched
            { let best = null, bd = 1e9; for (const g of this.gaeste) { for (const d of g.unfug ? g.unfug.liste : []) { if (d.hex) { const e = GH.abstand(x, y, d.cx, d.cy), r = d.trifft(x, y, 16) || e < 74; if (r && e < bd) { bd = e; best = [g, d]; } const p = d.hex.partner; if (p && p.trifft(x, y, 10) && GH.abstand(x, y, p.cx, p.cy) < bd) { bd = GH.abstand(x, y, p.cx, p.cy); best = [g, d]; } } } } if (best) { best[0].unfug.heile(best[1]); still(); return; } }
            for (const g of this.gaeste) { if (g.z === 'versteckt' && g.guck > 0 && g.g.trifft(x, y, 20)) { g.raus(); return; } }
            // a hiding place counts even if the cat sits in front of it or something else hangs over it
            for (const g of this.gaeste) { const q = g.ding; if (g.z === 'versteckt' && Math.abs(x - q.mx) < Math.max(58, q.def.w / 2) && Math.abs(y - q.my) < Math.max(58, q.def.h / 2)) { q.tu(); if (GH.nutzung) { GH.nutzung.ereignis('ding', this.raum.id + '-' + q.id, 'angetippt'); } if (this.katze.trifft(x, y)) { this.katze.qv += 4; } g.raus(true); return; } }
            if (this.katze.trifft(x, y)) { this.katze.tipp(); const g = this.gaeste.find(q => q.z === 'versteckt'); if (g) { this.katze.zeig(g.vx, g.vy, 2.4); } return; }
            const d = this.raum.triff(x, y);
            for (const q of [-1, 1]) { const wx = this.raum.wegX(q); if (Math.abs(x - wx) < 118 && y > 420 && y < 850 && !this.gaeste.some(g => g.z !== 'versteckt') && !(d && Math.abs(d.mx - x) < Math.abs(wx - x))) { this.weiter(q); return; } }
            if (d) { d.tu(); if (GH.nutzung) { GH.nutzung.ereignis('ding', this.raum.id + '-' + d.id, 'angetippt'); } return; }
            // nothing there: a friendly echo - dust, a soft tone, and a hidden ghost close by giggles
            GH.teilchen.neu('funke', 4, { x, y }); ton('tupf', x, { h: 1.5 - y / 1000 }); const n = this.gaeste.find(q => q.z === 'versteckt' && GH.abstand(x, y, q.vx, q.vy) < 260); if (n && n.zeichenT > .6) { n.zeichenT = .3; }
        },
        // ---------- picture ----------
        zeichne(b, dt) {
            const g = this.gang, W = GH.breit + 150; GH.hinweis = 0; const w = GH.wegZu(this.raum.id); this.pulsQ = !this.gaeste.length && !this.gross && w ? w[0] : 0;
            if (g && g.t > 0) {
                const k = GH.weich(g.t), e = g.n.e, h = e > 0 ? 1 : e < 0 ? -1 : 0, bog = Math.sin(k * Math.PI) * 0; GH.stimmungSetzen(GH.stimmungFuer(this.raum.def), GH.stimmungFuer(g.ziel.def), k); const ax = -g.q * k * W, bx = g.q * (1 - k) * W, ay = h * k * 420 + bog, by = -h * (1 - k) * 420;
                this.raum.zeichne(b, ax, ay); g.ziel.zeichne(b, bx, by); if (h) { for (let i = -6; i <= 6; i++) { for (const [x, y] of [[ax, ay - 1000], [ax, ay + 1000], [bx, by - 1000], [bx, by + 1000]]) { if (Math.abs(x + i * 146) < GH.breit / 2 + 90 && y > -1000 && y < 1000) { b.bild('welt', GH.gemein.b.mauer, x + i * 146, y, { z: .4, dick: .4 }); } } } }      // masonry between the floors
                b.bild('welt', GH.gemein.b.mauer, (ax + bx) / 2, Math.min(ay, by) - 60, { z: .5, dick: .4, sx: 1.12, sy: 1.6 }); this.katze.zeichne(b, 0, .2);
            } else {
                GH.stimmungSetzen(GH.stimmungFuer(this.raum.def), null, 0);
                // searching games: the room steps back a little, the candidates stand in the light
                { const sp = this.gaeste.find(x => x.z === 'spiel'), f = sp && sp.spiel.fokus || 0; this.fokus = GH.nah(this.fokus || 0, f, 3, dt || .016); const S = GH.bild.stimmung, q = 1 - this.fokus; if (this.fokus > .01) { S.oben = S.oben.map(v => v * q); S.unten = S.unten.map(v => v * q); S.mond = [S.mond[0], S.mond[1], S.mond[2], S.mond[3] * q]; } this.raum.dimm = 1 - this.fokus * 1.35; }
                this.raum.zeichne(b, 0, 0); if (this.wartet) { return; } for (const x of this.gaeste) { x.zeichne(b, 0); } if (this.gross) { this.gross.zeichne(b); } this.katze.zeichne(b, 0);
            }
            GH.lampionsZeichne && GH.lampionsZeichne(b, this.raum); L.licht(b); GH.staubZeichne(b); GH.teilchen.zeichne(b); L.male(b); GH.kette.zeichne(b);
            for (const f of GH.kette.flug) { if (f.t > 0) { const k = GH.weich(f.t), x = GH.misch(f.x, f.x1, k) + Math.sin(k * Math.PI) * 90 * (f.x1 > f.x ? -1 : 1), y = GH.misch(f.y, f.y1, k); b.bild('glanz', GH.gemein.halo, x, y, { sx: .7, sy: .7, a: .9, ton: f.farbe }); b.bild('glanz', GH.gemein.teil('stern', 0), x, y, { sx: 1.5, sy: 1.5, rot: k * 9, a: 1, ton: f.farbe }); if (GH.zufall() < .6) { GH.teilchen.neu('funke', 1, { x, y, streu: .2 }); } } }
            void dt;
        },
        oberflaeche(b) { if (this.wartet) { GH.warteBild(b); return; } GH.ui.zeichne(b, ['haus']); if (this.hand && !this.gang) { GH.handZeichne(b, this.hand.x, this.hand.y); } }
    };
    GH.puls = q => sz.pulsQ === q && GH.szene === sz ? .5 + .5 * Math.sin(GH.zeit * 4) : 0; void RAND;

    // ---------- dust in the light ----------
    const staub = []; GH.staubTakt = dt => { const n = 90 * GH.bild.q.teilchen; while (staub.length < n) { staub.push({ x: GH.von(-900, 900), y: GH.von(60, 960), vx: 0, vy: 0, p: GH.von(0, 9), r: GH.von(.05, .13) }); } staub.length = Math.min(staub.length, Math.ceil(n)); for (const s of staub) { let wx = Math.sin(GH.zeit * .3 + s.p * 3) * 9, wy = Math.cos(GH.zeit * .24 + s.p * 5) * 7 - 3; for (const f of GH.finger.values()) { const d = GH.abstand(s.x, s.y, f.x, f.y); if (d < 150) { const k = (1 - d / 150) * .5; wx += f.vx * k; wy += f.vy * k; } } s.vx = GH.nah(s.vx, wx, 2.5, dt); s.vy = GH.nah(s.vy, wy, 2.5, dt); s.x += s.vx * dt; s.y += s.vy * dt; if (s.x < -950) { s.x += 1900; } if (s.x > 950) { s.x -= 1900; } if (s.y < 40) { s.y += 920; } if (s.y > 980) { s.y -= 920; } } };
    GH.staubZeichne = b => { const h = GH.gemein.halo; for (const s of staub) { let a = .05; for (const l of L.l) { const d = GH.abstand(s.x, s.y, l.x, l.y - 40); if (d < 380) { a += (1 - d / 380) * .55 * l.k; } } for (const f of sz.raum && sz.raum.def.fenster || []) { if (f.strahl) { const y = s.y - f.y - f.h / 2; if (y > 0 && y < 560 && Math.abs(s.x - f.x - f.strahl * y * .62) < f.w * .6) { a += .26; } } } b.bild('glanz', h, s.x, s.y, { sx: s.r, sy: s.r, a: Math.min(.8, a * (.7 + .3 * Math.sin(GH.zeit * 2 + s.p))), ton: [1, .9, .72] }); } };

    // ---------- pointing hand, waiting picture, iris ----------
    GH.handZeichne = (b, x, y) => { const t = GH.zeit * 1.5 % 1, d = t < .4 ? GH.weich(t / .4) : 1 - GH.weich((t - .4) / .6), G = GH.gemein.b, r = GH.zeit * 1.5 % 1; b.bild('glanz', G.ring, x, y, { sx: .4 + r * 1.3, sy: .4 + r * 1.3, a: (1 - r) * .8, ton: [1, .9, .6] }); b.bild('ui', G.hand, x + 26 - d * 26, y + 34 - d * 34, { sx: 1.05 - d * .08, sy: 1.05 - d * .08, rot: -.22, a: 1 }); };
    GH.warteBild = b => { const G = GH.gemein.b; for (let i = 0; i < 5; i++) { const a = GH.zeit * 2 + i * 1.257; b.bild('ui', G['t:stern:0'], Math.cos(a) * 70, 500 + Math.sin(a) * 70, { sx: 1, sy: 1, rot: a, a: .9 }); } };
    GH.blende = { t: 0, ziel: 0, dann: null, x: 0, y: 500,
        zu(x, y, dann) { if (this.ziel) { return; } this.x = x; this.y = y; this.ziel = 1; this.dann = dann; ton('husch', x, { v: .4 }); }, auf(x, y) { if (x != null) { this.x = x; this.y = y; } this.t = 1; this.ziel = 0; this.dann = null; },
        takt(dt) { if (this.ziel && this.t < 1) { this.t = Math.min(1, this.t + dt / .55); if (this.t >= 1 && this.dann) { const d = this.dann; this.dann = null; d(); } } else if (!this.ziel && this.t > 0 && !(GH.szene && GH.szene.wartet)) { this.t = Math.max(0, this.t - dt / .7); } const B = GH.bild.blende; if (B) { B.x = this.x / GH.breit + .5; B.y = this.y / 1000; B.an = this.t > 0 ? 1 : 0; B.r = (1 - GH.weich(this.t)) * 1.25 - .05; } } };
    GH.an('takt', dt => GH.blende.takt(dt));
})();
