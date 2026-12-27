/* GeisterHAUS - ui.js: the few buttons (painted, no text) and the parents' page (HTML, behind the gear: hold for 3 seconds). */
(function () {
    'use strict';
    const GH = window.GH;
    const ORT = { knobel: () => [-GH.breit / 2 + 100, 896], haus: () => [-GH.breit / 2 + 82, 88], album: () => [GH.breit / 2 - 214, 88], rad: () => [GH.breit / 2 - 80, 80], zurueck: () => [-GH.breit / 2 + 82, 88], links: () => [-GH.breit / 2 + 86, 540], rechts: () => [GH.breit / 2 - 86, 540] };
    const BILD = { knobel: 'k-knobel', haus: 'k-haus', album: 'k-album', rad: 'k-rad', zurueck: 'k-zurueck', links: 'k-zurueck', rechts: 'k-zurueck' };
    const U = GH.ui = { da: [], druck: {}, rad: 0,
        zeichne(b, liste) { U.da = liste; for (const n of liste) { const [x, y] = ORT[n](), d = U.druck[n] || 0, k = (n === 'rad' ? .78 : .98) * (1 - d * .12 + (n === 'album' && U.neu > 0 ? Math.sin(GH.zeit * 6) * .06 : 0)); b.bild('ui', GH.gemein.b[BILD[n]], x, y, { sx: k * (n === 'rechts' ? -1 : 1), sy: k, rot: n === 'rad' ? U.rad * 2 : 0, a: n === 'rad' ? .82 : 1 }); if (n === 'knobel') { const s = GH.knobel(); for (let i = 0; i < 3; i++) { const an = i < s; b.bild('ui', GH.gemein.b['stern-form'], x + (i - 1) * 37, y + 46 + (i === 1 ? 7 : 0), { sx: .36, sy: .36, ton: an ? [1, 1, 1] : [.30, .26, .5], rot: an ? Math.sin(GH.zeit * 2 + i) * .1 : 0 }); } }
            if (n === 'rad' && U.rad > 0) { b.bild('ui', GH.gemein.b.ring, x, y, { sx: .8 * U.rad, sy: .8 * U.rad, a: .9, ton: [1, .85, .5] }); } } },
        triff(x, y) { for (const n of U.da) { const [a, c] = ORT[n](); if (GH.abstand(x, y, a, c) < 68) { return n; } } return null; },
        tipp(f) { const n = U.triff(f.x, f.y); if (!n) { return; } U.druck[n] = 1; GH.ton && GH.ton.spiel('klopf', { pan: f.x / 700 }); const s = GH.szene; if (s && s.knopf) { s.knopf(n, f); } else if (n === 'haus' || n === 'zurueck') { const [x, y] = ORT[n](); GH.blende.zu(x, y, () => GH.geh('haus')); } },
        takt(dt) { for (const k in U.druck) { U.druck[k] = Math.max(0, U.druck[k] - dt * 5); } let an = false; if (U.da.includes('rad')) { const [x, y] = ORT.rad(); for (const f of GH.finger.values()) { if (GH.abstand(f.x, f.y, x, y) < 80 && GH.abstand(f.x0, f.y0, x, y) < 80) { an = true; } } } U.rad = an ? U.rad + dt / 3 : Math.max(0, U.rad - dt * 2); if (U.rad >= 1) { U.rad = 0; for (const id of [...GH.finger.keys()]) { GH.finger.delete(id); } GH.eltern.auf(); } } };
    GH.an('takt', dt => U.takt(dt));

    // ---------- parents' page ----------
    const $ = id => document.getElementById(id);
    GH.eltern = {
        auf() { const e = GH.einst; for (const k of ['ton', 'musik', 'stimme']) { $('e-' + k).checked = e[k]; } $('e-mut').value = e.mut; $('e-knobel').value = String(GH.knobel()); $('e-qualitaet').value = ['auto', 'hoch', 'spar'].includes(e.qualitaet) ? e.qualitaet : 'auto'; $('e-version').textContent = 'Fassung ' + (window.FRISCH && FRISCH.zustand !== 'aus' ? FRISCH.text() : GH.VERSION); $('e-stand').textContent = Object.keys(GH.stand.album).length + ' von ' + GH.geisterFolge.length + ' Geistern und ' + Object.keys(GH.stand.gross).length + ' von ' + Object.keys(GH.grosse).length + ' großen Geistern im Album, ' + (GH.stand.naechte || 0) + ' Nächte gefeiert.'; $('eltern').hidden = false; GH.melde('eltern', true); },
        zu() { $('eltern').hidden = true; GH.einstSichern(); GH.melde('eltern', false); },
        start() {
            for (const k of ['ton', 'musik', 'stimme']) { $('e-' + k).addEventListener('change', ev => { GH.einst[k] = ev.target.checked; GH.einstSichern(); if (GH.ton) { GH.ton.einstellen(); } if (k === 'stimme' && !ev.target.checked) { GH.stimme.stop(); } }); }
            $('e-mut').addEventListener('change', ev => { GH.einst.mut = ev.target.value; GH.einstSichern(); });
            $('e-knobel').addEventListener('change', ev => { GH.einst.knobel = +ev.target.value; GH.einstSichern(); });
            $('e-qualitaet').addEventListener('change', ev => { const q = ev.target.value; GH.einst.qualitaet = q; GH.einst.stufe = q === 'hoch' ? 4 : q === 'spar' ? 1 : 3; GH.einstSichern(); GH.bild.groesse(); });
            $('e-zu').addEventListener('click', () => GH.eltern.zu()); $('e-neu').addEventListener('click', () => { GH.sichern(); location.reload(); });
            let sicher = 0; $('e-leer').addEventListener('click', ev => { if (Date.now() - sicher < 4000) { GH.neuerStand(); GH.neueNacht(); ev.target.textContent = 'Album ist leer'; } else { sicher = Date.now(); ev.target.textContent = 'Wirklich alles löschen? Noch einmal tippen'; setTimeout(() => { ev.target.textContent = 'Album und Nacht löschen'; }, 4000); } });
        }
    };
})();
