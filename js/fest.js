/* GeisterHAUS - fest.js: the end of every night. All guests climb out of the lantern, dance around the cake - and then everybody falls asleep.
   Touching = nonsense and confetti. Phases: kommen -> tanz (about 45 s) -> muede -> schlaf -> next night */
(function () {
    'use strict';
    const GH = window.GH, K = GH.klemm, O = GH.form;
    GH.gemeinDazu([{ id: 'torte', w: 330, h: 300, ax: 165, ay: 290, male: s => {
        s.form(O.oval(165, 276, 158, 18), { f: ['#fff6e4', '#d8c0e0'], l: 5, h: .5 }); const e = (x, y, w, h, f, g) => { s.form(`M${x} ${y}V${y + h}C${x} ${y + h + 22} ${x + w} ${y + h + 22} ${x + w} ${y + h}V${y}Z`, { f: { x: [GH.farbe.hell(f, .3), f, GH.farbe.dunkel(f, .2)] }, l: 5, h: .7, w: 'rolle' }); s.form(O.oval(x + w / 2, y, w / 2, 17), { f: GH.farbe.hell(f, .45), l: 5, h: .95 }); let d = `M${x} ${y}`; const n = Math.round(w / 34); for (let i = 0; i < n; i++) { const a = x + i * w / n, b = w / n, t = i % 2 ? 40 : 26; d += `C${a} ${y + t + 10} ${a + b} ${y + t + 10} ${a + b} ${y + (i === n - 1 ? 0 : 12)}`; } s.form(d + `C${x + w} ${y + 22} ${x} ${y + 22} ${x} ${y}Z`, { f: g, l: 4, h: .95, g: .6, w: 'kissen' }); };
        e(28, 200, 274, 62, '#ff9fc4', '#fff6e4'); e(68, 132, 194, 60, '#8fe0d0', '#fff0b8'); e(108, 74, 114, 50, '#b8a4ff', '#ffd9ec'); for (const [x, y, f] of [[52, 240, '#ffd35c'], [104, 250, '#8fd8ff'], [165, 254, '#ffd35c'], [226, 250, '#8fd8ff'], [278, 240, '#ffd35c'], [100, 176, '#ff8f9f'], [165, 184, '#ffffff'], [230, 176, '#ff8f9f']]) { s.tupf(x, y, 11, f, { l: 3.5, w: 'kugel', h: 1, g: .8 }); }
        for (const [x, f] of [[132, '#ff8f9f'], [165, '#ffd35c'], [198, '#8fd8ff']]) { s.form(O.kasten(x - 6, 34, 12, 44, 4), { f, l: 3.5, h: 1 }); s.form(`M${x} 6C${x + 9} 20 ${x + 9} 32 ${x} 34C${x - 9} 32 ${x - 9} 20 ${x} 6Z`, { f: ['#ff9f3a', '#fff3b8'], l: 0, e: 1, h: 1 }); } } }]);
    const sz = GH.szenen.fest = {
        start() {
            const n = GH.stand.nacht; this.t = 0; this.z = 'kommen'; this.zt = 0; this.r = GH.raumHolen('halle'); this.wartet = !this.r.bereit; this.nr = 0; this.sprung = 0; GH.laternen.leeren(); GH.teilchen.l.length = 0; GH.kamera = { x: 0 }; GH.blende.auf(0, 500); GH.wetter = n.wetter;
            this.g = [...n.geister.map(x => ({ def: GH.geister[x.id] })), { def: GH.grosse[n.gross.id], gross: true }]; this.g.forEach((e, i) => { const g = e.g = new GH.Geist(e.def); g.x = 0; g.y = 760; g.da = 0; g.gr = .2; e.ab = .5 + i * .42; const k = this.g.length - 1, halb = Math.ceil(k / 2), li = i < halb, m = li ? halb : k - halb, j = li ? i : i - halb, a = e.gross ? 0 : (li ? -1 : 1) * (.42 + .62 * (m < 2 ? .5 : (li ? m - 1 - j : j) / (m - 1))); e.a = a; e.hx = e.gross ? 0 : a * 500; e.hy = e.gross ? 330 : 540 - Math.cos(a * 1.5) * 120 + (i % 2) * 66; e.ziel = e.gross ? (e.def.gr || 1) * .72 : .86; });
            this.katze = new GH.Katze(); this.katze.x = -300; this.katze.y = 950; if (GH.nutzung) { GH.nutzung.aktiv('raum', 'fest'); } this.gesagt = 0;
        },
        ende() { GH.ton && GH.ton.musik(null); GH.laternen.leeren(); },
        phase(z) { this.z = z; this.zt = 0; },
        takt(dt) {
            if (this.wartet) { if (this.r.baue(14)) { this.wartet = false; } return; } this.t += dt; this.zt += dt; const T = GH.teilchen; GH.laternen.takt(dt); T.takt(dt); this.r.takt(dt); this.katze.takt(dt); GH.staubTakt(dt); for (const e of this.g) { GH.geistBild(e.def.id); }
            const takt = this.t * 2.73 * Math.PI, schlaf = this.z === 'schlaf' || this.z === 'muede';
            this.g.forEach((e, i) => {
                const g = e.g; if (this.t < e.ab) { return; } if (!e.da) { e.da = true; GH.ton.spiel('plopp', { h: .8 + i * .07 }); T.neu('stern', 7, { x: 0, y: 760 }); g.miene('begeistert', 1.4); g.kicher(.5); } g.da = GH.nah(g.da, 1, 8, dt); g.gr = GH.nah(g.gr, e.ziel * (schlaf ? .84 : 1), 3, dt); g.glueh = GH.nah(g.glueh, schlaf ? .12 : .55, 2, dt);
                if (!schlaf) { const k = Math.sin(takt / 2 + i * 1.1); g.zu(e.hx + k * 34, e.hy - Math.abs(Math.sin(takt / 2 + i * .5)) * 46, 460, dt); g.ruheMiene = i % 3 ? 'lacht' : 'kichert'; if (this.z === 'tanz' && !g.q && GH.zufall() < dt * .16) { g.mach(GH.eins(['tanzen', 'drehen', 'purzeln', 'hopsen', ...(e.def.quatsch || [])])); } }
                else { const x = e.gross ? 0 : e.a * 545, y = e.gross ? 520 : 800 + (i % 2) * 56 - (Math.abs(x) < 220 ? 0 : 0); g.zu(x, y + Math.sin(this.t * 1.1 + i) * 6, 170, dt); g.ruheMiene = this.z === 'schlaf' || this.zt > 2 + i * .5 ? 'schlaeft' : 'gaehnt'; if (g.ruheMiene === 'schlaeft' && GH.zufall() < dt * .5) { T.neu('zett', 1, { x: g.x + 40, y: g.y - 70 }); } }
                g.takt(dt); if (schlaf && g.ruheMiene === 'schlaeft') { g.pose.rot = (i % 2 ? .16 : -.16); g.pose.sy = 1 + Math.sin(this.t * 1.8 + i) * .035; }
            });
            if (this.z === 'kommen' && this.zt > 1.2 && this.gesagt < 1) { this.gesagt = 1; GH.sag('fest'); } if (this.z === 'kommen' && this.zt > 5) { this.phase('tanz'); }
            if (this.z === 'tanz') { if (GH.zufall() < dt * 7 * GH.bild.q.teilchen) { T.neu('konfetti', 1, { x: GH.von(-640, 640), y: 40, vy: 60, streu: .3, g: 90, t: 5 }); } if (GH.zufall() < dt * .8) { T.neu('note', 1, { x: GH.von(-500, 500), y: 420 }); } if (this.zt > 40) { this.phase('muede'); GH.ton.musik('schlaf'); GH.sag('muede'); this.katze.geh(150, 948); this.g.forEach((e, i) => setTimeout(() => { if (GH.szene === sz) { GH.ton.spiel('gaehn', { v: .4, h: .8 + i * .08, pan: e.g.x / 700 }); } }, 600 + i * 700)); } }
            if (this.z === 'muede' && this.zt > 9) { this.phase('schlaf'); this.katze.schlaf = 1; GH.sag('guteNacht'); } if (this.z === 'schlaf' && this.zt > 7 && !this.weg) { this.weg = true; this.fertig(); }
        },
        fertig() { const n = GH.stand.nacht; if (!n.vorbei) { n.vorbei = true; GH.stand.naechte = (GH.stand.naechte || 0) + 1; GH.sichern(); GH.melde('nachtFertig'); if (GH.nutzung) { GH.nutzung.ereignis('nacht', 'nacht', 'fertig'); } } GH.blende.zu(0, 500, () => { this.weg = false; GH.geh('haus'); }); },
        knopf() { this.fertig(); },
        runter(f) { if (this.wartet) { return; } if (GH.ui.triff(f.x, f.y)) { f.art = 'ui'; return; } GH.laternen.runter(f); this.stups(f.x, f.y); }, hoch(f) { GH.laternen.hoch(f); }, tipp(f) { if (f.art === 'ui') { GH.ui.tipp(f); } },
        stups(x, y) {
            const T = GH.teilchen, schlaf = this.z === 'schlaf' || this.z === 'muede'; for (const e of this.g) { if (e.da && e.g.trifft(x, y, 10)) { e.g.stups(x, y, schlaf ? .5 : 1.3); if (schlaf) { GH.ton.spiel('schnarch', { v: .3, h: e.def.lachen.h }); T.neu('zett', 2, { x: e.g.x, y: e.g.y - 60 }); } else { e.g.kicher(.9); if (!e.g.q) { e.g.mach(GH.eins(e.def.quatsch && e.def.quatsch.length ? e.def.quatsch : ['tanzen', 'drehen'])); } T.neu(e.def.teilchen, 6, { x: e.g.x, y: e.g.y }); } return; } }
            if (this.katze.trifft(x, y)) { this.katze.tipp(); return; } if (Math.abs(x) < 170 && y > 640) { if (!schlaf) { GH.ton.spiel(GH.eins(['schmatz', 'zauber', 'happs'])); T.neu('kruemel', 9, { x, y }); T.neu('stern', 8, { x: 0, y: 680, vy: -200 }); this.sprung = 1; } return; } const d = this.r.triff(x, y); if (d && !schlaf) { d.tu(); } else if (!schlaf) { T.neu('konfetti', 12, { x, y }); GH.ton.spiel('xylofon', { v: .4, h: 1.4 - y / 1400, pan: x / 700 }); } else { T.neu('funke', 3, { x, y }); GH.ton.spiel('tupf', { h: .8 }); }
        },
        zeichne(b) {
            const S = GH.stimmungFuer(GH.raeume.halle), G = GH.gemein.b, nacht = this.z === 'schlaf' ? K(.5 + this.zt / 5, 0, 1) : this.z === 'muede' ? K(this.zt / 9, 0, .5) : 0; GH.stimmungSetzen(S, Object.assign({}, S, { oben: S.oben.map((v, i) => v * [.55, .62, .85][i]), unten: S.unten.map((v, i) => v * [.55, .62, .85][i]), saettigung: 1 }), nacht); if (this.wartet) { return; } this.r.zeichne(b, 0, 0);
            const h = 1 - nacht; if (h > .05) { for (let i = 0; i < 4; i++) { const a = this.t * .7 + i * 1.571, x = Math.sin(a) * 560, y = 460 + Math.cos(a * 1.3) * 230, f = GH.LICHTFARBEN[(i * 2 + 1) % 8]; b.licht(x, y, .5, 380, f, 1.05 * h, false); } }
            const n = 14, w = GH.breit + 40; for (let i = 0; i < n; i++) { const u = (i + .5) / n, x = (u - .5) * w, y = 66 + Math.sin(u * Math.PI * 3) ** 2 * 62, f = GH.LICHTFARBEN[i % 8], p = .6 + .4 * Math.sin(this.t * 3 + i * 2); b.bild('vorn', G.lampion, x, y - 26, { sx: .5, sy: .5, rot: Math.sin(this.t + i) * .1, ton: f.map(v => (.35 + v * .7) * (.55 + h * .45)) }); b.bild('glanz', G.halo, x, y, { sx: .7, sy: .7, a: .45 * p * (.4 + h * .6), ton: f }); }
            this.sprung = Math.max(0, this.sprung - .04); b.bild('welt', G.torte, 0, 966, { z: .66, dick: .2, sx: 1 + this.sprung * .08, sy: 1 - this.sprung * .10 }); b.licht(0, 690, .85, 330, [1, .75, .4], .9 * (h * .7 + .3), false);
            for (const e of this.g) { if (e.da) { if (!e.gross || nacht < 2) { b.licht(e.g.x, e.g.y, .5, 260, e.g.farbe, .35 + e.g.glueh * .5, false); e.g.zeichne(b); } } } this.katze.zeichne(b, 0); GH.laternen.licht(b); GH.staubZeichne(b); GH.teilchen.zeichne(b); GH.laternen.male(b);
        },
        oberflaeche(b) { if (this.wartet) { GH.warteBild(b); return; } GH.ui.zeichne(b, ['haus']); }
    };
})();
