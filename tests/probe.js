/* Single room on a table, without the game: ?probe=1&raum=<id> - for looking at rooms and ghosts while drawing them. */
(function () {
    const GH = window.GH; GH.nachbar = (id, q) => ({ art: q < 0 ? 'runter' : 'hoch' });
    GH.szenen.probe = {
        start() { const id = GH.frage.get('raum') || 'halle'; if (!GH.raeume[id]) { throw new Error('Raum fehlt: ' + id); } this.r = GH.raumHolen(id); while (!this.r.baue(1e9)) { /* now */ } Object.assign(GH.bild.stimmung, this.r.def.stimmung); },
        takt(dt) { this.r.takt(dt); GH.teilchen.takt(dt); },
        tipp(f) { const d = this.r.triff(f.x, f.y); if (d) { d.tu(); } },
        zeichne(b) { this.r.zeichne(b, 0, 0); for (const f of GH.finger.values()) { GH.laterneLicht(b, f.x, f.y - 40, f.farbe, 1); } GH.teilchen.zeichne(b); }
    };
})();
