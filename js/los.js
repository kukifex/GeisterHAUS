/* GeisterHAUS - los.js: start. Addresses for looking and testing:
     ?demo=<scene>           haus, album, fest, raum-<id>, geist-<id> (that ghost is out), gross-<id>; &wetter=, &mut=, &stufe=0..4, &dpr=
     ?eltern=1               opens the parents' page
     ?bildrate=1             frame rate, quality step, draw calls on the screen (for the tablet)
     ?probe=1&raum=<id>      one room without the game        ?bilder=<file in tests\>   runs a test or makes pictures        ?ohnebild=1  logic only */
(async function () {
    'use strict';
    const GH = window.GH, lade = d => new Promise((ok, nein) => { const s = document.createElement('script'); s.src = d; s.onload = ok; s.onerror = () => nein(new Error('fehlt: ' + d)); document.body.appendChild(s); });
    const Z = GH.start = {}, uhr = n => { Z[n] = Math.round(performance.now()); };
    try {
        uhr('skripte');
        GH.RUNDWEG = GH.RUNDWEG.filter(r => GH.raeume[r] && GH.geisterFolge.some(g => GH.geister[g].raum === r)); GH.geisterFolge.sort((a, b) => GH.RUNDWEG.indexOf(GH.geister[a].raum) - GH.RUNDWEG.indexOf(GH.geister[b].raum));
        const feld = document.getElementById('feld'); GH.eingabe(feld); GH.eltern.start(); GH.ohneBild = GH.frage.has('ohnebild');
        if (GH.ohneBild) { GH.gemein = { b: {}, teil: () => null, leuchtet: {}, deckt: {} }; GH.bild.zeichne = () => { /* logic only */ }; }
        else { await Promise.all([GH.bild.start(feld), GH.fotosLaden()]); uhr('grafik'); await GH.gemeinStart(); uhr('bilder'); }
        if (GH.frage.has('probe')) { await lade('tests/probe.js'); GH.geh('probe'); }
        else if (GH.frage.has('demo')) { demo(GH.frage.get('demo')); }
        else { GH.nachtHolen(); GH.geh('haus'); }
        if (GH.frage.has('eltern')) { GH.eltern.auf(); }
        GH.bereit = true; const l = document.getElementById('laden'); l.classList.add('weg'); setTimeout(() => l.remove(), 900);
        if (GH.frage.has('bildrate')) { const k = document.createElement('div'); k.id = 'bildrate'; document.body.appendChild(k); setInterval(() => { const z = GH.zeiten.slice().sort((a, b) => a - b), m = z[z.length >> 1] || 0, s = z[Math.floor(z.length * .95)] || 0; k.textContent = `${m ? Math.round(1000 / m) : '-'} Bilder/s  95%: ${s.toFixed(1)} ms  Stufe ${GH.einst.stufe}  ${GH.bild.breite}x${GH.bild.hoehe}  Aufrufe ${GH.bild.messung.zeichnen}  Lichter ${GH.bild.messung.lichter}  Ecken ${GH.bild.messung.ecken}  Teilchen ${GH.teilchen.l.length}`; }, 500); }
        if (window.FRISCH) { FRISCH.start({ version: GH.VERSION, ruhig: () => GH.szeneName === 'haus' && document.getElementById('eltern').hidden && !(GH.szene.t < 0), zeigen: () => GH.szeneName === 'haus', aktiv: location.protocol === 'https:' && !GH.frage.has('bilder') && !GH.frage.has('demo') }); }
        if (GH.frage.has('bilder')) { await lade('tests/bilder.js'); } else { GH.los(); }
    } catch (e) { GH.fehlerMelden(e); if (GH.frage.has('bilder')) { fetch('/_bericht', { method: 'POST', body: JSON.stringify({ fertig: true, fehler: String(e && e.stack || e), meldungen: GH.fehler }) }); } }

    function demo(was) {
        const i = was.indexOf('-'), art = i < 0 ? was : was.slice(0, i), id = i < 0 ? '' : was.slice(i + 1); GH.stand.erklaert = 9; const n = GH.neueNacht(); n.begruesst = true; n.licht = true; n.wetter = GH.frage.get('wetter') || 'klar'; n.fest = GH.frage.has('laternenfest');
        if (GH.frage.has('voll')) { for (const g of GH.geisterFolge) { GH.stand.album[g] = 1; } for (const g in GH.grosse) { GH.stand.gross[g] = 1; } }
        if (art === 'geist') { const g = GH.geister[id]; n.geister[0] = { id, raum: g.raum, ding: GH.verstecke(g.raum).find(v => (g.ort || []).includes(v)) || GH.verstecke(g.raum)[0], da: false }; n.gross.raum = n.gross.raum === g.raum ? '' : n.gross.raum; GH.geh('raum', { raum: g.raum }); }
        else if (art === 'gross') { n.gross = { id, raum: GH.grosse[id].raum, da: false }; n.geister = n.geister.filter(x => x.raum !== n.gross.raum); GH.geh('raum', { raum: n.gross.raum }); }
        else if (art === 'raum') { GH.geh('raum', { raum: id }); } else { if (art === 'fest') { n.geister.forEach(g => { g.da = true; }); n.gross.da = true; } GH.geh(art); }
    }
})();
