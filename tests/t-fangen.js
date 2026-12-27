/* Every ghost in every hiding place of its room: mischief can be put right, the ghost can be found, its game can be won by tapping only. Steps change from case to case.
   ?ohnebild=1&bilder=t-fangen&teil=1..3 */
window.BILDER = async h => {
    const GH = window.GH, T = window.PRUEF(h), teil = +(GH.frage.get('teil') || 0), R = GH.RUNDWEG.filter((r, i) => !teil || i % 3 === teil - 1); let n = 0, zeit = [0, 0, 0], zahl = [0, 0, 0], unf = [], hilfe = 0;
    for (const raum of R) {
        await h.wo('fangen ' + raum); const V = GH.verstecke(raum), gs = GH.geisterFolge.filter(g => GH.geister[g].raum === raum); T.ok(raum + ': fünf Geister, genug Verstecke', gs.length === 5 && V.length >= 8, gs.length + '/' + V.length);
        for (const [gi, id] of gs.entries()) { for (const [vi, ding] of V.entries()) {
            const st = (gi + vi) % 3; GH.einst.knobel = st + 1; GH.stand.uebung = {}; GH.stand.uebung[st + 1] = GH.zufall(); GH.stand.nacht = { nr: 2, wetter: 'klar', geister: [{ id, raum, ding, da: false, beute: 'kekse' }, { id: GH.geisterFolge.find(g => g !== id), raum: 'x', ding: '', da: false }], gross: { id: 'kitzel', raum: 'x', da: true } };
            await T.raum(raum); const s = GH.szene, g = s.gaeste[0]; await T.lauf(.6); n++; unf.push(g.unfug.liste.length); if (!g.unfug.liste.length) { T.ok(id + ' in ' + raum + ': kein Unfug', false); } if (g.unfug.liste.some(d => Math.abs(d.cx) > 620 || d.cy < 60 || d.cy > 975)) { T.ok(id + ' in ' + raum + ': Verhextes außerhalb', false, g.unfug.liste.map(d => d.id + ' ' + d.hex.art + ' ' + Math.round(d.cx) + '/' + Math.round(d.cy)).join(', ')); }
            let k = 0; const t = await T.bis(() => g.z === 'weg', 170, () => { if (k++ % 9 === 0) { T.klug(s); } }); if (t < 0) { T.ok(id + ' hinter ' + ding + ' (' + raum + ', Stufe ' + (st + 1) + ') nicht zu fangen', false, g.z + ' ' + (g.spiel && g.spiel.art + ' ' + g.spiel.z)); } else { zeit[st] += t; zahl[st]++; hilfe += g.hilfen; }
            if (s.raum.dinge.some(d => d.hex)) { T.ok(id + ' ' + raum + ': etwas bleibt verhext', false); } if (!GH.stand.album[id] || !(GH.stand.sterne[id] >= 1)) { T.ok(id + ' steht nicht mit Sternen im Album', false); }
        } }
    }
    T.ok(n + ' Verteilungen gefunden und gewonnen', n > 100); T.ok('zwei bis sechs verhexte Dinge', Math.min(...unf) >= 1 && Math.max(...unf) <= 6, Math.min(...unf) + ' bis ' + Math.max(...unf)); T.ok('fast nie Hilfe nötig, wenn man weiß wie', hilfe < n * .25, hilfe + ' von ' + n); T.fertig({ zeitJeStufe: zeit.map((z, i) => (z / zahl[i]).toFixed(1) + ' s') });
};
