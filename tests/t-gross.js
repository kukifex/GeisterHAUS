/* The eight big ghosts: two children holding, two children tapping, one child tapping (cat helps), one child holding, nobody at all. ?ohnebild=1&bilder=t-gross */
window.BILDER = async h => {
    const GH = window.GH, T = window.PRUEF(h); T.ok('acht große Geister', Object.keys(GH.grosse).length === 8);
    for (const id in GH.grosse) {
        const raum = GH.grosse[id].raum; if (!GH.RUNDWEG.includes(raum)) { T.ok(id + ': Raum fehlt', false, raum); continue; } await h.wo('gross ' + id); const erg = [];
        for (const art of ['halten', 'tippen', 'allein', 'alleinhalten', 'niemand']) {
            GH.stand.nacht = { nr: 2, wetter: 'klar', geister: [{ id: GH.geisterFolge[0], raum: 'x', ding: '', da: false }], gross: { id, raum, da: false } }; await T.raum(raum); const s = GH.szene, G = s.gross; const kommt = await T.bis(() => G.z === 'spiel', 12); if (kommt < 0) { T.ok(id + ' erscheint nicht', false); break; }
            const [a, b] = G.griffe; let k = 0, f = []; if (art === 'halten') { f = T.halte([[a.x, a.y], [b.x, b.y]]); } if (art === 'alleinhalten') { f = T.halte([[b.x, b.y]]); }
            const t = await T.bis(() => G.z === 'weg', 150, () => { k++; if (art === 'tippen' && k % 40 === 0) { T.tippSofort(a.x + 20, a.y - 15); T.tippSofort(b.x - 20, b.y + 15); } if (art === 'allein' && k % 45 === 0) { T.tippSofort(a.x, a.y); } }); T.los(f); erg.push(art + ' ' + t); if (t < 0) { T.ok(id + ' ' + art + ' nicht zu schaffen', false, 'Stand ' + G.p.toFixed(1)); }
            if (art === 'allein') { T.ok(id + ': Katze hilft beim Spielen allein', G.katzeGesagt === true); } if (!GH.stand.nacht.gross.da) { T.ok(id + ' ' + art + ' nicht gespeichert', false); } await T.lauf(.5);
        }
        T.ok(id + ' in jeder Spielart', erg.length === 5, erg.join(', '));
    }
    T.fertig();
};
