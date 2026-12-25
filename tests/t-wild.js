/* Wild play: up to ten fingers and resting palms, random taps, swipes and holds in every scene for many minutes. Nothing may break or grow.
   ?ohnebild=1&bilder=t-wild&saat=1 */
window.BILDER = async h => {
    const GH = window.GH, T = window.PRUEF(h), z = Math.random, W = GH.breit / 2; GH.neueNacht(); GH.geh('haus'); const da = new Map(); let szenen = {}, maxL = 0, maxT = 0, maxF = 0, i = 1000;
    for (let runde = 0; runde < 12; runde++) {
        await h.wo('wild ' + runde + ' ' + GH.szeneName); if (runde % 3 === 2) { GH.blende.ziel = 0; GH.geh(['album', 'fest', 'haus'][runde / 3 | 0 % 3] || 'haus'); }
        await T.lauf(50, () => {
            szenen[GH.szeneName] = (szenen[GH.szeneName] || 0) + 1; if (z() < .25 && da.size < 12) { const id = i++, palme = z() < .12, x = (z() - .5) * 2 * W, y = z() * 1000; GH.beruehre('runter', id, x, y, palme); da.set(id, { x, y, t: z() < .6 ? .1 + z() * .2 : z() * 8, vx: (z() - .5) * 1400, vy: (z() - .5) * 900, zug: z() < .4, palme }); }
            for (const [id, f] of da) { f.t -= 1 / 30; if (f.zug) { f.x += f.vx / 30; f.y += f.vy / 30; GH.beruehre('zieh', id, f.x, f.y, f.palme); } if (f.t < 0) { GH.beruehre(z() < .06 ? 'weg' : 'hoch', id); da.delete(id); } }
            maxL = Math.max(maxL, GH.laternen.l.length); maxT = Math.max(maxT, GH.teilchen.l.length); maxF = Math.max(maxF, GH.finger.size); });
    }
    { const p = document.createElement('div'); p.innerHTML = '<button>x</button>'; document.body.appendChild(p); const t = (z) => { const v = new Event('touchstart', { bubbles: true, cancelable: true }); z.dispatchEvent(v); return v.defaultPrevented; }; T.ok('Spielfeld schluckt Berührungen, Elternseiten nicht', t(GH.feld) && !t(p.firstChild) && !t(document.getElementById('e-zu'))); p.remove(); }
    T.ok('keine Skriptfehler', !GH.fehler.length, GH.fehler[0]); T.ok('höchstens acht Laternen', maxL <= 8, maxL); T.ok('Teilchen begrenzt', maxT <= 420, maxT); T.ok('acht und mehr Finger gleichzeitig verfolgt', maxF >= 8, maxF); T.ok('viele Bilder besucht', Object.keys(szenen).length >= 3, JSON.stringify(szenen));
    for (const id of [...GH.finger.keys()]) { GH.beruehre('hoch', id); } await T.raum('halle'); const s = GH.szene; const alt = s.gaeste.length; GH.beruehre('runter', 9001, 0, 900, true); T.ok('aufliegende Hand löst nichts aus', GH.laternen.l.length === 0); s.gaeste = []; s.gross = null; const d = s.raum.dinge.find(q => q.id === 'schiff'); await T.lauf(2); let tat = 0; const tu = d.def.tu; d.def.tu = q => { tat++; tu(q); }; T.tippSofort(d.mx, d.my); T.ok('und sperrt nichts: ein Finger daneben wirkt', tat === 1); d.def.tu = tu; GH.beruehre('hoch', 9001); void alt; T.fertig({ szenen });
};
