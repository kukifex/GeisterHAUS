/* GeisterHAUS - kern.js: namespace, settings, save, random numbers, touches, frame loop.
   World: 1000 units high, x = 0 in the middle, y = 0 at the top. GH.breit = visible width (1333 on 4:3 ... about 2170 on a phone).
   Everything a child must reach lies between x = -655 and 655.
   Logic (GH.takt) never touches the graphics (GH.zeichne), so the tests can play whole nights without drawing. */
(function () {
    'use strict';
    const GH = window.GH = {
        VERSION: '2.0.0',
        breit: 1431, hoch: 1000, zeit: 0, bildNr: 0,
        frage: new URLSearchParams(location.search),
        raeume: {}, raumFolge: [], geister: {}, geisterFolge: [], grosse: {}, szenen: {}, fehler: []
    };

    // ---------- small helpers ----------
    GH.klemm = (v, a, b) => v < a ? a : v > b ? b : v;
    GH.misch = (a, b, t) => a + (b - a) * t;
    GH.weich = t => { t = GH.klemm(t, 0, 1); return t * t * (3 - 2 * t); };
    GH.stufe = (a, b, x) => GH.weich((x - a) / (b - a));
    GH.nah = (a, b, rate, dt) => b + (a - b) * Math.exp(-rate * dt);          // frame-rate independent approach
    GH.abstand = (x, y, x2, y2) => Math.hypot(x - x2, y - y2);
    GH.federn = t => t >= 1 ? 1 : 1 - Math.cos(t * 13) * Math.exp(-t * 5.5);    // springy 0 -> 1
    // seeded random numbers: drawings look the same every time, tests can repeat a night
    GH.wuerfel = saat => { let s = (saat | 0) || 1; return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
    GH.zufall = GH.frage.has('saat') ? GH.wuerfel(+GH.frage.get('saat')) : Math.random;
    GH.von = (a, b) => a + (b - a) * GH.zufall();
    GH.eins = liste => liste[Math.floor(GH.zufall() * liste.length)];
    GH.mische = liste => { const l = liste.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(GH.zufall() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
    GH.saatVon = text => { let h = 2166136261; for (let i = 0; i < text.length; i++) { h = Math.imul(h ^ text.charCodeAt(i), 16777619); } return h; };

    // ---------- events between the parts ----------
    const hoerer = {};
    GH.an = (was, fn) => { (hoerer[was] = hoerer[was] || []).push(fn); };
    GH.melde = (was, ...a) => { for (const fn of hoerer[was] || []) { try { fn(...a); } catch (e) { GH.fehlerMelden(e); } } };
    GH.fehlerMelden = e => {
        const t = e && e.stack ? String(e.stack) : String(e);
        if (GH.fehler.length < 30) { GH.fehler.push(t); }
        if (window.console) { console.error(e); } if (GH.frage.has('bilder') && !GH.bereit) { fetch('/_bericht', { method: 'POST', body: JSON.stringify({ fertig: false, wo: 'laden', meldungen: GH.fehler }) }).catch(() => { /* no test server */ }); }
        if (GH.frage.has('zeig')) { let k = document.getElementById('fehler'); if (!k) { k = document.createElement('pre'); k.id = 'fehler'; k.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99;margin:0;padding:8px;background:#a00;color:#fff;font:12px monospace;white-space:pre-wrap'; document.body.appendChild(k); } k.textContent = GH.fehler.join('\n'); }
    };
    window.addEventListener('error', e => GH.fehlerMelden(e.error || e.message));
    window.addEventListener('unhandledrejection', e => GH.fehlerMelden(e.reason));

    // ---------- settings and progress ----------
    const EINST = { ton: true, musik: true, stimme: true, mut: 'kuschelig', knobel: 1, qualitaet: 'auto', stufe: 3 };
    const STAND = { album: {}, gross: {}, sterne: {}, naechte: 0, nacht: null, uebung: {}, erkl: {} };
    const lies = (k, vor) => { try { return Object.assign({}, vor, JSON.parse(localStorage.getItem(k) || '{}')); } catch (e) { return Object.assign({}, vor); } };
    const schreib = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: play without saving */ } };
    if (GH.frage.has('bilder') && !GH.frage.has('behalten')) { try { localStorage.clear(); } catch (e) { /* tests start empty */ } }
    GH.einst = lies('geisterhaus-einst', EINST);
    GH.stand = lies('geisterhaus-stand', STAND);
    for (const k of ['ton', 'musik', 'stimme']) { if (GH.frage.has(k)) { GH.einst[k] = GH.frage.get(k) !== '0'; } }
    if (GH.frage.has('mut')) { GH.einst.mut = GH.frage.get('mut'); }
    if (GH.frage.has('knobel')) { GH.einst.knobel = +GH.frage.get('knobel'); }
    if (GH.frage.has('stufe')) { GH.einst.qualitaet = 'fest'; GH.einst.stufe = +GH.frage.get('stufe'); }
    GH.einstSichern = () => schreib('geisterhaus-einst', GH.einst);
    GH.sichern = () => { if (!GH.frage.has('demo')) { schreib('geisterhaus-stand', GH.stand); } };
    GH.neuerStand = () => { GH.stand = JSON.parse(JSON.stringify(STAND)); GH.sichern(); };

    // ---------- touches: every finger is a lantern of its own ----------
    // f = { id, x, y, x0, y0, vx, vy, seit, weg, farbe, art: 'licht' | 'ding' | 'ui' | 'hand', ziel }
    GH.finger = new Map();
    // lantern colours: warm first, then clearly different ones, so that two children recognise their own light
    GH.LICHTFARBEN = [[1.0, .74, .36], [.42, .92, .80], [1.0, .56, .72], [.70, .92, .42], [.58, .70, 1.0], [1.0, .60, .36], [.84, .62, 1.0], [1.0, .92, .50]];
    const freieFarbe = () => { for (let i = 0; i < 8; i++) { if (![...GH.finger.values()].some(f => f.nr === i)) { return i; } } return 0; };
    GH.beruehre = (art, id, x, y, gross) => {
        const s = GH.szene; let f = GH.finger.get(id);
        if (art === 'runter') {
            if (GH.finger.size >= 10) { return; }
            f = { id, x, y, x0: x, y0: y, vx: 0, vy: 0, seit: 0, weg: 0, still: 0, nr: freieFarbe(), hand: !!gross, art: 'licht' };
            f.farbe = GH.LICHTFARBEN[f.nr];
            GH.finger.set(id, f);
            GH.melde('beruehrt', f);
            if (!f.hand && s && s.runter) { s.runter(f); }
        } else if (f && art === 'zieh') {
            const dx = x - f.x, dy = y - f.y; f.x = x; f.y = y; f.weg += Math.hypot(dx, dy); f.vx += dx * 8; f.vy += dy * 8; f.still = 0;
            if (gross) { f.hand = true; }
            if (!f.hand && s && s.zieh) { s.zieh(f, dx, dy); }
        } else if (f && art === 'hoch') {
            GH.finger.delete(id);
            f.tipp = !f.hand && f.seit < .6 && f.weg < 45;
            if (!f.hand && s) { if (f.tipp && s.tipp) { s.tipp(f); } if (s.hoch) { s.hoch(f); } }
        } else if (f && art === 'weg') { GH.finger.delete(id); if (s && s.hoch) { f.tipp = false; s.hoch(f); } }
    };
    const welt = ev => { const r = GH.feld.getBoundingClientRect(); return [(ev.clientX - r.left - r.width / 2) / r.height * 1000, (ev.clientY - r.top) / r.height * 1000]; };
    GH.eingabe = feld => {
        GH.feld = feld;
        // a resting palm is much wider than a fingertip (iPad: fingertip about 40, palm above 90 css pixels)
        const palme = ev => ev.pointerType === 'touch' && Math.max(ev.width || 0, ev.height || 0) > 95;
        const auf = (name, art) => feld.addEventListener(name, ev => {
            ev.preventDefault();
            const alle = art === 'zieh' && ev.getCoalescedEvents ? [ev] : [ev];
            for (const e of alle) { const [x, y] = welt(e); try { GH.beruehre(art, e.pointerId, x, y, palme(e)); } catch (err) { GH.fehlerMelden(err); } }
        }, { passive: false });
        auf('pointerdown', 'runter'); auf('pointermove', 'zieh'); auf('pointerup', 'hoch'); auf('pointercancel', 'weg');
        // only the playing field swallows touches: parents' page and statistics (nutzung.js puts its own page over it) need clicks and scrolling
        const spielfeld = z => z === feld || z === document.body || z === document.documentElement || !!(z && z.closest && z.closest('#laden, #drehen'));
        for (const n of ['touchstart', 'touchmove', 'gesturestart', 'contextmenu', 'dblclick', 'selectstart']) { document.addEventListener(n, ev => { if (spielfeld(ev.target)) { ev.preventDefault(); } }, { passive: false }); }
        window.addEventListener('blur', () => { for (const id of [...GH.finger.keys()]) { GH.beruehre('weg', id); } });
    };

    // ---------- scenes ----------
    // scene = { start(opt), takt(dt), zeichne(b), runter(f), zieh(f), hoch(f), tipp(f), ende() }
    GH.geh = (name, opt) => {
        const alt = GH.szene;
        if (alt && alt.ende) { alt.ende(); }
        for (const id of [...GH.finger.keys()]) { GH.finger.delete(id); }
        GH.szeneName = name; GH.szene = GH.szenen[name];
        GH.szene.start(opt || {});
        GH.melde('szene', name, opt);
    };

    // ---------- one step of the game ----------
    GH.takt = dt => {
        GH.zeit += dt;
        for (const f of GH.finger.values()) {
            f.seit += dt; f.still += dt; f.vx *= Math.exp(-9 * dt); f.vy *= Math.exp(-9 * dt);
        }
        if (GH.szene) { GH.szene.takt(dt); }
        GH.melde('takt', dt);
    };

    let zuletzt = 0, angehalten = false;
    GH.zeiten = [];
    const schleife = jetzt => {
        requestAnimationFrame(schleife);
        if (angehalten) { zuletzt = jetzt; return; }
        const roh = jetzt - zuletzt; zuletzt = jetzt;
        const dt = Math.min(roh, 50) / 1000;
        if (!(dt > 0)) { return; }
        try { GH.takt(dt); GH.bild.zeichne(dt); } catch (e) { GH.fehlerMelden(e); }
        GH.bildNr++;
        if (roh < 400) { GH.zeiten.push(roh); if (GH.zeiten.length > 90) { GH.zeiten.shift(); } GH.melde('bildzeit', roh); }
    };
    document.addEventListener('visibilitychange', () => { angehalten = document.hidden; GH.melde('sichtbar', !document.hidden); });
    GH.los = () => { requestAnimationFrame(t => { zuletzt = t; requestAnimationFrame(schleife); }); };
    GH.pause = an => { angehalten = an; };
})();
