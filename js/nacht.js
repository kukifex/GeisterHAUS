/* GeisterHAUS - nacht.js: which ghosts are awake tonight, where they hide, weather and light. Saved in GH.stand.nacht.
   nacht = { nr, wetter, fest (lantern festival), geister: [{ id, raum, ding, da }], gross: { id, raum, da } } */
(function () {
    'use strict';
    const GH = window.GH;
    // round trip through the house: left = back, right = on. etage decides whether the way out is a staircase up, down or a passage
    GH.RUNDWEG = ['halle', 'kueche', 'speisekammer', 'keller', 'gewaechshaus', 'musikzimmer', 'bibliothek', 'turm', 'dachboden', 'kinderzimmer', 'schlafzimmer', 'bad'];
    const ETAGE = { halle: 1, kueche: 1, speisekammer: 1, keller: 0, gewaechshaus: 1, musikzimmer: 2, bibliothek: 2, turm: 4, dachboden: 3, kinderzimmer: 2, schlafzimmer: 2, bad: 2 };
    GH.nachbar = (id, q) => { const n = GH.RUNDWEG.length, i = GH.RUNDWEG.indexOf(id); if (i < 0) { return null; } const z = GH.RUNDWEG[(i + q + n) % n], e = ETAGE[z] - ETAGE[id]; return { id: z, art: e > 0 ? 'hoch' : e < 0 ? 'runter' : 'eben', e }; };
    // shortest way through the house to the next room where somebody is still awake: [direction, steps, room]
    GH.wegZu = von => { const n = GH.RUNDWEG.length, i = GH.RUNDWEG.indexOf(von); for (let s = 1; s <= n / 2; s++) { for (const q of [1, -1]) { const r = GH.RUNDWEG[(i + q * s + n * 2) % n]; if (GH.wachIn(r)) { return [q, s, r]; } } } return null; };

    GH.verstecke = raum => GH.raeume[raum].dinge.filter(d => d.versteck !== false).map(d => d.id);
    GH.neueNacht = () => {
        const alt = GH.stand.nacht, A = GH.stand.album, nr = (GH.stand.naechte || 0) + 1;
        // big ghost: the ones not met yet first
        const G = Object.values(GH.grosse), frisch = G.filter(g => !GH.stand.gross[g.id]), gr = GH.eins(frisch.length ? frisch : G.filter(g => !alt || !alt.gross || g.id !== alt.gross.id)) || G[0];
        // seven small ones: mostly new ones, some old friends; at most two in one room, none with the big one
        const alle = GH.mische(GH.geisterFolge).map(id => GH.geister[id]), neu = alle.filter(g => !A[g.id]), bekannt = alle.filter(g => A[g.id]), w = [], proRaum = {}; const zahl = nr === 1 ? 5 : 7;
        const nimm = (l, bis) => { for (const g of l) { if (w.length >= bis) { return; } if (w.some(x => x.id === g.id)) { continue; } let r = g.raum; if (A[g.id] && GH.zufall() < .35) { r = GH.eins(GH.RUNDWEG); }          // old friends like to visit other rooms
            if (r === gr.raum || (proRaum[r] || 0) >= 2) { continue; } proRaum[r] = (proRaum[r] || 0) + 1; w.push({ id: g.id, raum: r, da: false }); } };
        if (nr === 1 && gr.raum !== 'halle') { nimm(neu.filter(g => g.raum === 'halle'), 1); }
        nimm(neu, zahl - (bekannt.length ? 2 : 0)); nimm(bekannt, zahl); nimm(neu, zahl);
        const besetzt = {}; for (const g of w) { const def = GH.geister[g.id], V = GH.verstecke(g.raum), lieb = def.raum === g.raum ? (def.ort || []).filter(o => V.includes(o)) : []; const frei = l => l.filter(o => !(besetzt[g.raum] || []).includes(o)); const a = frei(lieb), b = frei(V); g.ding = a.length && GH.zufall() < .62 ? GH.eins(a) : GH.eins(b.length ? b : V); (besetzt[g.raum] = besetzt[g.raum] || []).push(g.ding); }
        const wetter = nr === 1 ? 'klar' : GH.eins(['klar', 'klar', 'regen', 'gewitter', 'schnee', 'vollmond', 'wolken'].filter(x => !alt || x === 'klar' || x !== alt.wetter));
        const B = GH.mische(['ballons', 'geschenk', 'kronen', 'limo', 'trompete', 'kugel', 'kekse']); w.forEach((g, i) => { g.beute = B[i % B.length]; });      // what each of them has pinched for the party
        GH.stand.nacht = { nr, wetter, fest: nr % 4 === 0, geister: w, gross: { id: gr.id, raum: gr.raum, da: false }, begruesst: false }; GH.sichern(); return GH.stand.nacht;
    };
    // a saved night must fit the rooms of this version
    GH.nachtHolen = () => { const n = GH.stand.nacht; const ok = n && n.geister && n.geister.every(g => GH.geister[g.id] && GH.raeume[g.raum] && GH.verstecke(g.raum).includes(g.ding)) && n.gross && GH.grosse[n.gross.id]; return ok && !n.vorbei ? n : GH.neueNacht(); };
    GH.wachIn = raum => { const n = GH.stand.nacht; return n ? n.geister.filter(g => g.raum === raum && !g.da).length + (n.gross.raum === raum && !n.gross.da ? 1 : 0) : 0; };
    GH.nachtFertig = () => { const n = GH.stand.nacht; return n && n.gross.da && n.geister.every(g => g.da); };

    // ---------- light: room mood x courage x weather ----------
    const GRUND = JSON.parse(JSON.stringify(GH.bild.stimmung));
    const MUT = { kuschelig: 1.36, normal: 1.02, mutig: .74 };
    const WETTER = { klar: [1, 1, 1, 1], wolken: [.92, .92, .98, .7], regen: [.86, .92, 1.02, .6], gewitter: [.86, .88, 1.04, .7], schnee: [1.04, 1.08, 1.12, 1.1], vollmond: [1.02, 1.04, 1.12, 1.5] };
    let blitz = 0, blitzT = 6;
    GH.stimmungFuer = (def, wetter) => { const s = Object.assign({}, GRUND, def && def.stimmung), k = MUT[GH.einst.mut] || 1.36, w = WETTER[wetter || GH.wetter || 'klar'] || WETTER.klar, m = f => f.slice(0, 3).map((v, i) => v * k * w[i]); return Object.assign({}, s, { oben: m(s.oben), unten: m(s.unten), mond: [s.mond[0], s.mond[1], s.mond[2], (s.mond[3] == null ? .55 : s.mond[3]) * w[3] * (.7 + k * .3)] }); };
    GH.stimmungSetzen = (a, b, t) => { const S = GH.bild.stimmung, m = (x, y) => Array.isArray(x) ? x.map((v, i) => v + (y[i] - v) * t) : x + (y - x) * t; for (const k in a) { S[k] = b && t > 0 ? m(a[k], b[k]) : a[k]; } if (blitz > .01) { S.oben = S.oben.map((v, i) => v + blitz * [.10, .12, .2][i]); } };
    // sheet lightning without thunder: one slow glow behind the clouds, about a second long
    GH.wetterTakt = dt => { if (GH.wetter !== 'gewitter') { blitz = 0; return; } blitzT -= dt; if (blitzT < 0) { blitzT = GH.von(7, 14); GH.blitzAb = GH.zeit; } const t = GH.zeit - (GH.blitzAb || -9); blitz = t < 1.8 ? Math.sin(t / 1.8 * Math.PI) ** 2 : 0; };
    // rain, snow and glowing clouds behind the panes
    GH.wetterFenster = (b, f, ox, oy) => {
        const w = GH.wetter, G = GH.gemein; if (blitz > .01) { b.bild('glanz', G.halo, f.x + ox, f.y + oy + f.h * .3, { sx: f.w / 150, sy: f.h / 200, a: blitz * .5, ton: [.7, .78, 1] }); }
        const n = w === 'regen' || w === 'gewitter' ? 16 : w === 'schnee' ? 13 : 0; if (!n) { return; } const sp = w === 'schnee' ? G.teil('flocke', 0) : G.b.weiss;
        for (let i = 0; i < n * GH.bild.q.teilchen; i++) { const p = (i * .618 + .1) % 1, v = w === 'schnee' ? .10 + p * .06 : .9 + p * .5, y = (GH.zeit * v + i * .37) % 1, x = (p + (w === 'schnee' ? Math.sin(GH.zeit * .8 + i) * .04 : y * .06)) % 1, a = Math.min(1, y * 8, (1 - y) * 8); const X = f.x + ox + (x - .5) * f.w * .84, Y = f.y + oy + f.h * .06 + y * f.h * .8; if (w === 'schnee') { b.bild('glanz', sp, X, Y, { sx: .24 + p * .2, sy: .24 + p * .2, a: a * .8, rot: GH.zeit * .5 + i }); } else { b.bild('glanz', sp, X, Y, { sx: .28, sy: 3.4, rot: .12, a: a * .26, ton: [.7, .85, 1] }); } }
    };
})();
