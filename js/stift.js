/* GeisterHAUS - stift.js: the drawing pen. Every shape is painted twice at the same moment: once as colour, once as "technique"
   (height, glow, gloss). licht.js turns the technique into relief, so that lanterns graze over wood, cloth and wallpaper.

   s.form(path, style)     closed shape: colour + material + painted shading + ink outline
       path    SVG path text ('M0 0L10 0 ...', M L H V C Q Z, small letters = relative) or one of the helpers below
       style   f   colour '#rrggbb' or [top, bottom] or { x: [left, right] }
               m   material: holz stoff samt fell stein putz metall glas papier blatt keramik leder korb
               h   height 0..1 inside the sprite (0.5)        w   bulge: 'kugel' | 'rolle' (upright cylinder) | 'walze' (lying) | 'kissen'
               l   outline width (4), 0 = none                 lf  outline colour
               s   painted shading 0..1 (1)                    g   gloss 0..1        e   glow 0..1        a   opacity
               dir 'x' | 'y' direction of the wood grain       n   number of boards
   s.strich(path, { f, l, h, e, a })   line without a surface     s.tupf(x, y, r, colour, style)      s.schein(x, y, r, colour, e)
   s.in(path, fn)          paint only inside a path               s.bei(x, y, rot, scale, fn)         moved, turned, scaled
   Helpers (return path text): kasten(x,y,w,h,r) oval(x,y,rx,ry) vieleck([x,y,...]) stern(x,y,r,n,ri) bogenfenster(x,y,w,h) herz(x,y,r) tropfen(x,y,r)
   All lines get a slight wobble (s.wackel, 2.2): nothing in this house is straight. */
