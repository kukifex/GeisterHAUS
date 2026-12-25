/* GeisterHAUS - stimme.js: the voice. Every sentence is a ready-made clip (stimme/s*.bin, MP3s one after the other; directory
   stimme/index.js = GH.clips), spoken offline with the same voice as in LeseBOT; built by tools/stimme/Build-Stimme.ps1.
     GH.stimme.sag('Der Hutgeist!')     after what is being said - but never late: see WARTEN
     GH.stimme.sag('Alarm!', { vorrang: true })           at once, cuts off what is being said
   Speech must fit the picture: at most one sentence waits, a newer one replaces it, and one that would come more than
   WARTEN ms late is dropped - it would talk about something that is over.
   GH.stimme.ohneClip lists texts without a clip; the tests fail when it is not empty. */
(function () {
    'use strict';
    var GH = window.GH, S = GH.stimme = {}, WARTEN = 4000;
    var zuletzt = { text: '', zeit: 0 };
    var wo = null, buendel = {}, fertig = {}, reihe = [], lauf = 0, quellen = [], redetBis = 0, wartet = null;
    S.ohneClip = [];

    // ---------- clips: the rules must match tools/stimme/korpus.py ----------
    function schluessel(t) { return t.toLowerCase().replace(/[-–—]/g, ' ').replace(/[^a-zäöüß0-9 ]/g, '').replace(/\s+/g, ' ').trim(); }
    function saetze(t) { return String(t).replace(/([.!?:…])\s+/g, '$1\n').split('\n').map(schluessel).filter(Boolean); }
    function teileFuer(text) {
        var C = GH.clips;
        if (!C) { return null; }
        if (!wo) {
            wo = {};
            C.b.forEach(function (datei, nr) { var ab = 0; C.k[nr].split('|').forEach(function (k, i) { wo[k] = [datei, ab, C.n[nr][i]]; ab += C.n[nr][i]; }); });
        }
        var gut = true, t = saetze(text).map(function (k) { if (!wo[k]) { gut = false; if (S.ohneClip.indexOf(k) < 0) { S.ohneClip.push(k); } } return wo[k]; });
        return gut && t.length ? t : null;
    }
    function hole(datei) {
        if (!buendel[datei]) {
            buendel[datei] = fetch('stimme/' + datei).then(function (r) { if (!r.ok) { throw new Error('Stimme ' + r.status); } return r.arrayBuffer(); });
            buendel[datei].catch(function () { delete buendel[datei]; });
        }
        return buendel[datei];
    }
    function clip(ac, t) {
        var id = t[0] + ':' + t[1];
        if (fertig[id]) { return Promise.resolve(fertig[id]); }
        return hole(t[0]).then(function (b) {
            return new Promise(function (ok, nein) { var p = ac.decodeAudioData(b.slice(t[1], t[1] + t[2]), ok, nein); if (p && p.catch) { p.catch(nein); } });
        }).then(function (ton) {
            fertig[id] = ton; reihe.push(id); if (reihe.length > 80) { delete fertig[reihe.shift()]; }
            return ton;
        });
    }
    // all files into memory with the first touch, so that no sentence waits for the disk
    var geladen = false;
    window.addEventListener('pointerdown', function () {
        if (geladen || !GH.clips || !GH.einst.stimme || location.protocol === 'file:') { return; }
        geladen = true; GH.clips.b.forEach(function (d) { hole(d).catch(function () { geladen = false; }); });
    }, true);

    function sprich(text, opt) {
        var meiner = ++lauf, teile = teileFuer(text), k = GH.ton && GH.ton.sprache ? GH.ton.sprache() : null, ab0 = Date.now();
        wartet = null;
        redetBis = Date.now() + 700 + String(text).length * 75;         // estimate until the real length is known
        if (!teile || !k || !window.fetch || location.protocol === 'file:') { redetBis = 0; return; }      // never the voice of the browser: without a clip it stays silent, the tests report it
        Promise.all(teile.map(function (t) { return clip(k.ac, t); })).then(function (toene) {
            if (meiner !== lauf) { return; }
            if (k.ac.state !== 'running' || Date.now() - ab0 > WARTEN) { redetBis = 0; return; }       // nothing touched yet, or too late: silence
            var ab = k.ac.currentTime + 0.02, tempo = GH.klemm(opt.tempo || 1, 0.9, 1.1);
            quellen = toene.map(function (ton) {
                var q = k.ac.createBufferSource(); q.buffer = ton; q.playbackRate.value = tempo; q.connect(k.ziel); q.start(ab);
                ab += ton.duration / tempo + 0.1; return q;
            });
            redetBis = Date.now() + (ab - k.ac.currentTime) * 1000;
        }).catch(function () { if (meiner === lauf) { redetBis = 0; } });
    }
    function clipsStill() { lauf++; redetBis = 0; wartet = null; quellen.forEach(function (q) { try { q.stop(); } catch (e) { /* over already */ } }); quellen = []; }

    // ---------- interface ----------
    S.spricht = function () { return Date.now() < redetBis; };
    S.stop = function () { clipsStill(); };
    S.sag = function (text, opt) {
        opt = opt || {};
        if (!text) { return; }
        if (!GH.einst.stimme) { teileFuer(text); return; }
        var j = Date.now();
        if (text === zuletzt.text && j - zuletzt.zeit < 1500) { return; }     // no stutter when tapped twice
        zuletzt.text = text; zuletzt.zeit = j;
        if (opt.vorrang) { S.stop(); sprich(text, opt); }
        else if (S.spricht()) { teileFuer(text); wartet = { text: text, opt: opt, seit: j }; }
        else { sprich(text, opt); }
    };
    setInterval(function () {
        var redet = S.spricht();
        if (!redet && wartet) { var w = wartet; wartet = null; if (Date.now() - w.seit < WARTEN) { sprich(w.text, w.opt); redet = true; } }
        if (GH.ton && GH.ton.ducken) { GH.ton.ducken(redet && GH.einst.stimme); }      // sounds step back while the voice speaks
    }, 60);

})();
