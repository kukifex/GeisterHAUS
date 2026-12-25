/* GeisterHAUS - kulisse.js: building blocks of the scenery, shared by all rooms (all crooked, all with relief).

   In hinten(s, B):   origin = middle of the top edge, x from -B to B, floor line at y = 780.
     GH.wand(s, B, { art, f, f2, f3, sockel, sockelH, leiste, decke, stein })
         art: 'streifen' 'damast' 'rauten' 'sterne' 'punkte' 'blumen' 'noten' 'fliesen' 'stein' 'bretter' 'glas' 'putz'
         f = wall colour, f2 = pattern colour, f3 = second pattern colour (dots inside the pattern)
         sockel = colour of the panelling (false = none), sockelH = its height (190), leiste = colour of the rails, decke = colour of the ceiling beams (false = none)
     GH.fensterBild(s, x, y, w, h, { form: 'bogen' | 'eckig' | 'rund', rahmen, mond, kreuz, tiefe })      x, y = top left. Paints the night sky
         (glows by itself), hills, stars, frame and sill. Add the same rectangle to `fenster` of the room (x = middle!) for weather and moonbeam.
     GH.balken(s, x, y, w, h, f)     beam      GH.rohr(s, path, thickness, colour)     pipe
     GH.nische(s, x, y, w, h, f)     dark niche
   The floor is a picture of its own:   boden: { art: 'dielen' | 'fliesen' | 'schach' | 'stein' | 'teppich' | 'erde', f, f2 }  in the room definition.
   Depth on the floor: a thing standing at height y stands at z = GH.tiefe(y) (780 -> 0, 1000 -> .8). */
