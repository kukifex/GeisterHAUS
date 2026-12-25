/* One room for judging: ?bilder=b-raum&raum=<id>   r-ruhe (moonlight), r-licht (two lanterns), r-tu1..3 (everything touched, three moments), r-zonen (touch zones) */
window.BILDER = async h => {
    const GH = window.GH, id = GH.frage.get('raum'), r = GH.szene.r;
    h.lauf(1.5); await h.bild(id + '-ruhe'); h.finger([[-300, 520], [300, 600]]); h.lauf(.4); await h.bild(id + '-licht'); h.finger([]);
    const l = r.dinge.filter(d => d.def.tu); l.forEach(d => d.tu()); h.lauf(.45); await h.bild(id + '-tu1'); h.lauf(.7); await h.bild(id + '-tu2'); h.lauf(8); await h.bild(id + '-danach');
    const alt = GH.szene.zeichne; GH.szene.zeichne = b => { alt.call(GH.szene, b); const w = GH.gemein.b.weiss; for (const d of l) { const W = Math.max(116, d.def.w * .92), H = Math.max(116, d.def.h * .92); b.bild('ui', w, d.mx, d.my, { sx: W / 8, sy: H / 8, a: .22, ton: [.3, 1, .5] }); b.bild('ui', w, d.mx, d.my, { sx: 2, sy: 2, a: 1, ton: [1, .2, .2] }); } }; await h.bild(id + '-zonen');
};
