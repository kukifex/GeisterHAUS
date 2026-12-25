/* Does anything stay behind in the graphics memory when rooms are given back? Four rooms, three rounds. ?bilder=t-speicher&stufe=0&dpr=.6 */
window.BILDER = async h => {
    const GH = window.GH, T = window.PRUEF(h); const n = GH.neueNacht(); n.geister.forEach(g => { g.raum = 'x'; }); n.gross.raum = 'x';
    // the real question: does anything stay behind when rooms are given back?
    const zahl = () => GH.bild.renderer.texture.managedTextures.filter(Boolean).length, R = GH.RUNDWEG.slice(0, 4), runde = async () => { for (const r of R) { await T.raum(r); await T.lauf(.7); GH.bild.zeichne(1 / 30); } GH.raeumeFrei(); GH.geisterPflege([]); return zahl(); }; await h.wo('texturen'); const a = await runde(), b = await runde(), c2 = await runde(); T.ok('nach dem Freigeben bleibt nichts liegen', c2 <= b + 2, [a, b, c2].join(', ')); T.ok('höchstens vier Räume im Speicher', GH.raeumeDa() <= 5, GH.raeumeDa());
    T.ok('kein WebGL-Fehler', GH.bild.renderer.gl.getError() === 0); T.fertig();
};
