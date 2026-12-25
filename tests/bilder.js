/* Picture maker: runs a list of steps and sends the canvas to the test server (/_bild/<name>).
   ?bilder=<file in tests\ without .js> | default: one picture of ?raum= with two lanterns.
   window.BILDER = async (h) => {...}   h.lauf(sec) = play on without drawing, h.bild(name), h.finger([[x, y], ...]) */
(async function () {
    const GH = window.GH, t0 = performance.now(), zeiten = {};
    const h = {
        lauf(s, je) { for (let t = 0; t < s; t += 1 / 60) { GH.takt(1 / 60); if (je) { je(t); } } },
        finger(l) { for (const id of [...GH.finger.keys()]) { GH.beruehre('hoch', id); } l.forEach((p, i) => GH.beruehre('runter', 100 + i, p[0], p[1])); },
        async bild(name, n) { h.wo(name); const a = performance.now(); for (let i = 0; i < (n || 3); i++) { GH.bild.zeichne(1 / 30); } const b = await new Promise(ok => GH.feld.toBlob(ok, 'image/jpeg', .9)); zeiten[name] = Math.round(performance.now() - a); await fetch('/_bild/' + name + '.jpg', { method: 'POST', body: b }); }
    };
    // sign of life: the last one is printed when the time runs out
    let wo = 'start'; h.wo = x => { wo = x; return fetch('/_bericht', { method: 'POST', body: JSON.stringify({ fertig: false, wo, ms: Math.round(performance.now() - t0), start: Math.round(t0), meldungen: GH.fehler }) }).catch(() => {}); }; await h.wo('start');
    let fehler = null;
    try {
        const was = GH.frage.get('bilder'); if (was && was !== '1') { for (const d of ['t-kern', was]) { await new Promise((ok, nein) => { const s = document.createElement('script'); s.src = 'tests/' + d + '.js'; s.onload = ok; s.onerror = nein; document.body.appendChild(s); }); } await window.BILDER(h); }
        else { h.lauf(1.5); await h.bild('ohne'); h.finger([[-250, 560], [330, 480]]); h.lauf(.5); await h.bild('mit'); }
    } catch (e) { fehler = String(e && e.stack || e); }
    fetch('/_bericht', { method: 'POST', body: JSON.stringify({ fertig: true, fehler, ergebnis: GH.ergebnis, meldungen: GH.fehler, zeiten, ms: Math.round(performance.now() - t0), start: Object.assign({ test: Math.round(t0) }, GH.start), karte: GH.bild.karte, flott: GH.bild.flott, messung: GH.bild.messung }) });
})();