(function () {
    'use strict';
    const GH = window.GH;
    // ---------- colours ----------
    const F = GH.farbe = {
        rgb: c => { if (Array.isArray(c)) { return c; } const n = parseInt(c.slice(1), 16); return c.length === 4 ? [(n >> 8 & 15) * 17, (n >> 4 & 15) * 17, (n & 15) * 17] : [n >> 16 & 255, n >> 8 & 255, n & 255]; },
        hex: r => '#' + r.map(v => Math.round(GH.klemm(v, 0, 255)).toString(16).padStart(2, '0')).join(''),
        misch: (a, b, t) => { const p = F.rgb(a), q = F.rgb(b); return F.hex(p.map((v, i) => v + (q[i] - v) * t)); },
        hell: (c, t) => F.misch(c, '#fff4dc', t), dunkel: (c, t) => F.misch(c, '#1a0d3a', t),
        a: (c, a) => { const r = F.rgb(c); return `rgba(${r[0] | 0},${r[1] | 0},${r[2] | 0},${a})`; },
        ton: c => F.rgb(c).map(v => v / 255)
    };
    const TINTE = '#1b0f38';

    // ---------- smooth noise for the wobble ----------
    const N = (() => { const r = GH.wuerfel(4711), t = Array.from({ length: 1024 }, r), h = (x, y) => t[(x * 73 + y * 151 & 1023)]; return (x, y) => { const ix = Math.floor(x), iy = Math.floor(y), fx = GH.weich(x - ix), fy = GH.weich(y - iy); const a = h(ix, iy), b = h(ix + 1, iy), c = h(ix, iy + 1), d = h(ix + 1, iy + 1); return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy; }; })();
    GH.rauschen = N;

    // ---------- path text -> points ----------
    const zerlege = d => {
        const t = d.match(/[MLHVCQZmlhvcqz]|-?\d*\.?\d+(?:e-?\d+)?/g) || [], wege = []; let i = 0, x = 0, y = 0, sx = 0, sy = 0, k = 'M', w = null; const z = () => parseFloat(t[i++]);
        const punkt = (a, b) => { w.p.push(a, b); };
        while (i < t.length) {
            if (/[a-zA-Z]/.test(t[i])) { k = t[i++]; }
            const r = k === k.toLowerCase() && k !== 'z', K = k.toUpperCase(), ox = r ? x : 0, oy = r ? y : 0;
            if (K === 'M') { x = z() + ox; y = z() + oy; sx = x; sy = y; w = { p: [x, y], zu: false }; wege.push(w); k = r ? 'l' : 'L'; }
            else if (K === 'Z') { if (w) { linie(w.p, x, y, sx, sy); w.zu = true; } x = sx; y = sy; if (i < t.length && !/[a-zA-Z]/.test(t[i])) { break; } }
            else if (K === 'L' || K === 'H' || K === 'V') { const nx = K === 'V' ? x : z() + ox, ny = K === 'H' ? y : z() + oy; linie(w.p, x, y, nx, ny); x = nx; y = ny; }
            else if (K === 'C') { const a = z() + ox, b = z() + oy, c = z() + ox, e = z() + oy, nx = z() + ox, ny = z() + oy, n = Math.max(6, Math.ceil((Math.hypot(a - x, b - y) + Math.hypot(c - a, e - b) + Math.hypot(nx - c, ny - e)) / 9)); for (let j = 1; j <= n; j++) { const q = j / n, m = 1 - q; punkt(m * m * m * x + 3 * m * m * q * a + 3 * m * q * q * c + q * q * q * nx, m * m * m * y + 3 * m * m * q * b + 3 * m * q * q * e + q * q * q * ny); } x = nx; y = ny; }
            else if (K === 'Q') { const a = z() + ox, b = z() + oy, nx = z() + ox, ny = z() + oy, n = Math.max(5, Math.ceil((Math.hypot(a - x, b - y) + Math.hypot(nx - a, ny - b)) / 9)); for (let j = 1; j <= n; j++) { const q = j / n, m = 1 - q; punkt(m * m * x + 2 * m * q * a + q * q * nx, m * m * y + 2 * m * q * b + q * q * ny); } x = nx; y = ny; }
            else { break; }
        }
        return wege;
    };
    const linie = (p, x, y, nx, ny) => { const n = Math.max(1, Math.ceil(Math.hypot(nx - x, ny - y) / 16)); for (let j = 1; j <= n; j++) { p.push(x + (nx - x) * j / n, y + (ny - y) * j / n); } };

    // ---------- helpers for path text ----------
    const f1 = v => Math.round(v * 100) / 100;
    const Form = GH.form = {
        kasten: (x, y, w, h, r) => { r = Math.min(r || 0, w / 2, h / 2); if (!r) { return `M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}h${f1(-w)}Z`; } return `M${f1(x + r)} ${f1(y)}H${f1(x + w - r)}Q${f1(x + w)} ${f1(y)} ${f1(x + w)} ${f1(y + r)}V${f1(y + h - r)}Q${f1(x + w)} ${f1(y + h)} ${f1(x + w - r)} ${f1(y + h)}H${f1(x + r)}Q${f1(x)} ${f1(y + h)} ${f1(x)} ${f1(y + h - r)}V${f1(y + r)}Q${f1(x)} ${f1(y)} ${f1(x + r)} ${f1(y)}Z`; },
        oval: (x, y, a, b) => { b = b == null ? a : b; const k = .5523; return `M${f1(x - a)} ${f1(y)}C${f1(x - a)} ${f1(y - b * k)} ${f1(x - a * k)} ${f1(y - b)} ${f1(x)} ${f1(y - b)}C${f1(x + a * k)} ${f1(y - b)} ${f1(x + a)} ${f1(y - b * k)} ${f1(x + a)} ${f1(y)}C${f1(x + a)} ${f1(y + b * k)} ${f1(x + a * k)} ${f1(y + b)} ${f1(x)} ${f1(y + b)}C${f1(x - a * k)} ${f1(y + b)} ${f1(x - a)} ${f1(y + b * k)} ${f1(x - a)} ${f1(y)}Z`; },
        vieleck: p => { let d = ''; for (let i = 0; i < p.length; i += 2) { d += (i ? 'L' : 'M') + f1(p[i]) + ' ' + f1(p[i + 1]); } return d + 'Z'; },
        stern: (x, y, r, n, ri) => { n = n || 5; ri = ri || r * .45; const p = []; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? ri : r; p.push(x + Math.cos(a) * q, y + Math.sin(a) * q); } return Form.vieleck(p); },
        bogenfenster: (x, y, w, h) => `M${f1(x)} ${f1(y + h)}V${f1(y + w * .5)}C${f1(x)} ${f1(y + w * .12)} ${f1(x + w * .28)} ${f1(y)} ${f1(x + w * .5)} ${f1(y)}C${f1(x + w * .72)} ${f1(y)} ${f1(x + w)} ${f1(y + w * .12)} ${f1(x + w)} ${f1(y + w * .5)}V${f1(y + h)}Z`,
        herz: (x, y, r) => `M${f1(x)} ${f1(y + r)}C${f1(x - r * 1.7)} ${f1(y - r * .1)} ${f1(x - r * .9)} ${f1(y - r * 1.25)} ${f1(x)} ${f1(y - r * .4)}C${f1(x + r * .9)} ${f1(y - r * 1.25)} ${f1(x + r * 1.7)} ${f1(y - r * .1)} ${f1(x)} ${f1(y + r)}Z`,
        tropfen: (x, y, r) => `M${f1(x)} ${f1(y - r * 1.5)}C${f1(x + r * .45)} ${f1(y - r * .6)} ${f1(x + r)} ${f1(y - r * .1)} ${f1(x + r)} ${f1(y + r * .25)}C${f1(x + r)} ${f1(y + r * 1.2)} ${f1(x - r)} ${f1(y + r * 1.2)} ${f1(x - r)} ${f1(y + r * .25)}C${f1(x - r)} ${f1(y - r * .1)} ${f1(x - r * .45)} ${f1(y - r * .6)} ${f1(x)} ${f1(y - r * 1.5)}Z`,
        ring: (x, y, r, ri) => Form.oval(x, y, r) + (() => { const k = .5523, a = ri; return `M${f1(x - a)} ${f1(y)}C${f1(x - a)} ${f1(y + a * k)} ${f1(x - a * k)} ${f1(y + a)} ${f1(x)} ${f1(y + a)}C${f1(x + a * k)} ${f1(y + a)} ${f1(x + a)} ${f1(y + a * k)} ${f1(x + a)} ${f1(y)}C${f1(x + a)} ${f1(y - a * k)} ${f1(x + a * k)} ${f1(y - a)} ${f1(x)} ${f1(y - a)}C${f1(x - a * k)} ${f1(y - a)} ${f1(x - a)} ${f1(y - a * k)} ${f1(x - a)} ${f1(y)}Z`; })()
    };

    // ---------- the pen ----------
    class Stift {
        // c = colour canvas context, t = technique canvas context; both already moved to the sprite and scaled
        constructor(c, t, saat) { this.c = c; this.t = t; this.r = GH.wuerfel(saat || 1); this.wackel = 2.2; this.linie = 4; this.tinte = TINTE; this.ox = (saat & 255) * 1.7; }
        zz(a, b) { return a + (b - a) * this.r(); }
        pfad(d) {
            if (typeof d !== 'string') { return d; }
            const p = new Path2D(), wege = zerlege(d); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
            for (const w of wege) { for (let i = 0; i < w.p.length; i += 2) { x0 = Math.min(x0, w.p[i]); x1 = Math.max(x1, w.p[i]); y0 = Math.min(y0, w.p[i + 1]); y1 = Math.max(y1, w.p[i + 1]); } }
            const gr = Math.max(x1 - x0, y1 - y0), k = this.wackel * Math.min(1, gr / 110), la = 1 / GH.klemm(gr * .45, 26, 110), o = this.ox;
            for (const w of wege) { const q = w.p; for (let i = 0; i < q.length; i += 2) { const x = q[i] + (N(q[i] * la + o, q[i + 1] * la) - .5) * 2 * k, y = q[i + 1] + (N(q[i] * la + 40 + o, q[i + 1] * la + 17) - .5) * 2 * k; if (i) { p.lineTo(x, y); } else { p.moveTo(x, y); } } if (w.zu) { p.closePath(); } }
            p.bx = x0; p.by = y0; p.bw = Math.max(1, x1 - x0); p.bh = Math.max(1, y1 - y0); p.gr = Math.min(p.bw, p.bh); return p;
        }
        fuell(f, p) {
            const c = this.c; if (typeof f === 'string') { return f; }
            if (Array.isArray(f)) { const g = c.createLinearGradient(0, p.by, 0, p.by + p.bh); f.forEach((x, i) => g.addColorStop(i / (f.length - 1), x)); return g; }
            if (f.x) { const g = c.createLinearGradient(p.bx, 0, p.bx + p.bw, 0); f.x.forEach((x, i) => g.addColorStop(i / (f.x.length - 1), x)); return g; }
            if (f.k) { const g = c.createRadialGradient(p.bx + p.bw * .38, p.by + p.bh * .32, 0, p.bx + p.bw / 2, p.by + p.bh / 2, Math.max(p.bw, p.bh) * .62); f.k.forEach((x, i) => g.addColorStop(i / (f.k.length - 1), x)); return g; }
            return f;
        }
        form(d, o) {
            o = o || {}; const c = this.c, t = this.t, p = this.pfad(d), f = o.f || '#888888', grund = typeof f === 'string' ? f : (Array.isArray(f) ? f : f.x || f.k)[Math.floor((Array.isArray(f) ? f : f.x || f.k).length / 2)];
            const a = o.a == null ? 1 : o.a, sch = o.s == null ? 1 : o.s, l = o.l == null ? this.linie : o.l, M = STOFFE[o.m];
            c.globalAlpha = a; c.fillStyle = this.fuell(f, p); c.fill(p);
            if (M || sch > 0) {
                c.save(); c.clip(p);
                if (M) { M(this, p, grund, o); }
                if (sch > 0) {
                    // soft painted shading: dark along the lower right edge, light along the upper left one
                    const g = GH.klemm(p.gr, 8, 170); c.lineJoin = 'round';
                    c.strokeStyle = F.a(TINTE, .085 * sch); c.save(); c.translate(-g * .05, -g * .07); for (const k of [.62, .42, .26, .13]) { c.lineWidth = g * k; c.stroke(p); } c.restore();
                    c.strokeStyle = F.a('#fff0cf', .10 * sch); c.save(); c.translate(g * .055, g * .065); for (const k of [.20, .11, .05]) { c.lineWidth = g * k; c.stroke(p); } c.restore();
                }
                c.restore();
            }
            const h = o.h == null ? .5 : o.h, gl = o.g == null ? (M && M.g || .06) : o.g, e = o.e || 0;
            t.globalAlpha = a > .5 ? 1 : a; t.fillStyle = this.hoehe(p, h, e, gl, o.w); t.fill(p);
            if (l > 0) {
                const lf = o.lf || F.misch(F.dunkel(grund, .72), TINTE, .55); c.lineJoin = c.lineCap = 'round'; c.strokeStyle = lf; c.lineWidth = l; c.stroke(p);
                c.save(); c.clip(p); c.translate(-l * .28, -l * .34); c.lineWidth = l * 1.25; c.globalAlpha = a * .55; c.stroke(p); c.restore();
                t.lineJoin = 'round'; t.lineWidth = l * .8; t.strokeStyle = this.tf(h * .82, e * .3, gl * .4); t.stroke(p);
            }
            c.globalAlpha = 1; t.globalAlpha = 1; return p;
        }
        tf(h, e, g) { return `rgb(${GH.klemm(h * 255, 0, 255) | 0},${GH.klemm(e * 255, 0, 255) | 0},${GH.klemm(g * 255, 0, 255) | 0})`; }
        hoehe(p, h, e, g, w) {
            const t = this.t; if (!w) { return this.tf(h, e, g); } let q;
            const an = l => l.forEach(([s, k]) => q.addColorStop(s, this.tf(h * k, e, g)));
            if (w === 'kugel') { q = t.createRadialGradient(p.bx + p.bw / 2, p.by + p.bh / 2, 0, p.bx + p.bw / 2, p.by + p.bh / 2, Math.max(p.bw, p.bh) / 2); an([[0, 1], [.4, .93], [.7, .74], [.88, .5], [1, .25]]); }
            else if (w === 'rolle') { q = t.createLinearGradient(p.bx, 0, p.bx + p.bw, 0); an([[0, .3], [.12, .58], [.3, .87], [.5, 1], [.7, .87], [.88, .58], [1, .3]]); }
            else if (w === 'walze') { q = t.createLinearGradient(0, p.by, 0, p.by + p.bh); an([[0, .3], [.12, .58], [.3, .87], [.5, 1], [.7, .87], [.88, .58], [1, .3]]); }
            else { q = t.createRadialGradient(p.bx + p.bw / 2, p.by + p.bh / 2, 0, p.bx + p.bw / 2, p.by + p.bh / 2, Math.max(p.bw, p.bh) * .62); an([[0, 1], [.6, .92], [1, .7]]); }
            return q;
        }
        strich(d, o) {
            o = o || {}; const c = this.c, t = this.t, p = this.pfad(d); c.lineCap = t.lineCap = 'round'; c.lineJoin = t.lineJoin = 'round'; c.globalAlpha = o.a == null ? 1 : o.a; c.strokeStyle = o.f || TINTE; c.lineWidth = o.l || this.linie; c.stroke(p);
            if (o.h != null || o.e) { if (o.rund) { for (const [k, m] of [[1, .55], [.7, .8], [.35, 1]]) { t.lineWidth = (o.l || this.linie) * k; t.strokeStyle = this.tf((o.h == null ? .5 : o.h) * m, o.e || 0, o.g || .1); t.stroke(p); } } else { t.lineWidth = o.l || this.linie; t.strokeStyle = this.tf(o.h == null ? .5 : o.h, o.e || 0, o.g || .1); t.stroke(p); } }
            c.globalAlpha = 1; return p;
        }
        // round bar with outline and relief: legs, branches, pipes, chair backs
        stab(d, o) { const l = o.l || 12, u = o.u == null ? this.linie : o.u; if (u) { this.strich(d, { f: o.lf || F.misch(F.dunkel(o.f, .72), TINTE, .5), l: l + u * 1.6, h: (o.h || .5) * .4 }); } this.strich(d, { f: o.f, l, h: o.h || .5, rund: true, g: o.g, e: o.e }); const c = this.c; c.save(); c.translate(-l * .16, -l * .18); this.strich(d, { f: F.hell(o.f, .5), l: l * .22, a: .5 }); c.restore(); this.c.save(); c.translate(l * .2, l * .22); this.strich(d, { f: F.dunkel(o.f, .6), l: l * .3, a: .3 }); c.restore(); }
        tupf(x, y, r, f, o) { return this.form(Form.oval(x, y, r, o && o.ry || r), Object.assign({ f, l: 0, s: r > 12 ? .6 : 0 }, o)); }
        schein(x, y, r, f, e) { const c = this.c, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, F.a(f, .9)); g.addColorStop(.4, F.a(f, .35)); g.addColorStop(1, F.a(f, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); if (e) { this.t.fillStyle = this.tf(.5, e, 0); this.t.beginPath(); this.t.arc(x, y, r * .35, 0, 7); this.t.fill(); } }
        in(d, fn) { const p = this.pfad(d); this.c.save(); this.t.save(); this.c.clip(p); this.t.clip(p); fn(p); this.c.restore(); this.t.restore(); return p; }
        bei(x, y, rot, k, fn) { const kx = Array.isArray(k) ? k[0] : k || 1, ky = Array.isArray(k) ? k[1] : k || 1; for (const q of [this.c, this.t]) { q.save(); q.translate(x, y); q.rotate(rot || 0); q.scale(kx, ky); } fn(this); this.c.restore(); this.t.restore(); }
        // painted soft shadow / light patches on the colour only
        fleck(x, y, rx, ry, f, a) { const c = this.c; c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, F.a(f, a)); g.addColorStop(1, F.a(f, 0)); c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore(); }
        verlauf(x, y, w, h, f1x, f2x) { const c = this.c, g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, f1x); g.addColorStop(1, f2x); c.fillStyle = g; c.fillRect(x, y, w, h); }
    }
    GH.Stift = Stift;

    // ---------- materials: painted inside the clipped shape ----------
    const lin = (c, x, y, x2, y2) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); };
    const STOFFE = {
        holz(s, p, f, o) {
            const c = s.c, quer = o.dir ? o.dir === 'x' : p.bw > p.bh, L = quer ? p.bw : p.bh, B2 = quer ? p.bh : p.bw, n = o.n || 0, br = n ? B2 / n : B2;
            c.save(); if (!quer) { c.transform(0, 1, 1, 0, p.bx, p.by); } else { c.translate(p.bx, p.by); }
            for (let k = 0; k < Math.max(1, n); k++) {
                const y0 = k * br; if (n) { c.fillStyle = s.r() < .5 ? F.a(TINTE, s.r() * .14) : F.a('#ffdca0', s.r() * .10); c.fillRect(0, y0, L, br); }
                const zahl = GH.klemm(Math.round(br / 7), 2, 26);
                for (let i = 0; i < zahl; i++) { const y = y0 + br * (i + s.r()) / zahl, am = br * .07; c.strokeStyle = s.r() < .7 ? F.a(F.dunkel(f, .55), .10 + s.r() * .22) : F.a(F.hell(f, .4), .10 + s.r() * .14); c.lineWidth = .8 + s.r() * 2.0; c.beginPath(); const ph = s.r() * 9; for (let x = -8; x <= L + 14; x += 22) { const yy = y + (N(x * .008 + ph, y * .06) - .5) * am * 3; if (x < 0) { c.moveTo(x, yy); } else { c.lineTo(x, yy); } } c.stroke(); }
                if (L > 90 && br > 22 && s.r() < .55) { const x = L * (.15 + s.r() * .7), y = y0 + br * (.3 + s.r() * .4), r = Math.min(br * .16, 11); for (let i = 3; i > 0; i--) { c.strokeStyle = F.a(F.dunkel(f, .6), .34); c.lineWidth = 1.4; c.beginPath(); c.ellipse(x, y, r * i * .75, r * i * .42, 0, 0, 7); c.stroke(); } c.fillStyle = F.a(F.dunkel(f, .75), .5); c.beginPath(); c.ellipse(x, y, r * .45, r * .26, 0, 0, 7); c.fill(); }
                if (n && k) { c.strokeStyle = F.a(F.dunkel(f, .8), .8); c.lineWidth = 3; lin(c, 0, y0, L, y0 + s.zz(-1, 1)); c.strokeStyle = F.a('#ffe2b0', .16); c.lineWidth = 1.5; lin(c, 0, y0 + 2.6, L, y0 + 2.6); const t = s.t; t.save(); if (!quer) { t.transform(0, 1, 1, 0, p.bx, p.by); } else { t.translate(p.bx, p.by); } t.restore(); }
            } c.restore();
        },
        stoff(s, p, f, o) { const c = s.c, d = o.d || 5; c.lineWidth = 1; for (let y = p.by; y < p.by + p.bh; y += d) { c.strokeStyle = F.a(s.r() < .5 ? TINTE : '#ffffff', .05 + s.r() * .04); lin(c, p.bx, y, p.bx + p.bw, y + s.zz(-1, 1)); } for (let x = p.bx; x < p.bx + p.bw; x += d) { c.strokeStyle = F.a(s.r() < .5 ? TINTE : '#ffffff', .04 + s.r() * .04); lin(c, x, p.by, x + s.zz(-1, 1), p.by + p.bh); } },
        samt(s, p, f) { const c = s.c, n = GH.klemm(p.bw * p.bh / 900, 6, 90); for (let i = 0; i < n; i++) { s.fleck(p.bx + s.r() * p.bw, p.by + s.r() * p.bh, 12 + s.r() * 34, 8 + s.r() * 22, s.r() < .5 ? F.hell(f, .45) : F.dunkel(f, .6), .12); } c.lineWidth = 1; },
        fell(s, p, f, o) { const c = s.c, n = GH.klemm(p.bw * p.bh / 55, 20, 1500), L = o.haar || 11; c.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = p.bx + s.r() * p.bw, y = p.by + s.r() * p.bh, a = (o.wind == null ? 1.5 : o.wind) + s.zz(-.5, .5); c.strokeStyle = F.a(s.r() < .5 ? F.dunkel(f, .45) : F.hell(f, .45), .22); c.lineWidth = 1.2 + s.r() * 1.4; lin(c, x, y, x + Math.cos(a) * L * s.zz(.5, 1), y + Math.sin(a) * L * s.zz(.5, 1)); } },
        stein(s, p, f) { const c = s.c, n = GH.klemm(p.bw * p.bh / 700, 6, 260); for (let i = 0; i < n; i++) { s.fleck(p.bx + s.r() * p.bw, p.by + s.r() * p.bh, 6 + s.r() * 26, 5 + s.r() * 16, s.r() < .5 ? F.hell(f, .4) : F.dunkel(f, .55), .16); } for (let i = 0; i < n * 1.4; i++) { c.fillStyle = F.a(s.r() < .6 ? TINTE : '#ffffff', .16); c.beginPath(); c.arc(p.bx + s.r() * p.bw, p.by + s.r() * p.bh, .8 + s.r() * 1.8, 0, 7); c.fill(); } for (let i = 0; i < n / 40; i++) { let x = p.bx + s.r() * p.bw, y = p.by + s.r() * p.bh, a = s.r() * 6; c.strokeStyle = F.a(F.dunkel(f, .8), .45); c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 6; k++) { a += s.zz(-.7, .7); x += Math.cos(a) * 11; y += Math.sin(a) * 11; c.lineTo(x, y); } c.stroke(); } },
        putz(s, p, f) { const n = GH.klemm(p.bw * p.bh / 2600, 8, 500); for (let i = 0; i < n; i++) { s.fleck(p.bx + s.r() * p.bw, p.by + s.r() * p.bh, 16 + s.r() * 70, 10 + s.r() * 40, s.r() < .5 ? F.hell(f, .4) : F.dunkel(f, .5), .07); } },
        metall(s, p, f, o) { const c = s.c, g = o.w === 'walze' || o.dir === 'x' ? c.createLinearGradient(0, p.by, 0, p.by + p.bh) : c.createLinearGradient(p.bx, 0, p.bx + p.bw, 0); for (const [a, v, k] of [[0, TINTE, .35], [.16, '#ffffff', .1], [.28, '#ffffff', .55], [.38, '#ffffff', .06], [.62, TINTE, .16], [.8, '#ffffff', .22], [1, TINTE, .42]]) { g.addColorStop(a, F.a(v, k)); } c.fillStyle = g; c.fillRect(p.bx, p.by, p.bw, p.bh); },
        glas(s, p) { const c = s.c; c.save(); c.translate(p.bx, p.by); c.fillStyle = F.a('#ffffff', .22); const w = p.bw, h = p.bh; c.beginPath(); c.moveTo(w * .12, h * .1); c.quadraticCurveTo(w * .06, h * .5, w * .16, h * .82); c.lineTo(w * .25, h * .74); c.quadraticCurveTo(w * .17, h * .45, w * .24, h * .14); c.fill(); c.fillStyle = F.a('#ffffff', .12); c.beginPath(); c.ellipse(w * .74, h * .74, w * .1, h * .12, .6, 0, 7); c.fill(); c.restore(); },
        papier(s, p, f) { const c = s.c, n = GH.klemm(p.bw * p.bh / 900, 3, 60); for (let i = 0; i < n; i++) { s.fleck(p.bx + s.r() * p.bw, p.by + s.r() * p.bh, 9 + s.r() * 30, 7 + s.r() * 20, s.r() < .5 ? '#fff6d8' : F.dunkel(f, .4), .10); } c.lineWidth = .8; },
        blatt(s, p, f) { const c = s.c, mx = p.bx + p.bw / 2; c.strokeStyle = F.a(F.hell(f, .5), .5); c.lineWidth = 2; lin(c, mx, p.by, mx, p.by + p.bh); c.lineWidth = 1.2; for (let y = p.by + p.bh * .15; y < p.by + p.bh; y += Math.max(9, p.bh / 9)) { lin(c, mx, y, p.bx, y - p.bw * .28); lin(c, mx, y, p.bx + p.bw, y - p.bw * .28); } },
        keramik(s, p) { s.fleck(p.bx + p.bw * .3, p.by + p.bh * .25, p.bw * .2, p.bh * .2, '#ffffff', .7); s.fleck(p.bx + p.bw * .72, p.by + p.bh * .78, p.bw * .3, p.bh * .12, '#bcd0ff', .3); },
        leder(s, p, f) { const c = s.c, n = GH.klemm(p.bw * p.bh / 160, 8, 700); for (let i = 0; i < n; i++) { c.strokeStyle = F.a(s.r() < .5 ? F.hell(f, .4) : TINTE, .14); c.lineWidth = 1.2; c.beginPath(); c.arc(p.bx + s.r() * p.bw, p.by + s.r() * p.bh, 2 + s.r() * 4, s.r() * 6, s.r() * 6 + 2); c.stroke(); } },
        // wicker: bulging strands, every row shifted by half a strand, darker gaps
        korb(s, p, f) { const c = s.c; c.fillStyle = F.a(F.dunkel(f, .6), .75); c.fillRect(p.bx, p.by, p.bw, p.bh); for (let k = 0, y = p.by - 4; y < p.by + p.bh + 12; y += 15, k++) { for (let x = p.bx - 24 + (k % 2) * 11; x < p.bx + p.bw + 12; x += 22) { c.beginPath(); c.moveTo(x, y + 6); c.bezierCurveTo(x + 5, y - 3, x + 18, y - 3, x + 24, y + 6); c.bezierCurveTo(x + 18, y + 16, x + 5, y + 16, x, y + 6); const g = c.createLinearGradient(0, y - 2, 0, y + 14); g.addColorStop(0, F.hell(f, .38 + s.r() * .1)); g.addColorStop(1, F.dunkel(f, .12 + s.r() * .1)); c.fillStyle = g; c.fill(); c.strokeStyle = F.a(F.dunkel(f, .8), .7); c.lineWidth = 1.8; c.stroke(); } } }
    };
    STOFFE.metall.g = .85; STOFFE.glas.g = .95; STOFFE.keramik.g = .8; STOFFE.leder.g = .35; STOFFE.holz.g = .16; STOFFE.samt.g = .05; STOFFE.blatt.g = .3; STOFFE.stein.g = .1; STOFFE.stoff.g = .03;
    GH.STOFFE = STOFFE;

    // ---------- sheets: many drawings on shared textures ----------
    // list of { id, w, h, ax, ay, male(s), saat?, korn?, wackel? }; one sheet is worked off in small slices so that nothing stutters
    class Blatt {
        constructor(liste, opt) {
            this.opt = opt || {}; this.bilder = {}; this.seiten = []; this.fertig = false; const S = GH.S, MAX = Math.min(4096, Math.max(2048, this.opt.max || 2048)), rand = 3;
            const l = liste.map(z => Object.assign({}, z, { pw: Math.ceil(z.w * S) + rand * 2, ph: Math.ceil(z.h * S) + rand * 2 })).sort((a, b) => b.ph - a.ph); this.plan = [];
            let s = null; const neu = b => { s = { teile: [], w: Math.max(MAX, b || 0), x: 0, y: 0, reihe: 0, h: 0 }; this.plan.push(s); };
            for (const z of l) { if (z.allein) { this.plan.push({ teile: [z], w: z.pw, h: z.ph, solo: true }); z.px = z.py = 0; continue; } if (!s) { neu(z.pw); } if (s.x + z.pw > s.w) { s.x = 0; s.y += s.reihe; s.reihe = 0; } if (s.y + z.ph > 2048) { neu(z.pw); } z.px = s.x; z.py = s.y; s.x += z.pw; s.reihe = Math.max(s.reihe, z.ph); s.h = Math.max(s.h, s.y + z.ph); s.teile.push(z); }
            this.anzahl = l.length; this.nr = 0; this.k = 0; this.rand = rand; this.S = S;
        }
        // works for about ms milliseconds; true = everything is there
        arbeite(ms) {
            const ende = performance.now() + ms;
            while (!this.fertig) {
                const s = this.plan[this.nr]; if (!s) { this.fertig = true; break; }
                if (!s.c) { const mk = () => { const c = document.createElement('canvas'); c.width = Math.max(8, s.w); c.height = Math.max(8, s.h); return c; }; s.fc = mk(); s.tc = mk(); s.c = s.fc.getContext('2d'); s.t = s.tc.getContext('2d', { willReadFrequently: false }); }
                if (this.k < s.teile.length) { this.maleTeil(s, s.teile[this.k++]); }
                else {
                    const seite = GH.bild.seite(s.fc, s.tc, this.opt.staerke, this.opt.korn); this.seiten.push(seite);
                    for (const z of s.teile) { const e = this.rand - .5; this.bilder[z.id] = { seite, u0: (z.px + this.rand) / s.fc.width, v0: (z.py + this.rand) / s.fc.height, u1: (z.px + this.rand + z.w * this.S) / s.fc.width, v1: (z.py + this.rand + z.h * this.S) / s.fc.height, w: z.w, h: z.h, ax: z.ax == null ? z.w / 2 : z.ax, ay: z.ay == null ? z.h / 2 : z.ay, e }; }
                    s.fc.width = s.tc.width = 1; s.fc = s.tc = s.c = s.t = null; this.nr++; this.k = 0;
                }
                if (performance.now() > ende) { break; }
            }
            return this.fertig;
        }
        maleTeil(s, z) {
            const S = this.S, r = this.rand; for (const c of [s.c, s.t]) { c.save(); c.beginPath(); c.rect(z.px, z.py, z.pw, z.ph); c.clip(); c.translate(z.px + r, z.py + r); c.scale(S, S); if (z.mitte) { c.translate(z.ax || 0, z.ay || 0); } }
            const p = new Stift(s.c, s.t, z.saat || GH.saatVon(z.id)); if (z.wackel != null) { p.wackel = z.wackel; }
            try { z.male(p, z.w, z.h); } catch (e) { e.message = z.id + ': ' + e.message; GH.fehlerMelden(e); }
            s.c.restore(); s.t.restore();
        }
        ganz() { while (!this.arbeite(1e9)) { /* all at once */ } return this; }
        frei() { this.seiten.forEach(x => x.frei()); this.seiten = []; this.bilder = {}; for (const s of this.plan) { if (s.fc) { s.fc.width = s.tc.width = 1; } } }
    }
    GH.Blatt = Blatt;
    GH.masstab = () => { GH.S = GH.klemm((GH.bild.hoehe || 834) / 1000 * 1.06, .6, 1.7); };
    GH.S = 1;
})();