(function () {
    'use strict';
    const GH = window.GH, F = GH.farbe, O = GH.form;
    GH.tiefe = y => GH.klemm((y - 780) / 275, 0, .8);

    const MUSTER = {
        streifen(s, B, o, y1) { const c = s.c, n = 92; for (let x = -B - 20, i = 0; x < B; x += n, i++) { const p = s.pfad(`M${x} -10L${x + n * .52} -10L${x + n * .52 + 5} ${y1}L${x + 4} ${y1}Z`); c.globalAlpha = .55; c.fillStyle = o.f2; c.fill(p); c.globalAlpha = 1; s.t.fillStyle = s.tf(.2, 0, .1); s.t.fill(p); c.strokeStyle = F.a(o.f3 || F.hell(o.f2, .5), .5); c.lineWidth = 2; c.stroke(s.pfad(`M${x + n * .26} -10L${x + n * .26 + 4} ${y1}`)); } },
        damast(s, B, o, y1) { const dx = 118, dy = 132; for (let r = 0, y = 34; y < y1 + 40; y += dy / 2, r++) { for (let x = -B - dx + (r % 2) * dx / 2; x < B + dx; x += dx) { s.bei(x, y, s.zz(-.04, .04), 1, () => { const a = { f: o.f2, l: 0, s: 0, h: .24, a: .74, g: .14 }; s.form('M0 -46C16 -30 28 -22 20 -4C36 -14 46 2 30 14C20 22 8 14 0 38C-8 14 -20 22 -30 14C-46 2 -36 -14 -20 -4C-28 -22 -16 -30 0 -46Z', a); s.form('M0 -30C8 -18 10 -8 0 4C-10 -8 -8 -18 0 -30Z', { f: o.f3 || F.hell(o.f2, .35), l: 0, s: 0, h: .3, a: .8 }); s.tupf(0, 48, 5, o.f2, { h: .22, a: .7 }); }); } } },
        rauten(s, B, o, y1) { const d = 74; for (let y = -10, r = 0; y < y1 + d; y += d / 2 * 1.3, r++) { for (let x = -B - d + (r % 2) * d / 2; x < B + d; x += d) { s.form(O.vieleck([x, y - d * .62, x + d * .46, y, x, y + d * .62, x - d * .46, y]), { f: s.r() < .5 ? o.f2 : F.misch(o.f, o.f2, .7), l: 0, s: 0, h: .22, a: .5 }); s.tupf(x, y, 6, o.f3 || '#e8c36a', { h: .34, a: .8, g: .3 }); } } },
        sterne(s, B, o, y1) { for (let i = 0; i < B * y1 / 5200; i++) { const x = s.zz(-B, B), y = s.zz(10, y1), r = s.zz(5, 17); s.bei(x, y, s.zz(-.5, .5), 1, () => s.form(O.stern(0, 0, r, 5, r * .5), { f: s.r() < .3 ? o.f3 || o.f2 : o.f2, l: 0, s: 0, h: .28, a: .82, g: .3 })); } },
        punkte(s, B, o, y1) { const d = 66; for (let y = 20, r = 0; y < y1 + 20; y += d * .75, r++) { for (let x = -B + (r % 2) * d / 2; x < B + d; x += d) { s.tupf(x + s.zz(-3, 3), y + s.zz(-3, 3), s.zz(9, 13), (r + Math.round(x / d)) % 3 ? o.f2 : o.f3 || o.f2, { h: .24, a: .8, s: 0 }); } } },
        blumen(s, B, o, y1) { const d = 104; for (let y = 30, r = 0; y < y1 + 40; y += d * .72, r++) { for (let x = -B + (r % 2) * d / 2; x < B + d; x += d) { s.bei(x + s.zz(-6, 6), y + s.zz(-6, 6), s.zz(-.6, .6), s.zz(.85, 1.15), () => { s.strich('M0 0C6 20 -4 34 4 52', { f: F.a(o.f3 || '#5f8d5a', .8), l: 4, h: .2 }); s.form('M3 30C16 20 26 26 30 34C20 40 10 40 3 30Z', { f: o.f3 || '#5f8d5a', l: 0, s: 0, h: .22, a: .8 }); for (let i = 0; i < 5; i++) { const a = i * 1.257; s.tupf(Math.cos(a) * 12, Math.sin(a) * 12, 10, o.f2, { h: .26, a: .85 }); } s.tupf(0, 0, 7, '#f6d57a', { h: .34 }); }); } } },
        noten(s, B, o, y1) { MUSTER.streifen(s, B, o, y1); for (let i = 0; i < B / 13; i++) { s.bei(s.zz(-B, B), s.zz(30, y1 - 20), s.zz(-.25, .25), s.zz(.7, 1.1), () => { s.strich('M0 0L4 -38L22 -30', { f: o.f3, l: 4, h: .3, a: .85 }); s.tupf(-5, 1, 9, o.f3, { ry: 7, h: .32, a: .9 }); }); } },
        fliesen(s, B, o, y1) { const d = o.d || 70; for (let y = -8, r = 0; y < y1; y += d, r++) { for (let x = -B - 10; x < B + d; x += d) { const f = s.r() < .16 ? o.f2 : F.misch(o.f, s.r() < .5 ? '#ffffff' : '#2a1a55', s.r() * .12); s.form(O.kasten(x + 2, y + 2, d - 5, d - 5, 7), { f, l: 0, s: .8, h: .3, g: .75 }); if (s.r() < .05) { s.strich(`M${x + 12} ${y + 10}L${x + 26} ${y + 30}L${x + 20} ${y + 50}`, { f: F.a('#2a1a55', .5), l: 2 }); } if (s.r() < .1 && o.f3) { s.tupf(x + d / 2, y + d / 2, 11, o.f3, { h: .36, a: .85 }); for (const a of [0, 1.57, 3.14, 4.71]) { s.tupf(x + d / 2 + Math.cos(a) * 17, y + d / 2 + Math.sin(a) * 17, 7, o.f3, { h: .36, a: .7 }); } } } } },
        stein(s, B, o, y1) { let y = -20; while (y < y1) { const h = s.zz(46, 76); let x = -B - s.r() * 80; while (x < B) { const w = s.zz(74, 150); s.form(O.kasten(x + 3, y + 3, w - 6, h - 6, 15), { f: F.misch(o.f, s.r() < .5 ? o.f2 : F.dunkel(o.f, .3), s.r() * .7), m: 'stein', l: 3, h: s.zz(.22, .42), w: 'kissen' }); x += w; } y += h; } for (let i = 0; i < B / 70; i++) { const x = s.zz(-B, B), yy = s.zz(80, y1); for (let k = 0; k < 7; k++) { s.tupf(x + s.zz(-34, 34), yy + s.zz(-14, 14), s.zz(6, 15), F.misch(o.f3 || '#5f8d5a', '#1c3b3a', s.r() * .5), { h: .4, a: .85 }); } } },
        bretter(s, B, o, y1) { let x = -B - 20; while (x < B) { const w = s.zz(78, 116); s.form(`M${x + 2} -12L${x + w - 2 + s.zz(-3, 3)} -12L${x + w - 2 + s.zz(-3, 3)} ${y1}L${x + 2} ${y1}Z`, { f: F.misch(o.f, s.r() < .5 ? o.f2 : F.dunkel(o.f, .35), s.r() * .6), m: 'holz', dir: 'y', l: 3, h: s.zz(.22, .32) }); for (const ny of [60, y1 * .5, y1 - 60]) { s.tupf(x + w * .5, ny + s.zz(-6, 6), 4, '#2a1a3a', { h: .4, g: .6 }); } x += w; } },
        glas(s, B, o, y1) { s.form(O.kasten(-B - 10, -10, B * 2 + 20, y1 + 10), { f: ['#101a4e', '#2b3f8c', '#4a6cae'], l: 0, s: 0, h: .05, e: .20, g: .5 }); for (let i = 0; i < 70; i++) { s.tupf(s.zz(-B, B), s.zz(0, y1 * .7), s.zz(1.2, 3.4), '#fff7dc', { h: .06, e: .9 }); } },
        putz() { /* plain */ }
    };

    GH.wand = (s, B, o) => {
        o = Object.assign({ art: 'damast', f: '#5b4a8c', f2: '#4a3a78', leiste: null, sockel: '#6b3f4f', sockelH: 190, decke: '#4a2f45' }, o); const sh = o.sockel === false ? 0 : o.sockelH, y1 = 780 - sh, li = o.leiste || (o.sockel ? F.hell(o.sockel, .16) : '#7a5560');
        s.form(O.kasten(-B - 10, -10, B * 2 + 20, 800), { f: [F.dunkel(o.f, .18), o.f, F.dunkel(o.f, .1)], m: o.art === 'glas' ? null : 'putz', l: 0, s: 0, h: .15 });
        (MUSTER[o.art] || MUSTER.putz)(s, B, o, y1 + (sh ? 6 : 0));
        if (o.art !== 'glas') { for (let i = 0; i < 14; i++) { s.fleck(s.zz(-B, B), s.zz(0, y1), s.zz(90, 260), s.zz(60, 200), s.r() < .6 ? '#1b0f38' : '#cfc4ff', .07); } s.verlauf(-B - 10, 0, B * 2 + 20, 170, F.a('#140a30', .42), F.a('#140a30', 0)); }
        if (sh) {
            const f = o.sockel; s.form(O.kasten(-B - 10, y1, B * 2 + 20, sh), { f: [F.hell(f, .05), F.dunkel(f, .2)], m: 'holz', dir: 'x', l: 0, h: .2 });
            const w = 128; for (let x = -B - (B % w); x < B; x += w) { s.form(`M${x + 13} ${y1 + 32}L${x + w - 13} ${y1 + 32}L${x + w - 15} ${780 - 40}L${x + 15} ${780 - 40}Z`, { f: [F.dunkel(f, .22), F.dunkel(f, .05)], m: 'holz', dir: 'y', l: 3.4, h: .12 }); s.form(`M${x + 27} ${y1 + 46}L${x + w - 27} ${y1 + 46}L${x + w - 29} ${780 - 54}L${x + 29} ${780 - 54}Z`, { f: [F.hell(f, .10), f], m: 'holz', dir: 'y', l: 2.4, h: .34, w: 'kissen' }); }
            s.form(`M${-B - 10} ${y1 - 10}L${B + 10} ${y1 - 8}L${B + 10} ${y1 + 13}L${-B - 10} ${y1 + 12}Z`, { f: [F.hell(li, .2), F.dunkel(li, .15)], m: 'holz', dir: 'x', l: 3.6, h: .55, w: 'walze' });
        }
        s.form(`M${-B - 10} 748L${B + 10} 750L${B + 10} 790L${-B - 10} 790Z`, { f: [F.hell(li, .12), F.dunkel(li, .3)], m: 'holz', dir: 'x', l: 3.6, h: .5 });
        if (o.decke) { const d = o.decke; s.form(`M${-B - 10} -10L${B + 10} -10L${B + 10} 26L${-B - 10} 30Z`, { f: [F.dunkel(d, .3), d], m: 'holz', dir: 'x', l: 4, h: .7 }); s.form(`M${-B - 10} 27L${B + 10} 24L${B + 10} 44L${-B - 10} 47Z`, { f: [F.hell(d, .18), F.dunkel(d, .2)], m: 'holz', dir: 'x', l: 3.4, h: .5, w: 'walze' }); }
        s.verlauf(-B - 10, 640, B * 2 + 20, 150, F.a('#140a30', 0), F.a('#140a30', .22));
    };

    // floor: 2B x 236, painted from y = 764 (world) downwards; its height grows towards the viewer
    GH.bodenBild = (s, B, o) => {
        o = Object.assign({ art: 'dielen', f: '#7a4c45', f2: '#5d3a4d' }, o); const c = s.c, t = s.t, H = 236, flucht = (x, y) => x * (.80 + y / H * .42);
        c.fillStyle = o.f; c.fillRect(-B, 0, 2 * B, H);
        const tg = t.createLinearGradient(0, 0, 0, H); tg.addColorStop(0, s.tf(.02, 0, o.g || .3)); tg.addColorStop(1, s.tf(1, 0, o.g || .3)); t.fillStyle = tg; t.fillRect(-B, 0, 2 * B, H);
        const platte = (x0, x1, y0, y1, f, m) => { const p = s.pfad(O.vieleck([flucht(x0, y0), y0, flucht(x1, y0), y0, flucht(x1, y1), y1, flucht(x0, y1), y1])); c.fillStyle = f; c.fill(p); if (m) { c.save(); c.clip(p); GH.STOFFE[m](s, p, f, { dir: 'x' }); c.restore(); } c.strokeStyle = F.a(F.dunkel(f, .8), .75); c.lineWidth = 3; c.lineJoin = 'round'; c.stroke(p); c.save(); c.clip(p); c.translate(1.5, 2.5); c.strokeStyle = F.a('#ffe9c4', .16); c.lineWidth = 3; c.stroke(p); c.restore(); t.save(); t.globalAlpha = .35; t.strokeStyle = s.tf(.0, 0, 0); t.lineWidth = 2.5; t.stroke(p); t.restore(); };
        if (o.art === 'dielen') { const w = 86; for (let i = -Math.ceil(B * 1.3 / w); i * w < B * 1.3; i++) { let y = 0; while (y < H) { const h = y === 0 && s.r() < .5 ? s.zz(60, 140) : H; platte(i * w, (i + 1) * w, y, Math.min(H, y + h), F.misch(o.f, s.r() < .5 ? o.f2 : F.hell(o.f, .2), s.r() * .6), null); y += h; } }
            c.save(); for (let i = 0; i < 190; i++) { const x = s.zz(-B * 1.25, B * 1.25), y = s.zz(0, H), l = s.zz(16, 70); c.strokeStyle = F.a(s.r() < .65 ? F.dunkel(o.f, .7) : F.hell(o.f, .4), .22); c.lineWidth = s.zz(1, 2.4); c.beginPath(); c.moveTo(flucht(x, y), y); c.lineTo(flucht(x, Math.min(H, y + l)), Math.min(H, y + l)); c.stroke(); } c.restore();
        } else if (o.art === 'fliesen' || o.art === 'schach' || o.art === 'stein') { const reihen = [0, 34, 80, 142, 236], w = o.art === 'stein' ? 150 : 124; for (let r = 0; r < 4; r++) { for (let i = -Math.ceil(B * 1.3 / w); i * w < B * 1.3; i++) { const v = o.art === 'stein' ? (r % 2) * w / 2 : 0, f = o.art === 'schach' ? ((i + r) % 2 ? o.f : o.f2) : F.misch(o.f, s.r() < .5 ? o.f2 : F.hell(o.f, .2), s.r() * .6); platte(i * w + v, (i + 1) * w + v, reihen[r], reihen[r + 1], f, o.art === 'stein' ? 'stein' : null); } } }
        else if (o.art === 'erde') { for (let i = 0; i < 420; i++) { const y = s.r() * H; s.fleck(s.zz(-B, B), y, s.zz(8, 40), s.zz(4, 14), s.r() < .5 ? F.dunkel(o.f, .5) : F.hell(o.f2, .25), .3); } for (let i = 0; i < 60; i++) { const y = s.zz(20, H), k = .4 + y / H; const p = s.pfad(O.oval(s.zz(-B, B), y, 12 * k, 7 * k)); c.fillStyle = F.misch('#8b84a8', '#5a4f78', s.r()); c.fill(p); c.strokeStyle = F.a('#1b0f38', .6); c.lineWidth = 2; c.stroke(p); } }
        s.verlauf(-B, 0, 2 * B, 74, F.a('#140a30', .55), F.a('#140a30', 0)); s.verlauf(-B, 130, 2 * B, 106, F.a('#140a30', 0), F.a('#140a30', .25));
        for (let i = 0; i < 9; i++) { s.fleck(s.zz(-B, B), s.zz(40, 220), s.zz(80, 220), s.zz(16, 40), s.r() < .5 ? '#ffe0b0' : '#1b0f38', .10); }
    };

    GH.fensterBild = (s, x, y, w, h, o) => {
        o = Object.assign({ form: 'bogen', rahmen: '#7c5468', kreuz: true, mond: false }, o); const r = o.form === 'bogen' ? O.bogenfenster(x, y, w, h) : o.form === 'rund' ? O.oval(x + w / 2, y + h / 2, w / 2, h / 2) : O.kasten(x, y, w, h, 8);
        const aussen = o.form === 'bogen' ? O.bogenfenster(x - 17, y - 19, w + 34, h + 28) : o.form === 'rund' ? O.oval(x + w / 2, y + h / 2, w / 2 + 19, h / 2 + 19) : O.kasten(x - 17, y - 17, w + 34, h + 32, 10);
        s.form(aussen, { f: [F.hell(o.rahmen, .18), F.dunkel(o.rahmen, .22)], m: 'holz', dir: 'y', l: 5, h: .75 });
        s.form(r, { f: ['#0f1650', '#2c3c96', '#5b79c4', '#8fb0dc'], l: 5, s: 0, h: .04, e: .42, g: .5, lf: '#1b0f38' });
        s.in(r, () => {
            const z = GH.wuerfel(Math.round(Math.abs(x * 7 + y * 13)) + 3);
            for (let i = 0; i < w * h / 1500; i++) { const a = .8 + z() * z() * 2.6, px = x + z() * w, py = y + z() * h * .72; s.tupf(px, py, a, '#fffbe8', { h: .04, e: .95 }); if (a > 3) { s.schein(px, py, 13, '#cfe0ff'); } }
            if (o.mond) { const mx = x + w * (o.mx || .62), my = y + h * (o.my || .30), mr = Math.min(w, h) * (o.mr || .19); s.schein(mx, my, mr * 2.4, '#c9d6ff'); s.form(O.oval(mx, my, mr), { f: { k: ['#fffef2', '#fdf0cc', '#d8cdf0'] }, l: 0, s: .5, h: .06, e: .64 }); for (const [a, b2, q] of [[-.3, -.2, .22], [.32, .26, .28], [.2, -.42, .13], [-.28, .42, .16]]) { s.tupf(mx + a * mr, my + b2 * mr, q * mr, '#c0b0dc', { a: .7, h: .06, e: .55 }); } }
            s.form(`M${x - 10} ${y + h * .86}C${x + w * .25} ${y + h * .70} ${x + w * .4} ${y + h * .82} ${x + w * .6} ${y + h * .76}S${x + w} ${y + h * .84} ${x + w + 10} ${y + h * .74}V${y + h + 10}H${x - 10}Z`.replace(/S/, 'C' + (x + w * .8) + ' ' + (y + h * .70) + ' '), { f: '#26306e', l: 0, s: 0, h: .05, e: .12 });
            s.form(`M${x - 10} ${y + h * .94}C${x + w * .3} ${y + h * .80} ${x + w * .7} ${y + h * .98} ${x + w + 10} ${y + h * .88}V${y + h + 10}H${x - 10}Z`, { f: '#171c4c', l: 0, s: 0, h: .05, e: .1 });
            for (const k of [.12, .3, .83]) { const bx = x + w * k, bh = h * (.10 + z() * .12); s.form(`M${bx} ${y + h * .92 - bh}L${bx + bh * .3} ${y + h * .96}L${bx - bh * .3} ${y + h * .96}Z`, { f: '#12163f', l: 0, s: 0, h: .05 }); }
        });
        if (o.kreuz) { const f = o.rahmen; s.strich(`M${x + w / 2} ${y + 3}L${x + w / 2 + 3} ${y + h}`, { f: F.dunkel(f, .55), l: 15, h: .3 }); s.strich(`M${x + w / 2} ${y + 3}L${x + w / 2 + 3} ${y + h}`, { f: F.hell(f, .08), l: 9, h: .6, rund: true }); for (const k of h > w * 1.25 ? [.42, .72] : [.5]) { s.strich(`M${x + 3} ${y + h * k}L${x + w - 3} ${y + h * k + 4}`, { f: F.dunkel(f, .55), l: 13, h: .3 }); s.strich(`M${x + 3} ${y + h * k}L${x + w - 3} ${y + h * k + 4}`, { f: F.hell(f, .08), l: 7, h: .6, rund: true }); } }
        s.in(r, () => { s.c.globalAlpha = .10; s.c.fillStyle = '#ffffff'; s.c.beginPath(); s.c.moveTo(x + w * .1, y + h); s.c.lineTo(x + w * .5, y); s.c.lineTo(x + w * .66, y); s.c.lineTo(x + w * .26, y + h); s.c.fill(); s.c.globalAlpha = 1; });
        if (o.form !== 'rund') { s.form(`M${x - 32} ${y + h + 4}L${x + w + 32} ${y + h + 2}L${x + w + 25} ${y + h + 26}L${x - 25} ${y + h + 27}Z`, { f: [F.hell(o.rahmen, .3), o.rahmen], m: 'holz', dir: 'x', l: 4.5, h: 1 }); }
    };
    GH.balken = (s, x, y, w, h, f) => s.form(`M${x} ${y}L${x + w} ${y + 3}L${x + w - 2} ${y + h}L${x + 2} ${y + h - 3}Z`, { f: w > h ? [F.hell(f, .12), F.dunkel(f, .2)] : { x: [F.hell(f, .12), F.dunkel(f, .2)] }, m: 'holz', dir: w > h ? 'x' : 'y', l: 5, h: .75, w: w > h ? 'walze' : 'rolle' });
    GH.rohr = (s, d, l, f) => s.stab(d, { f, l, h: .75, g: .7 });
    GH.nische = (s, x, y, w, h, f) => { s.form(O.bogenfenster(x, y, w, h), { f: [F.dunkel(f, .55), F.dunkel(f, .3)], m: 'putz', l: 5, h: .02 }); };
})();
