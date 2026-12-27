/* GeisterHAUS - geist.js: ghosts. Every ghost is a net of springs with a drawing on it: it wobbles, is squeezed, bends when it flies
   and can be pulled through a keyhole. The face sits on the net as separate pictures, so that it can laugh, wink and yawn.

   GH.geist('socke', {
       name: 'Sockengeist', raum: 'schlafzimmer',
       ort: ['kommode', 'bett'],                    favourite hiding places (ids of things in that room; the other things follow)
       farbe: '#ffd84d',                            glow, lantern and album colour (strong, not white)
       w: 200, h: 236,                              drawing size
       male(s, w, h) { },                           body and accessories. Origin = top left corner. s.leib(path, [top, middle, bottom]) paints ghost stuff
       gesicht: { x: .5, y: .40, ab: 54, gr: 1, augen: 'rund', mund: 'zahn', backen: true },      place (0..1), eye distance, size, usual look
       lachen: { art: 'hihi', h: 1.2 },             hihi hoho quiek brumm glucks keck piep blubb     h = pitch
       quatsch: ['jonglieren', 'hopsen'],           nonsense it does (names in GH.quatsch below)
       teilchen: 'socke',                           what flies around when it is happy
       satz: 'Der Sockengeist!' })                  spoken when found (plain sentence, ends with ! or .)
   Body outlines: GH.leib.klassisch(w, h) kugel birne lang breit zipfel wurm flamme glocke wolke fladen herz tropfen  (path text) */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form, K = GH.klemm, NX = 8, NY = 9, NN = (NX + 1) * (NY + 1);
    GH.geist = (id, def) => { def.id = id; def.w = def.w || 200; def.h = def.h || 236; GH.geister[id] = def; GH.geisterFolge.push(id); };

    // ---------- outlines ----------
    const p = (...a) => a.map(v => typeof v === 'number' ? Math.round(v * 10) / 10 : v).join(' ');
    GH.leib = {
        klassisch: (w, h) => p('M', w * .5, h * .03, 'C', w * .82, h * .03, w * .92, h * .28, w * .90, h * .52, 'C', w * .89, h * .70, w * .95, h * .82, w * .97, h * .94, 'C', w * .88, h * .99, w * .82, h * .90, w * .76, h * .86, 'C', w * .72, h * .96, w * .62, h * 1.0, w * .56, h * .89, 'C', w * .50, h * .99, w * .40, h * 1.0, w * .36, h * .88, 'C', w * .28, h * .97, w * .20, h * .98, w * .03, h * .94, 'C', w * .08, h * .80, w * .11, h * .70, w * .10, h * .52, 'C', w * .08, h * .28, w * .18, h * .03, w * .5, h * .03, 'Z'),
        kugel: (w, h) => p('M', w * .5, h * .05, 'C', w * .85, h * .05, w * .97, h * .30, w * .95, h * .52, 'C', w * .93, h * .74, w * .78, h * .84, w * .62, h * .87, 'C', w * .60, h * .95, w * .52, h * .99, w * .40, h * .97, 'C', w * .44, h * .93, w * .43, h * .90, w * .40, h * .87, 'C', w * .20, h * .84, w * .06, h * .74, w * .05, h * .52, 'C', w * .03, h * .30, w * .15, h * .05, w * .5, h * .05, 'Z'),
        birne: (w, h) => p('M', w * .5, h * .03, 'C', w * .70, h * .03, w * .76, h * .18, w * .76, h * .32, 'C', w * .77, h * .48, w * .98, h * .56, w * .97, h * .76, 'C', w * .96, h * .94, w * .84, h * .97, w * .74, h * .90, 'C', w * .66, h * .99, w * .56, h * .99, w * .50, h * .91, 'C', w * .44, h * .99, w * .34, h * .99, w * .26, h * .90, 'C', w * .16, h * .97, w * .04, h * .94, w * .03, h * .76, 'C', w * .02, h * .56, w * .23, h * .48, w * .24, h * .32, 'C', w * .24, h * .18, w * .30, h * .03, w * .5, h * .03, 'Z'),
        lang: (w, h) => p('M', w * .5, h * .02, 'C', w * .80, h * .02, w * .88, h * .14, w * .87, h * .28, 'C', w * .86, h * .48, w * .78, h * .58, w * .80, h * .72, 'C', w * .82, h * .84, w * .96, h * .90, w * .88, h * .98, 'C', w * .70, h * 1.0, w * .52, h * .96, w * .42, h * .82, 'C', w * .32, h * .70, w * .16, h * .52, w * .13, h * .28, 'C', w * .12, h * .14, w * .20, h * .02, w * .5, h * .02, 'Z'),
        breit: (w, h) => p('M', w * .5, h * .08, 'C', w * .86, h * .06, w * .99, h * .30, w * .98, h * .56, 'C', w * .97, h * .78, w * .96, h * .90, w * .90, h * .95, 'C', w * .82, h * .94, w * .80, h * .86, w * .73, h * .86, 'C', w * .68, h * .97, w * .56, h * .97, w * .5, h * .87, 'C', w * .44, h * .97, w * .32, h * .97, w * .27, h * .86, 'C', w * .20, h * .86, w * .18, h * .94, w * .10, h * .95, 'C', w * .04, h * .90, w * .03, h * .78, w * .02, h * .56, 'C', w * .01, h * .30, w * .14, h * .06, w * .5, h * .08, 'Z'),
        zipfel: (w, h) => p('M', w * .80, h * .02, 'C', w * .74, h * .10, w * .82, h * .20, w * .88, h * .34, 'C', w * .97, h * .56, w * .90, h * .76, w * .95, h * .94, 'C', w * .84, h * .98, w * .78, h * .88, w * .70, h * .88, 'C', w * .64, h * .99, w * .52, h * .99, w * .48, h * .89, 'C', w * .40, h * .98, w * .30, h * .97, w * .26, h * .88, 'C', w * .18, h * .92, w * .12, h * .97, w * .04, h * .92, 'C', w * .12, h * .76, w * .05, h * .56, w * .13, h * .38, 'C', w * .24, h * .12, w * .50, h * .16, w * .80, h * .02, 'Z'),
        wurm: (w, h) => p('M', w * .42, h * .03, 'C', w * .74, h * .02, w * .84, h * .20, w * .78, h * .38, 'C', w * .72, h * .54, w * .60, h * .58, w * .66, h * .68, 'C', w * .72, h * .78, w * .92, h * .72, w * .96, h * .82, 'C', w * .96, h * .96, w * .66, h * 1.0, w * .46, h * .93, 'C', w * .22, h * .84, w * .24, h * .66, w * .20, h * .54, 'C', w * .02, h * .36, w * .04, h * .05, w * .42, h * .03, 'Z'),
        flamme: (w, h) => p('M', w * .56, h * .01, 'C', w * .60, h * .14, w * .82, h * .20, w * .90, h * .42, 'C', w * .97, h * .66, w * .86, h * .88, w * .70, h * .94, 'C', w * .62, h * .88, w * .56, h * .90, w * .5, h * .98, 'C', w * .44, h * .90, w * .38, h * .88, w * .30, h * .94, 'C', w * .12, h * .88, w * .04, h * .66, w * .11, h * .46, 'C', w * .16, h * .36, w * .24, h * .34, w * .24, h * .20, 'C', w * .34, h * .24, w * .52, h * .16, w * .56, h * .01, 'Z'),
        glocke: (w, h) => p('M', w * .5, h * .03, 'C', w * .72, h * .03, w * .78, h * .20, w * .80, h * .44, 'C', w * .82, h * .66, w * .90, h * .76, w * .98, h * .84, 'C', w * .92, h * .94, w * .80, h * .90, w * .72, h * .92, 'C', w * .62, h * .99, w * .56, h * .92, w * .5, h * .92, 'C', w * .44, h * .92, w * .38, h * .99, w * .28, h * .92, 'C', w * .20, h * .90, w * .08, h * .94, w * .02, h * .84, 'C', w * .10, h * .76, w * .18, h * .66, w * .20, h * .44, 'C', w * .22, h * .20, w * .28, h * .03, w * .5, h * .03, 'Z'),
        wolke: (w, h) => p('M', w * .30, h * .16, 'C', w * .36, h * .00, w * .62, h * .00, w * .68, h * .13, 'C', w * .86, h * .08, w * .98, h * .26, w * .89, h * .40, 'C', w * 1.02, h * .52, w * .98, h * .74, w * .82, h * .76, 'C', w * .78, h * .92, w * .60, h * .94, w * .52, h * .85, 'C', w * .42, h * .97, w * .22, h * .92, w * .20, h * .77, 'C', w * .02, h * .74, w * .00, h * .52, w * .11, h * .42, 'C', w * .02, h * .26, w * .14, h * .10, w * .30, h * .16, 'Z'),
        fladen: (w, h) => p('M', w * .5, h * .12, 'C', w * .80, h * .10, w * .98, h * .20, w * .97, h * .36, 'C', w * .99, h * .56, w * .92, h * .66, w * .95, h * .80, 'C', w * .86, h * .92, w * .78, h * .76, w * .70, h * .80, 'C', w * .62, h * .94, w * .54, h * .78, w * .46, h * .82, 'C', w * .38, h * .94, w * .30, h * .78, w * .22, h * .80, 'C', w * .14, h * .90, w * .06, h * .88, w * .05, h * .78, 'C', w * .09, h * .64, w * .01, h * .56, w * .03, h * .36, 'C', w * .02, h * .20, w * .20, h * .10, w * .5, h * .12, 'Z'),
        herz: (w, h) => p('M', w * .5, h * .22, 'C', w * .60, h * .00, w * .97, h * .02, w * .96, h * .34, 'C', w * .95, h * .62, w * .66, h * .76, w * .56, h * .96, 'C', w * .50, h * 1.0, w * .40, h * .98, w * .34, h * .99, 'C', w * .42, h * .92, w * .40, h * .84, w * .30, h * .74, 'C', w * .12, h * .60, w * .04, h * .50, w * .04, h * .34, 'C', w * .03, h * .02, w * .40, h * .00, w * .5, h * .22, 'Z'),
        tropfen: (w, h) => p('M', w * .5, h * .01, 'C', w * .56, h * .20, w * .94, h * .36, w * .94, h * .62, 'C', w * .94, h * .84, w * .78, h * .90, w * .70, h * .88, 'C', w * .64, h * .99, w * .54, h * .98, w * .5, h * .91, 'C', w * .46, h * .98, w * .36, h * .99, w * .30, h * .88, 'C', w * .22, h * .90, w * .06, h * .84, w * .06, h * .62, 'C', w * .06, h * .36, w * .44, h * .20, w * .5, h * .01, 'Z')
    };
    // ghost stuff: coloured, soft inner light, thin towards the hem, bright rim
    GH.Stift.prototype.leib = function (d, f, o) {
        o = Object.assign({ l: 4.5 }, o); const s = this, c = s.c, q = this.pfad(d); f = Array.isArray(f) ? f : [F.hell(f, .45), f, F.dunkel(f, .22)];
        this.form(q, { f, l: 0, s: .55, h: .72, w: 'kissen', g: .55 });
        c.save(); c.clip(q); s.fleck(q.bx + q.bw * .36, q.by + q.bh * .22, q.bw * .42, q.bh * .26, '#ffffff', .55); s.fleck(q.bx + q.bw * .5, q.by + q.bh * .55, q.bw * .5, q.bh * .3, F.hell(f[1], .5), .35);
        c.strokeStyle = F.a('#ffffff', .30); c.lineJoin = 'round'; for (const k of [16, 9, 4]) { c.lineWidth = k; c.stroke(q); } c.strokeStyle = F.a(F.dunkel(f[1], .4), .20); c.lineWidth = 9; for (const x of [.3, .5, .7]) { c.beginPath(); c.moveTo(q.bx + q.bw * x, q.by + q.bh * .72); c.quadraticCurveTo(q.bx + q.bw * (x + .03), q.by + q.bh * .82, q.bx + q.bw * (x - .01), q.by + q.bh * .93); c.stroke(); } c.restore();
        if (o.saum !== false) { for (const [k, w] of [[c, .52]]) { k.save(); k.globalCompositeOperation = 'destination-out'; const g = k.createLinearGradient(0, q.by + q.bh * .62, 0, q.by + q.bh); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${w})`); k.fillStyle = g; k.fillRect(q.bx - 20, q.by + q.bh * .6, q.bw + 40, q.bh * .5); k.restore(); } }
        c.strokeStyle = F.misch(F.dunkel(f[1], .62), '#2a1450', .4); c.lineWidth = o.l; c.lineJoin = 'round'; c.globalAlpha = .9; c.stroke(q); c.globalAlpha = 1; return q;
    };

    // ---------- faces ----------
    const g2 = (id, w, h, male) => GH.gemeinDazu([{ id: 'a:' + id, w, h, ax: w / 2, ay: h / 2, mitte: true, male }]); const D = '#2a1450';
    g2('rund', 60, 66, s => { s.form(O.oval(0, 0, 24, 27), { f: ['#ffffff', '#dfe4ff'], l: 4.5, w: 'kugel', h: .6 }); });
    g2('gross', 78, 84, s => { s.form(O.oval(0, 0, 33, 36), { f: ['#ffffff', '#dfe4ff'], l: 4.5, w: 'kugel', h: .6 }); });
    g2('muede', 60, 66, s => { s.form(O.oval(0, 0, 24, 27), { f: ['#ffffff', '#dfe4ff'], l: 4.5, w: 'kugel', h: .6 }); s.in(O.oval(0, 0, 24, 27), () => s.form('M-30 -32H30V-2C12 5 -12 5 -30 -2Z', { f: ['#a998dc', '#8572c0'], l: 4, h: .7 })); });
    g2('schlitz', 64, 40, s => { s.form('M-26 2C-14 -18 14 -18 26 2C14 14 -14 14 -26 2Z', { f: ['#ffffff', '#dfe4ff'], l: 4.5, h: .6 }); });
    g2('eins', 110, 110, s => { s.form(O.oval(0, 0, 46, 47), { f: ['#ffffff', '#dfe4ff'], l: 5, w: 'kugel', h: .6 }); });
    g2('froh', 60, 44, s => { s.strich('M-21 12C-14 -15 14 -15 21 12', { f: D, l: 8 }); });
    g2('zu', 60, 44, s => { s.strich('M-21 -4C-14 13 14 13 21 -4M-20 0L-27 6M20 0L27 6M0 9V17', { f: D, l: 6 }); });
    g2('zwick', 60, 50, s => { s.strich('M-18 -15L14 0L-18 15', { f: D, l: 8 }); });
    g2('dreh', 64, 64, s => { s.form(O.oval(0, 0, 26, 27), { f: '#ffffff', l: 4.5, h: .6 }); let d = 'M0 0'; for (let i = 1; i < 34; i++) { const a = i * .42, r = i * .62; d += `L${Math.cos(a) * r} ${Math.sin(a) * r}`; } s.wackel = .3; s.strich(d, { f: D, l: 4 }); });
    g2('sternauge', 70, 70, s => s.form(O.stern(0, 2, 31, 5, 15), { f: ['#fff6b8', '#ffc83c'], l: 4, e: .5 })); g2('herzauge', 66, 60, s => s.form(O.herz(0, 0, 23), { f: ['#ff9fc0', '#ef4b85'], l: 4, e: .3 }));
    g2('pupille', 34, 36, s => { s.form(O.oval(0, 0, 13, 15), { f: ['#3a1c6a', '#1a0a34'], l: 0, s: 0, g: .9 }); s.tupf(-4.5, -6, 5, '#ffffff'); s.tupf(5, 6, 2.6, '#bfe0ff'); });
    g2('backe', 60, 40, s => s.fleck(0, 0, 28, 17, '#ff6fa8', .75)); g2('braue', 56, 24, s => s.strich('M-20 5C-10 -6 10 -7 20 2', { f: D, l: 7 }));
    const m = (id, w, h, male) => g2('m-' + id, w, h, male), rot = ['#5a1038', '#8a1e4c'];
    m('laecheln', 70, 40, s => s.strich('M-26 -6C-14 14 14 14 26 -6', { f: D, l: 6.5 }));
    m('lachen', 96, 78, s => { const d = 'M-40 -26C-20 -18 20 -18 40 -26C42 14 24 33 0 33C-24 33 -42 14 -40 -26Z'; s.form(d, { f: rot, l: 5.5, h: .3 }); s.in(d, () => { s.form(O.oval(2, 28, 25, 17), { f: ['#ff94b4', '#f0608e'], l: 0, h: .5 }); s.form('M-34 -28H34L30 -12H-30Z', { f: '#ffffff', l: 0, h: .6 }); }); });
    m('grins', 92, 50, s => { const d = 'M-40 -14C-18 -5 18 -5 40 -14C38 12 20 20 0 20C-20 20 -38 12 -40 -14Z'; s.form(d, { f: ['#ffffff', '#e4e6ff'], l: 5.5, h: .5 }); s.in(d, () => s.strich('M-24 -20V22M-8 -20V24M8 -20V24M24 -20V22M-40 5C-18 12 18 12 40 5', { f: '#8a7ab8', l: 2.6 })); });
    m('zahn', 80, 54, s => { s.strich('M-30 -13C-16 12 16 12 30 -13', { f: D, l: 6.5 }); s.form('M-10 2H9L8 17C2 21 -5 21 -9 17Z', { f: '#ffffff', l: 4, h: .6 }); });
    m('zaehne', 84, 54, s => { s.strich('M-32 -13C-16 11 16 11 32 -13', { f: D, l: 6.5 }); for (const x of [-15, 13]) { s.form(`M${x - 7} 0H${x + 7}L${x} 18Z`, { f: '#ffffff', l: 4, h: .6 }); } });
    m('o', 50, 56, s => s.form(O.oval(0, 0, 17, 21), { f: rot, l: 5.5, h: .3 })); m('kuss', 40, 40, s => s.form(O.oval(0, 0, 9, 10), { f: ['#ff94b4', '#e0507e'], l: 5 }));
    m('zunge', 84, 78, s => { s.form('M-17 -8H15V14C14 34 -16 34 -17 14Z', { f: ['#ff94b4', '#ee5a88'], l: 5, h: .6 }); s.strich('M-1 -4V14', { f: '#c23a6a', l: 3 }); s.strich('M-32 -20C-16 -4 16 -4 32 -20', { f: D, l: 6.5 }); });
    m('schief', 70, 40, s => s.strich('M-24 6C-8 13 10 6 25 -9M20 -14L29 -5', { f: D, l: 6.5 })); m('welle', 78, 36, s => s.strich('M-30 0C-22 -12 -14 -12 -8 0C-2 12 6 12 12 0C18 -11 26 -10 30 0', { f: D, l: 6.5 }));
    m('gaehn', 74, 84, s => { const d = O.oval(0, 0, 28, 34); s.form(d, { f: rot, l: 5.5, h: .3 }); s.in(d, () => s.form(O.oval(0, 27, 21, 17), { f: '#ff7fa6', l: 0, h: .5 })); }); m('summ', 44, 26, s => s.strich('M-14 -2C-6 6 6 6 14 -2', { f: D, l: 6 }));
    m('dicke', 92, 58, s => { s.strich('M-13 0C-6 7 6 7 13 0', { f: D, l: 6 }); s.fleck(-33, 0, 13, 13, '#ffffff', .6); s.fleck(33, 0, 13, 13, '#ffffff', .6); });
    // look = [eyes, mouth]; null = the ghost's own
    const MIENEN = { normal: [null, null], lacht: ['froh', 'lachen'], kichert: ['froh', 'grins'], staunt: ['gross', 'o'], frech: ['rund', 'zunge'], zwinkert: ['wink', 'grins'], schlaeft: ['zu', 'summ'], gaehnt: ['zu', 'gaehn'], schwindlig: ['dreh', 'welle'], kitzlig: ['zwick', 'lachen'], stolz: ['froh', 'laecheln'], verliebt: ['herzauge', 'laecheln'], begeistert: ['sternauge', 'lachen'], pustet: ['zu', 'dicke'], pfeift: ['schlitz', 'kuss'], singt: ['froh', 'o'] };
    GH.MIENEN = MIENEN;

    // ---------- pictures of ghosts, drawn when needed ----------
    const bogen = new Map(); let klein = null;
    GH.geistBild = (id, sofort) => { if (GH.ohneBild) { return null; } let b = bogen.get(id); if (!b) { const d = GH.geister[id] || GH.grosse[id]; b = new GH.Blatt([{ id, w: d.w, h: d.h, ax: d.w / 2, ay: d.h / 2, male: d.male, allein: true, saat: GH.saatVon(id) }], { staerke: 1.1, korn: .5 }); bogen.set(id, b); } b.zuletzt = GH.zeit; if (!b.fertig) { if (sofort) { b.ganz(); } else { b.arbeite(4); } } return b.fertig ? b.bilder[id] : null; };
    GH.geisterPflege = behalten => { for (const [id, b] of bogen) { if (!behalten.includes(id) && GH.zeit - b.zuletzt > 20) { b.frei(); bogen.delete(id); } } };
    // all of them small, for album and fairy lights
    GH.geisterKlein = { baue(ms) { if (GH.ohneBild) { return true; } if (!klein) { const S = GH.S; GH.S = S * .62; klein = new GH.Blatt([...GH.geisterFolge.map(id => GH.geister[id]), ...Object.values(GH.grosse)].map(d => { const k = d.gross ? 200 / d.w : 1; return { id: d.id, w: d.w * k, h: d.h * k, ax: d.w * k / 2, ay: d.h * k / 2, saat: GH.saatVon(d.id), male: s => { s.c.scale(k, k); s.t.scale(k, k); d.male(s, d.w, d.h); } }; }), { korn: .5 }); GH.S = S; } return klein.arbeite(ms); }, bild: id => klein && klein.bilder[id], fertig: () => !!GH.ohneBild || !!(klein && klein.fertig) };

    // ---------- the springy net ----------
    class Netz {
        constructor() { this.o = new Float32Array(NN * 2); this.v = new Float32Array(NN * 2); this.p = new Float32Array(NN * 2); this.ruhe = new Float32Array(NN * 2); }
        takt(dt, k, d, c) {
            const { o, v } = this; k = k || 95; d = d || 4.6; c = c || 260;
            for (let q = 0; q < 2; q++) { const h = Math.min(dt, .034) / 2; for (let j = 0; j <= NY; j++) { for (let i = 0; i <= NX; i++) { const n = (j * (NX + 1) + i) * 2; for (let a = 0; a < 2; a++) { let s = 0, z = 0; if (i) { s += o[n - 2 + a]; z++; } if (i < NX) { s += o[n + 2 + a]; z++; } if (j) { s += o[n - (NX + 1) * 2 + a]; z++; } if (j < NY) { s += o[n + (NX + 1) * 2 + a]; z++; } v[n + a] += (-k * o[n + a] - d * v[n + a] + c * (s / z - o[n + a])) * h; } } } for (let n = 0; n < NN * 2; n++) { o[n] = K(o[n] + v[n] * h, -130, 130); } }
        }
        // push at a point of the drawing (u, v 0..1)
        stoss(u, v, x, y, r) { r = r || .3; for (let j = 0; j <= NY; j++) { for (let i = 0; i <= NX; i++) { const du = i / NX - u, dv = j / NY - v, w = Math.exp(-(du * du + dv * dv) / (r * r)), n = (j * (NX + 1) + i) * 2; this.v[n] += x * w; this.v[n + 1] += y * w; } } }
        // place on the finished net
        ort(u, v, q) { const x = K(u, 0, 1) * NX, y = K(v, 0, 1) * NY, i = Math.min(NX - 1, x | 0), j = Math.min(NY - 1, y | 0), a = x - i, b = y - j, n = (j * (NX + 1) + i) * 2, w = (NX + 1) * 2, P = this.p; q[0] = (P[n] * (1 - a) + P[n + 2] * a) * (1 - b) + (P[n + w] * (1 - a) + P[n + w + 2] * a) * b; q[1] = (P[n + 1] * (1 - a) + P[n + 3] * a) * (1 - b) + (P[n + w + 1] * (1 - a) + P[n + w + 3] * a) * b; return q; }
    }

    // ---------- nonsense ----------
    // each: { d: seconds, miene, start(g), takt(g, k, dt) } k = 0..1. They change g.pose (reset every frame): rot, sx, sy, dx, dy, dreh (turn around the upright axis), knick, wellen
    const S2 = Math.sin, PI = Math.PI, huegel = k => S2(K(k, 0, 1) * PI);
    GH.quatsch = {
        drehen: { d: 1.5, miene: 'schwindlig', takt(g, k) { g.pose.dreh = k * PI * 6; g.pose.dy = -huegel(k) * 30; } },
        purzeln: { d: 1.2, miene: 'lacht', takt(g, k) { g.pose.rot = GH.weich(k) * PI * 2 * g.seite; g.pose.dy = -huegel(k) * 46; } },
        hopsen: { d: 1.8, miene: 'lacht', takt(g, k) { const h = Math.abs(S2(k * PI * 4)); g.pose.dy = -h * 74; g.pose.sy = .78 + h * .36; g.pose.sx = 1.2 - h * .28; g.einmal(Math.floor(k * 4), () => g.ton('boing', { v: .5 })); } },
        jonglieren: { d: 2.6, miene: 'begeistert', takt(g, k, dt) { g.wirbel = { n: 4, r: 118, art: g.def.teilchen || 'stern', bogen: 1 }; g.pose.rot = S2(k * 22) * .06; } },
        pupsen: { d: 1.5, miene: 'staunt', start(g) { g.nachher(.35, () => { g.ton('pups', { h: g.def.lachen.h }); g.streu('pups', 7, { y: 80, vy: 60 }); g.netz.stoss(.5, .9, 0, -900, .4); g.miene('kichert', 1.4); }); }, takt(g, k) { const e = k < .24 ? k / .24 : Math.max(0, 1 - (k - .24) * 3); g.pose.sy = 1 - e * .2; g.pose.sx = 1 + e * .16; g.pose.dy = k > .24 ? -huegel((k - .24) / .76) * 110 : 0; } },
        niesen: { d: 1.8, miene: 'gaehnt', start(g) { g.nachher(1.05, () => { g.ton('hatschi', { h: g.def.lachen.h }); g.streu(g.def.teilchen || 'funke', 8, { vx: g.seite * 260 }); g.netz.stoss(.5, .4, -g.seite * 1100, 200, .45); g.miene('staunt', .8); }); }, takt(g, k) { const e = K(k / .58, 0, 1); g.pose.sy = 1 + (k < .58 ? e * .22 : 0); g.pose.sx = 1 - (k < .58 ? e * .12 : 0); g.pose.rot = k < .58 ? -g.seite * e * .22 : g.seite * .3 * Math.max(0, 1 - (k - .58) * 4); } },
        dehnen: { d: 1.8, miene: 'frech', takt(g, k) { const e = huegel(k); g.pose.sy = 1 + e * .55; g.pose.sx = 1 - e * .34; g.pose.wellen = e * 12; } },
        platt: { d: 1.7, miene: 'frech', takt(g, k) { const e = k < .15 ? k / .15 : k > .75 ? (1 - k) / .25 : 1; g.pose.sy = 1 - e * .52; g.pose.sx = 1 + e * .46; g.einmal(1, () => g.ton('platsch', { v: .4 })); } },
        aufblasen: { d: 2.4, miene: 'pustet', start(g) { g.nachher(1.5, () => { g.ton('furz', { h: g.def.lachen.h, v: .7 }); g.streu('staub', 6, {}); g.miene('schwindlig', 1); }); }, takt(g, k) { if (k < .62) { const e = GH.weich(k / .62); g.pose.sx = g.pose.sy = 1 + e * .5; } else { const q = (k - .62) / .38, a = q * PI * 4; g.pose.dx = S2(a) * 150 * (1 - q); g.pose.dy = -Math.cos(a) * 90 * (1 - q) + 90 * (1 - q) - 60 * huegel(q); g.pose.rot = q * 9; g.pose.sx = g.pose.sy = 1.5 - q * .5; } } },
        blasen: { d: 2.2, miene: 'pfeift', takt(g, k, dt) { g.alle(.13, () => { g.streu('blase', 1, { y: 6, vx: g.seite * 70, vy: -40 }); g.ton('blubb', { h: GH.von(.9, 1.6), v: .35 }); }); g.pose.rot = S2(k * 14) * .08; } },
        singen: { d: 2.4, miene: 'singt', start(g) { g.ton('singen', { h: g.def.lachen.h }); }, takt(g, k) { g.alle(.3, () => g.streu('note', 1, { y: -70 })); g.pose.rot = S2(k * PI * 6) * .14; g.pose.sy = 1 + S2(k * PI * 12) * .05; } },
        schnarchen: { d: 2.6, miene: 'schlaeft', start(g) { g.ton('schnarch', { h: g.def.lachen.h }); }, takt(g, k) { g.alle(.6, () => g.streu('zett', 1, { x: 40, y: -70 })); g.pose.rot = .2 * g.seite * huegel(k); g.pose.sy = 1 + S2(k * PI * 5) * .07; g.pose.dy = 18 * huegel(k); } },
        tanzen: { d: 2.4, miene: 'stolz', takt(g, k) { const a = k * PI * 8; g.pose.dx = S2(a / 2) * 46; g.pose.rot = S2(a / 2) * .26; g.pose.dy = -Math.abs(S2(a)) * 26; g.pose.sx = 1 + S2(a * 2) * .06; g.pose.wellen = 9; } },
        schluckauf: { d: 2.2, miene: 'staunt', takt(g, k) { const n = Math.floor(k * 4), q = k * 4 - n; g.einmal(n, () => { g.ton('hicks', { h: g.def.lachen.h * (1 + n * .1) }); g.netz.stoss(.5, .3, 0, -700, .4); if (n === 2) { g.streu('blase', 2, { y: -20 }); } }); g.pose.dy = -Math.exp(-q * 5) * 38 * Math.min(1, q * 12); } },
        grimasse: { d: 2, miene: 'frech', takt(g, k) { g.pose.rot = S2(k * PI * 10) * .12; g.pose.sx = 1 + S2(k * PI * 4) * .2; g.pose.sy = 1 - S2(k * PI * 4) * .16; g.gesichtK = 1 + huegel(k) * .5; } },
        flitzen: { d: 1.5, miene: 'begeistert', start(g) { g.ton('husch', { h: 1.2 }); }, takt(g, k) { const a = k * PI * 2; g.pose.dx = S2(a) * 190 * g.seite; g.pose.dy = -(1 - Math.cos(a)) * 40; g.pose.rot = Math.cos(a) * .4 * g.seite; g.pose.sx = 1 + Math.abs(Math.cos(a)) * .3; g.pose.sy = 1 - Math.abs(Math.cos(a)) * .18; } },
        verstecken: { d: 1.9, miene: 'staunt', takt(g, k) { const e = k < .2 ? 1 - k / .2 : k > .72 ? (k - .72) / .28 : 0; g.durchsicht = .16 + GH.weich(e) * .84; g.einmal(1, () => g.ton('husch', { v: .5 })); if (k > .74) { g.einmal(2, () => { g.miene('lacht', 1); g.ton('huhu', { h: g.def.lachen.h }); }); } } },
        bibbern: { d: 1.5, miene: 'schwindlig', takt(g, k, dt) { g.pose.dx = S2(GH.zeit * 52) * 6; g.netz.stoss(GH.zufall(), GH.zufall(), GH.von(-190, 190), GH.von(-190, 190), .2); g.einmal(1, () => g.ton('klapper', { h: g.def.lachen.h })); } },
        verbeugen: { d: 1.8, miene: 'stolz', takt(g, k) { const e = huegel(k); g.pose.rot = e * .85 * g.seite; g.pose.dy = e * 20; if (k > .4) { g.einmal(1, () => { g.streu(g.def.teilchen || 'stern', 6, { y: -80, vy: -160 }); g.ton('pling', { h: 1.2 }); }); } } },
        pfeifen: { d: 2, miene: 'pfeift', start(g) { g.ton('pfeifen', { h: g.def.lachen.h }); }, takt(g, k) { g.alle(.35, () => g.streu('note', 1, { y: -20, vx: g.seite * 80 })); g.pose.dy = S2(k * PI * 6) * 9; g.pose.rot = S2(k * PI * 3) * .1; } },
        ruelpsen: { d: 1.6, miene: 'pustet', start(g) { g.nachher(.7, () => { g.ton('ruelps', { h: g.def.lachen.h }); g.streu('dampf', 5, { y: -10, vx: g.seite * 90 }); g.miene('kichert', 1.2); g.netz.stoss(.5, .4, 0, 500, .5); }); }, takt(g, k) { const e = k < .44 ? k / .44 : 0; g.pose.sx = 1 + e * .2; g.pose.sy = 1 - e * .05; } },
        zerfliessen: { d: 2.4, miene: 'schwindlig', takt(g, k) { const e = huegel(k); g.pose.sy = 1 - e * .62; g.pose.sx = 1 + e * .55; g.pose.dy = e * 62; g.pose.wellen = 6 + e * 14; g.einmal(1, () => g.ton('blubb', { h: .7 })); } },
        verdoppeln: { d: 2, miene: 'frech', takt(g, k) { g.doppel = huegel(k); g.einmal(1, () => g.ton('zauber', { v: .5 })); } },
        winken: { d: 1.7, miene: 'lacht', takt(g, k) { g.pose.rot = S2(k * PI * 8) * .16; g.pose.dy = -huegel(k) * 20; g.einmal(1, () => g.ton('huhu', { h: g.def.lachen.h, v: .8 })); } }
    };

    // ---------- a ghost ----------
    class Geist {
        constructor(def) {
            this.def = def; this.id = def.id; this.x = 0; this.y = 0; this.vx = 0; this.vy = 0; this.z = .86; this.gr = 1; this.da = 1; this.netz = new Netz(); this.seite = GH.zufall() < .5 ? -1 : 1; this.t0 = GH.zufall() * 9;
            this.mienenT = 0; this.mi = 'normal'; this.blinz = 2; this.pose = {}; this.q = null; this.spaeter = []; this.glueh = .25; this.zug = 0; this.durchsicht = 1; this.farbe = F.ton(def.farbe); this.blick = [0, 0]; this.poseNeu();
        }
        poseNeu() { const p2 = this.pose; p2.rot = p2.dx = p2.dy = p2.dreh = p2.wellen = 0; p2.sx = p2.sy = 1; this.gesichtK = 1; this.wirbel = null; this.doppel = 0; }
        ton(name, o) { GH.ton && GH.ton.spiel(name, Object.assign({ pan: K(this.x / 700, -1, 1) }, o)); }
        kicher(v) { const l = this.def.lachen; this.ton('lachen', { art: l.art, h: l.h * GH.von(.95, 1.06), v: v == null ? 1 : v }); }
        streu(art, n, o) { o = Object.assign({ x: 0, y: 0 }, o); o.x = this.x + o.x * this.gr; o.y = this.y + o.y * this.gr; GH.teilchen.neu(art, n, o); }
        nachher(s, fn) { this.spaeter.push({ t: s, fn }); }
        miene(m2, d) { this.mi = m2; this.mienenT = d || 1.2; }
        einmal(n, fn) { if (this.qe !== n && (this.qe == null || n > this.qe)) { this.qe = n; fn(); } }
        alle(s, fn) { if (this.qt - (this.qa || 0) >= s) { this.qa = this.qt; fn(); } }
        mach(name) { const q = GH.quatsch[name]; if (!q) { GH.fehlerMelden(new Error(this.id + ': Quatsch fehlt: ' + name)); return; } this.q = q; this.qt = 0; this.qe = null; this.qa = 0; this.seite = GH.zufall() < .5 ? -1 : 1; this.miene(q.miene || 'lacht', q.d); if (q.start) { q.start(this); } }
        stups(x, y, k) { const u = (x - this.x) / (this.def.w * this.gr) + .5, v = (y - this.y) / (this.def.h * this.gr) + .5, w = GH.zufall() * 6.28; this.netz.stoss(u, v, Math.cos(w) * 500 * (k || 1) + (this.x - x) * 5, 420 * (k || 1) + (this.y - y) * 3, .34); }
        trifft(x, y, extra) { const w = Math.max(130, this.def.w * this.gr) / 2 + (extra || 0), h = Math.max(130, this.def.h * this.gr) / 2 + (extra || 0); return Math.abs(x - this.x - this.pose.dx) < w && Math.abs(y - this.y - this.pose.dy) < h; }
        takt(dt) {
            this.poseNeu(); this.durchsicht = GH.nah(this.durchsicht, 1, 6, dt);
            if (this.q) { this.qt += dt; const k = this.qt / this.q.d; if (k >= 1) { this.q = null; } else { this.q.takt(this, k, dt); } }
            if (this.spaeter.length) { const l = this.spaeter; this.spaeter = []; for (const s of l) { s.t -= dt; if (s.t <= 0) { s.fn(); } else { this.spaeter.push(s); } } }
            const ax = this.vx, ay = this.vy; this.x += this.vx * dt; this.y += this.vy * dt;
            const bx = K((ax - (this.lvx || 0)), -260, 260), by = K((ay - (this.lvy || 0)), -260, 260); this.lvx = ax; this.lvy = ay;
            const v = this.netz.v; for (let j = 0; j <= NY; j++) { const w = (.25 + j / NY) * 1.4; for (let i = 0; i <= NX; i++) { const n = (j * (NX + 1) + i) * 2; v[n] -= bx * w; v[n + 1] -= by * w * .7; } }
            this.netz.takt(dt);
            this.mienenT -= dt; if (this.mienenT <= 0) { this.mi = this.ruheMiene || 'normal'; } this.blinz -= dt; if (this.blinz < -.14) { this.blinz = GH.von(1.6, 4.5); }
            const b = GH.blickziel(this.x, this.y); this.blick[0] = GH.nah(this.blick[0], b[0], 8, dt); this.blick[1] = GH.nah(this.blick[1], b[1], 8, dt);
            this.form();
        }
        // rest shape + movement + springs = finished net
        form() {
            const d = this.def, p2 = this.pose, P = this.netz.p, o2 = this.netz.o, t = GH.zeit + this.t0, w = d.w * this.gr * p2.sx, h = d.h * this.gr * p2.sy, c = Math.cos(p2.rot), s = Math.sin(p2.rot), tw = p2.dreh ? Math.cos(p2.dreh) : 1, neig = K(this.vx * .0011, -.5, .5), X = this.x + p2.dx, Y = this.y + p2.dy, z = this.zug, q = this.zugZiel;
            for (let j = 0; j <= NY; j++) {
                const v = j / NY, wel = S2(t * 3.1 + v * 3.4) * (5 + p2.wellen) * v * v * 1.5, k2 = S2(t * 1.9 + v * 2) * .02;
                for (let i = 0; i <= NX; i++) {
                    const u = i / NX, n = (j * (NX + 1) + i) * 2; let x = (u - .5) * w * tw * (1 + k2) + wel * this.gr - neig * v * v * h * .8, y = (v - .5) * h + Math.cos(t * 3.7 + u * 6) * 4.4 * v * v * this.gr;
                    x += o2[n] * this.gr; y += o2[n + 1] * this.gr; let px = X + x * c - y * s, py = Y + x * s + y * c;
                    if (z > 0) { const e = GH.weich(K(z * 1.75 - v * .75, 0, 1)), en = 1 - S2(K(z * 1.75 - v * .75, 0, 1) * PI) * .55; px = q[0] + (px - q[0]) * (1 - e) * en; py = GH.misch(py, q[1], e); }
                    P[n] = px; P[n + 1] = py;
                }
            }
        }
        zeichne(b, bild, a) {
            const s = bild || GH.geistBild(this.id); if (!s) { return; } const N2 = this.netz, P = N2.p, al = (a == null ? 1 : a) * this.da * this.durchsicht, G = GH.gemein.b, gl = this.glueh;
            const opt = { z: this.z, dick: gl, a: al, leucht: this.def.gross ? .93 : .86, spiegel: false }, zeig = (dx, dy, o) => b.netz('geist', s, NX, NY, (u, v, q) => { const n = (Math.round(v * NY) * (NX + 1) + Math.round(u * NX)) * 2; q[0] = P[n] + dx; q[1] = P[n + 1] + dy; }, o);
            const h = GH.gemein.halo; if (this.z > .7) { b.bild('glanz', h, this.x + this.pose.dx, this.y + this.pose.dy, { sx: this.def.w * this.gr / 95 * (1 - this.zug * .8), sy: this.def.h * this.gr / 100 * (1 - this.zug * .8), a: (.09 + gl * .05) * al, ton: this.farbe }); }
            if (this.doppel > .02) { for (const q of [-1, 1]) { zeig(q * this.doppel * 170, this.doppel * 16, Object.assign({}, opt, { a: al * .5 })); this.gesicht(b, G, al * .6, q * this.doppel * 170, this.doppel * 16); } }
            zeig(0, 0, opt); this.gesicht(b, G, al, 0, 0);
            if (this.wirbel) { const w = this.wirbel; for (let i = 0; i < w.n; i++) { const a2 = GH.zeit * 4.4 + i * 6.283 / w.n, sp = GH.gemein.teil(w.art, i), k = 44 / sp.h; b.bild(GH.gemein.leuchtet[w.art] ? 'glanz' : 'vorn', sp, this.x + Math.cos(a2) * w.r * .8 * this.gr, this.y - 96 * this.gr + S2(a2) * w.r * .55 * this.gr - 20, { rot: a2, sx: k, sy: k, a: al }); } }
        }
        // the same ghost at another place, with another look: { miene, a, blinz (false = never blinks), ton }
        kopie(b, x, y, o) { const s = GH.geistBild(this.id); if (!s) { return; } const mi = this.mi, bl = this.blinz, P = this.netz.p, dx = x - this.x, dy = y - this.y, a = o && o.a == null ? 1 : o.a; if (o && o.miene) { this.mi = o.miene; } if (o && o.blinz === false) { this.blinz = 9; } else if (o && o.blinz === true) { this.blinz = -.05; }
            b.netz('geist', s, NX, NY, (u, v, q) => { const n = (Math.round(v * NY) * (NX + 1) + Math.round(u * NX)) * 2; q[0] = P[n] + dx; q[1] = P[n + 1] + dy; }, { z: this.z, dick: this.glueh, a, leucht: .88, ton: o && o.ton }); if (!(o && o.hinten)) { this.gesicht(b, GH.gemein.b, a, dx, dy); } this.mi = mi; this.blinz = bl; }
        gesicht(b, G, a, dx, dy) {
            const f = this.def.gesicht; if (!f || this.vonHinten) { return; } const M = MIENEN[this.mi] || MIENEN.normal, q = [0, 0], r = [0, 0], N2 = this.netz, d = this.def, gr = (f.gr || 1) * this.gr * this.gesichtK * (1 - GH.weich(K(this.zug * 1.7 - .4, 0, 1)) * .85);
            if (Math.cos(this.pose.dreh || 0) < 0) { return; }
            const fx = f.x == null ? .5 : f.x, fy = f.y == null ? .4 : f.y, ab = (f.ab || 54) / d.w / 2 * this.gesichtK; N2.ort(fx - .1, fy, q); N2.ort(fx + .1, fy, r); const rot = Math.atan2(r[1] - q[1], r[0] - q[0]), qu = K(GH.abstand(q[0], q[1], r[0], r[1]) / (.2 * d.w * this.gr), .3, 1.6), o = (sx, sy, ro) => ({ z: this.z + .02, dick: this.glueh * .6, a, leucht: 1, rot: rot + (ro || 0), sx: gr * sx * qu, sy: gr * sy });
            const bx = this.blick[0] * 8 * gr, by = this.blick[1] * 8 * gr; let art = M[0] || f.augen || 'rund'; const eins = art === 'eins' || (f.augen === 'eins');
            const auge = (u, seite) => {
                N2.ort(u, fy, q); let k = art; if (k === 'wink') { k = seite > 0 ? 'froh' : 'rund'; } if (eins && (k === 'rund' || k === 'gross')) { k = 'eins'; } const offen = ['rund', 'gross', 'muede', 'schlitz', 'eins'].includes(k), zu = offen && this.blinz < 0 ? .12 : 1, gk = eins && !offen ? 1.5 : 1;
                b.bild('geist', G['a:' + k], q[0] + dx, q[1] + dy, o(gk * (k === 'zwick' ? -seite || 1 : 1), zu * gk)); if (offen && zu === 1) { const e = k === 'eins' ? 1.7 : k === 'gross' ? 1.15 : k === 'schlitz' ? .7 : 1; b.bild('geist', G['a:pupille'], q[0] + dx + bx * (k === 'eins' ? 1.7 : 1), q[1] + dy + by * (k === 'eins' ? 1.5 : 1) + (k === 'muede' ? 7 * gr : 0), o(e, e)); }
            };
            if (f.backen !== false) { for (const e of [-1, 1]) { N2.ort(fx + e * ab * 1.75, fy + 26 / d.h * (f.gr || 1), q); b.bild('geist', G['a:backe'], q[0] + dx, q[1] + dy, Object.assign(o(.85, .85), { a: a * (.55 + this.glueh * .4) })); } }
            if (eins) { auge(fx, 0); } else { auge(fx - ab, -1); auge(fx + ab, 1); }
            if (f.brauen) { for (const e of [-1, 1]) { N2.ort(fx + e * ab, fy - 40 / d.h * (f.gr || 1), q); b.bild('geist', G['a:braue'], q[0] + dx, q[1] + dy, o(e, 1, e * f.brauen)); } }
            N2.ort(fx, fy + (f.mundAb || 46) / d.h * (f.gr || 1), q); const mu = M[1] || f.mund || 'laecheln', la = mu === 'lachen' || mu === 'gaehn' ? 1 + S2(GH.zeit * 17) * .08 : 1; b.bild('geist', G['a:m-' + mu], q[0] + dx, q[1] + dy, o(1, la));
        }
        // floats towards a point; arrive smoothly
        zu(x, y, tempo, dt) { const dx = x - this.x, dy = y - this.y, e = Math.hypot(dx, dy) || 1, v = Math.min(tempo, e * 2.6); this.vx = GH.nah(this.vx, dx / e * v, 3.4, dt); this.vy = GH.nah(this.vy, dy / e * v, 3.4, dt); return e; }
    }
    GH.Geist = Geist; GH.Netz = Netz; GH.NETZ = [NX, NY];
})();
