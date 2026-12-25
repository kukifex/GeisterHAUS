/* Every ghost in every hiding place of its room can be found and caught: alone, by tapping only - and by two with two lights.
   ?ohnebild=1&bilder=t-fangen&teil=1..3 */
window.BILDER = async h => {
    const GH = window.GH, T = window.PRUEF(h), teil = +(GH.frage.get('teil') || 0), R = GH.RUNDWEG.filter((r, i) => !teil || i % 3 === teil - 1); let n = 0, langsam = 0, paar = 0, zeitA = 0, zeitZ = 0;
    for (const raum of R) {
        await h.wo('fangen ' + raum); const V = GH.verstecke(raum), gs = GH.geisterFolge.filter(g => GH.geister[g].raum === raum); T.ok(raum + ': fünf Geister, genug Verstecke', gs.length === 5 && V.length >= 8, gs.length + '/' + V.length);
        for (const [gi, id] of gs.entries()) {
            for (const [vi, ding] of V.entries()) {
                const zwei = (gi + vi) % 3 === 0; GH.stand.nacht = { nr: 2, wetter: 'klar', geister: [{ id, raum, ding, da: false }, { id: GH.geisterFolge.find(g => g !== id), raum: 'x', ding: '', da: false }], gross: { id: 'kitzel', raum: 'x', da: true } };
                await T.raum(raum); const s = GH.szene, g = s.gaeste[0]; await T.lauf(.5); n++; const d = g.ding; await T.tipp(d.mx, d.my); if (g.z === 'versteckt') { T.ok(raum + ': ' + id + ' hinter ' + ding + ' nicht durch Tippen zu finden', false, 'getroffen: ' + (s.raum.triff(d.mx, d.my) || {}).id); continue; }
                if (await T.bis(() => g.z === 'frei', 4) < 0) { T.ok(id + ' hinter ' + ding + ' kommt nicht heraus', false); continue; }
                let t = -1; if (zwei) { let f = T.halte([[g.g.x - 40, g.g.y + 50], [g.g.x + 40, g.g.y + 50]]), k = 0; t = await T.bis(() => g.z === 'weg', 20, () => { if (k++ % 15 === 0 && g.z === 'frei') { f.forEach((i, q) => T.zieh(i, g.g.x + (q ? 50 : -50), g.g.y + 60)); } }); T.los(f); paar++; zeitZ += t; }
                else { let k = 0; t = await T.bis(() => g.z === 'weg', 30, () => { if (k++ % 27 === 0 && g.z === 'frei') { T.tippSofort(g.g.x, g.g.y); } }); zeitA += t; } if (t < 0) { T.ok(id + ' hinter ' + ding + (zwei ? ' zu zweit' : ' allein') + ' nicht zu fangen', false); } else if (t > 14) { langsam++; }
                T.los(); if (!GH.stand.album[id]) { T.ok(id + ' steht nicht im Album', false); }
            }
        }
    }
    T.ok(n + ' Verteilungen gefunden und gefangen', n > 60 * R.length / 12 * 5 * .5); T.ok('keiner braucht länger als 14 s', !langsam, langsam); T.ok('zu zweit schneller als allein', zeitZ / paar < zeitA / (n - paar), (zeitZ / paar).toFixed(1) + ' s / ' + (zeitA / (n - paar)).toFixed(1) + ' s'); T.fertig({ faelle: n });
};
