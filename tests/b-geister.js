/* Contact sheet of ghosts: ?bilder=b-geister&raum=halle[&miene=lacht] */
window.BILDER = async h => {
    const GH = window.GH, r = GH.frage.get('raum'), l = GH.geisterFolge.filter(id => !r || GH.geister[id].raum === r), alle = l.map((id, i) => { const g = new GH.Geist(GH.geister[id]); g.x = (i % 5 - 2) * 262; g.y = 270 + Math.floor(i / 5) * 330; g.ruheMiene = 'normal'; GH.geistBild(id, true); return g; });
    const alt = GH.szene.zeichne; GH.szene.zeichne = b => { alt.call(GH.szene, b); alle.forEach(g => g.zeichne(b)); }; const lauf = s => h.lauf(s, () => alle.forEach(g => g.takt(1 / 60)));
    lauf(.5); await h.bild('g-ruhe'); alle.forEach((g, i) => { g.mach(g.def.quatsch[0]); }); lauf(.55); h.finger([[-262, 380], [262, 380]]); await h.bild('g-quatsch'); lauf(2.5); alle.forEach((g, i) => { g.miene(['lacht', 'kitzlig', 'frech', 'begeistert', 'schlaeft'][i % 5], 9); g.glueh = .9; g.stups(g.x + 60, g.y, 1.6); }); lauf(.12); await h.bild('g-lacht'); alle.forEach((g, i) => { g.zugZiel = [g.x + 60, g.y - 190]; g.zug = .25 + i * .14; }); lauf(.05); await h.bild('g-zug');
};
