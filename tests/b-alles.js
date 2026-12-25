/* Room pictures, ghost pictures and rules in one browser run (tools\\Raum-Bilder.ps1). */
window.BILDER = async h => {
    const alt = window.GH.szene.zeichne;
    for (const n of ['t-raum', 'b-raum', 'b-geister']) { window.BILDER = null; await new Promise((ok, nein) => { const s = document.createElement('script'); s.src = 'tests/' + n + '.js'; s.onload = ok; s.onerror = nein; document.body.appendChild(s); }); window.GH.szene.zeichne = alt; window.GH.teilchen.l.length = 0; await window.BILDER(h); if (n === 't-raum') { window.GH.ton = null; } }
};
