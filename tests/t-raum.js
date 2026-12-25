/* Rules for a room and its ghosts: ?probe=1&bilder=t-raum&raum=<id>. The report's "ergebnis" lists what is wrong (empty = good). */
window.BILDER = async h => {
    const GH = window.GH, id = GH.frage.get('raum'), r = GH.szene.r, f = [], toene = []; const tu = r.dinge.filter(d => d.def.tu);
    GH.ton = { spiel(n) { toene.push(n); if (!GH.TONNAMEN.includes(n)) { f.push('Klang unbekannt: ' + n); } } };
    if (tu.length < 15) { f.push('nur ' + tu.length + ' Dinge mit tu'); } if (r.dinge.filter(d => d.def.versteck !== false).length < 8) { f.push('zu wenige Verstecke'); }
    for (const k of ['name', 'satz', 'fenster', 'boden', 'hinten']) { if (!r.def[k]) { f.push('fehlt: ' + k); } } if ((r.def.lampen || []).length > 3) { f.push('mehr als 3 Lampen'); }
    for (const d of tu) { if (Math.abs(d.mx) > 552) { f.push(d.id + ': Mitte x ' + Math.round(d.mx) + ' zu weit aussen'); } if (d.my > 985 || d.my < 40) { f.push(d.id + ': Mitte y ' + Math.round(d.my)); } for (const e of tu) { if (e !== d && e.id > d.id && GH.abstand(d.mx, d.my, e.mx, e.my) < 84) { f.push(d.id + ' und ' + e.id + ' liegen zu nah: ' + Math.round(GH.abstand(d.mx, d.my, e.mx, e.my))); } } }
    const lage = d => JSON.stringify([d.eigen, d.teile].map(o => JSON.stringify(o, (k, v) => typeof v === 'number' ? Math.round(v * 50) / 50 : v)));
    for (const d of tu) {
        // idle movement is taken out by comparing with a run without touching
        for (let i = 0; i < 90; i++) { d.takt(1 / 60); } const ruhe = lage(d), z0 = d.zuege.length; toene.length = 0; GH.teilchen.l.length = 0; let weit = 0; const el = d.wv; d.tu(); let bew = d.zuege.length > z0 || Math.abs(d.wv - el) > .5 || Math.abs(d.hv) > 10 || Math.abs(d.wehV) > 5 || GH.teilchen.l.length > 0;
        for (let i = 0; i < 60 * 3; i++) { d.takt(1 / 60); GH.teilchen.takt(1 / 60); if (d.zuege.length || GH.teilchen.l.length) { bew = true; } weit = Math.max(weit, Math.abs(d.eigen.dx), Math.abs(d.eigen.dy)); }
        if (!bew) { f.push(d.id + ': bewegt nichts'); } if (!toene.length) { f.push(d.id + ': macht keinen Klang'); }
        for (let i = 0; i < 60 * 9; i++) { d.takt(1 / 60); } if (d.zuege.length > 3) { f.push(d.id + ': kommt nach 12 s nicht zur Ruhe'); }
        for (let i = 0; i < 12; i++) { d.tu(); d.takt(1 / 60); } for (let i = 0; i < 60 * 9; i++) { d.takt(1 / 60); } if (!d.def.immer && lage(d) !== ruhe && !d.def.bleibt) { f.push(d.id + ': nach wildem Tippen nicht wieder in Ausgangslage (falls gewollt: bleibt: true)'); }
    }
    r.blitzer.length = 0;
    const g = GH.geisterFolge.map(i => GH.geister[i]).filter(x => x.raum === id); if (g.length !== 5) { f.push(g.length + ' Geister statt 5'); }
    for (const x of g) { for (const o of x.ort || []) { if (!r.ding[o]) { f.push(x.id + ': Versteck fehlt: ' + o); } else if (r.ding[o].def.versteck === false) { f.push(x.id + ': kein Versteck: ' + o); } } for (const q of x.quatsch) { if (!GH.quatsch[q]) { f.push(x.id + ': Quatsch fehlt: ' + q); } } if (!GH.teilchen.VOR[x.teilchen]) { f.push(x.id + ': Teilchen fehlt: ' + x.teilchen); } if (!/[!.]$/.test(x.satz || '')) { f.push(x.id + ': Satz'); } if (!x.gesicht || !x.lachen || !x.name || !/^#[0-9a-f]{6}$/.test(x.farbe)) { f.push(x.id + ': Angaben fehlen'); } if (x.w > 270 || x.h > 280) { f.push(x.id + ': zu gross'); } GH.geistBild(x.id, true); }
    GH.ergebnis = { raum: id, dinge: tu.length, geister: g.length, falsch: f };
};
