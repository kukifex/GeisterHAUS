/* Helpers for the scripted tests. A test file sets window.BILDER = async h => { const T = window.PRUEF(h); ... T.fertig(); }
   T.ok(text, condition, more) notes a check. T.lauf(sec, fn) plays on (30 steps per second), T.bis(fn, sec) until fn() is true: returns the seconds, -1 = never.
   T.tipp(x, y) = one short tap, T.halte([[x, y], ...]) = fingers that stay, T.los() lifts them. */
window.PRUEF = h => {
    const GH = window.GH, log = [], T = {}; let rot = 0, nr = 500, letzte = performance.now(); const DT = 1 / 30;
    T.ok = (t, b, m) => { if (!b) { rot++; } log.push((b ? 'ok   ' : 'FEHL ') + t + (m == null ? '' : ' (' + m + ')')); return b; };
    T.pause = async () => { if (performance.now() - letzte > 400) { letzte = performance.now(); await new Promise(r => setTimeout(r)); } };
    T.takt = () => { GH.bildNr++; GH.takt(DT); };
    T.lauf = async (s, fn) => { for (let t = 0; t < s; t += DT) { T.takt(); if (fn) { fn(t); } await T.pause(); } };
    T.bis = async (fn, s, je) => { for (let t = 0; t < s; t += DT) { if (fn()) { return Math.round(t * 10) / 10; } T.takt(); if (je) { je(t); } await T.pause(); } return fn() ? s : -1; };
    T.runter = (x, y, id) => { const i = id || nr++; GH.beruehre('runter', i, x, y); return i; }; T.hoch = i => GH.beruehre('hoch', i); T.zieh = (i, x, y) => GH.beruehre('zieh', i, x, y);
    T.tipp = async (x, y) => { const i = T.runter(x, y); T.takt(); T.takt(); T.hoch(i); }; T.tippSofort = (x, y) => { const i = T.runter(x, y); GH.takt(DT); T.hoch(i); };
    T.halte = l => l.map(p => T.runter(p[0], p[1])); T.los = l => { for (const i of l || [...GH.finger.keys()]) { T.hoch(i); } };
    T.raum = async (id, mehr) => { GH.blende.ziel = 0; GH.geh('raum', Object.assign({ raum: id }, mehr)); await T.bis(() => !GH.szene.wartet, 20); };
    T.fertig = m => { GH.ergebnis = Object.assign({ ok: !rot && !GH.fehler.length, rot, log }, m); };
    // plays like a child that knows what to do, one tap at a time (lanterns only where the game asks for them): call it about every 5th step
    T.klug = s => { const u = s.gaeste.find(g => g.z === 'spiel'); if (u) { const p = u.spiel.art === 'haschen' ? (u.spiel.z === 'da' ? u.g : null) : u.spiel.ziel(); if (p) { T.tippSofort(p.x, p.y); } return; } if (s.gaeste.some(g => g.z !== 'versteckt')) { return; } const g = s.gaeste[0]; if (!g) { return; } const d = g.unfug && g.unfug.liste[0]; if (d) { T.tippSofort(d.cx, d.cy); } else { T.tippSofort(g.vx, g.vy); } };
    void h; return T;
};
