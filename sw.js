/* GeisterHAUS - sw.js: offline. The app files are stored at installation; a new version replaces them.
   VERSION, STAND and the list are written by tools\Update-Dateilisten.ps1 - do not edit by hand. */
var VERSION = '2.0.0';
var STAND = '2fac089e7a';
var KERN = 'geisterhaus-' + VERSION + '-' + STAND;
var STIMME = 'geisterhaus-stimme';      // the voice files survive app updates: their names carry a checksum
var STIMMEN = ['stimme/s0-ff063836.bin'];
var LISTE = [
    /* LISTE-ANFANG */
    './',
    'css/app.css',
    'img/app-120.png',
    'img/app-152.png',
    'img/app-167.png',
    'img/app-180.png',
    'img/app-192.png',
    'img/app-512.png',
    'img/app-maske-512.png',
    'img/raeume/bad.jpg',
    'img/raeume/bibliothek.jpg',
    'img/raeume/dachboden.jpg',
    'img/raeume/gewaechshaus.jpg',
    'img/raeume/halle.jpg',
    'img/raeume/keller.jpg',
    'img/raeume/kinderzimmer.jpg',
    'img/raeume/kueche.jpg',
    'img/raeume/musikzimmer.jpg',
    'img/raeume/schlafzimmer.jpg',
    'img/raeume/speisekammer.jpg',
    'img/raeume/turm.jpg',
    'js/album.js',
    'js/fangspiele.js',
    'js/fest.js',
    'js/frisch.js',
    'js/geist.js',
    'js/geister/bad.js',
    'js/geister/bibliothek.js',
    'js/geister/dachboden.js',
    'js/geister/gewaechshaus.js',
    'js/geister/halle.js',
    'js/geister/keller.js',
    'js/geister/kinderzimmer.js',
    'js/geister/kueche.js',
    'js/geister/musikzimmer.js',
    'js/geister/schlafzimmer.js',
    'js/geister/speisekammer.js',
    'js/geister/turm.js',
    'js/gemein.js',
    'js/gross.js',
    'js/haus.js',
    'js/katze.js',
    'js/kern.js',
    'js/kulisse.js',
    'js/licht.js',
    'js/los.js',
    'js/nacht.js',
    'js/nutzung-app.js',
    'js/nutzung.js',
    'js/raeume/bad.js',
    'js/raeume/bibliothek.js',
    'js/raeume/dachboden.js',
    'js/raeume/gewaechshaus.js',
    'js/raeume/halle.js',
    'js/raeume/keller.js',
    'js/raeume/kinderzimmer.js',
    'js/raeume/kueche.js',
    'js/raeume/musikzimmer.js',
    'js/raeume/schlafzimmer.js',
    'js/raeume/speisekammer.js',
    'js/raeume/turm.js',
    'js/raum.js',
    'js/spiel.js',
    'js/stift.js',
    'js/stimme.js',
    'js/texte.js',
    'js/ton.js',
    'js/tonliste.js',
    'js/ui.js',
    'js/unfug.js',
    'kukifex.json',
    'lib/pixi-LICENSE.txt',
    'lib/pixi.min.js',
    'manifest.webmanifest',
    'stimme/index.js'
    /* LISTE-ENDE */
];

self.addEventListener('install', function (ev) {
    ev.waitUntil(caches.open(KERN).then(function (c) { return c.addAll(LISTE.map(function (u) { return new Request(u, { cache: 'reload' }); }));   // past the browser cache: never mix files of two versions
    }).then(function () { return self.skipWaiting(); }));
});
// the voice (2 MB) comes after the start, so that it does not hold up a new version (js/frisch.js sends the message)
self.addEventListener('message', function (ev) { if (ev.data === 'nachladen') { ev.waitUntil(stimmeHolen()); } });
// fetch missing voice files, drop old ones; if one fails it comes with its first use
function stimmeHolen() {
    return caches.open(STIMME).then(function (c) {
        return c.keys().then(function (da) {
            var hat = da.map(function (r) { return new URL(r.url).pathname.replace(/^.*\/(stimme\/)/, '$1'); });
            return Promise.all(da.filter(function (r, i) { return STIMMEN.indexOf(hat[i]) < 0; }).map(function (r) { return c.delete(r); }).concat(
                STIMMEN.filter(function (s) { return hat.indexOf(s) < 0; }).map(function (s) { return c.add(s).catch(function () { /* later */ }); })));
        });
    }).catch(function () { /* works without */ });
}
self.addEventListener('activate', function (ev) {
    var gabAlte = false;
    ev.waitUntil(caches.keys().then(function (namen) {
        return Promise.all(namen.map(function (n) {
            if (n !== KERN && n !== STIMME && n.indexOf('geisterhaus-') === 0) { gabAlte = true; return caches.delete(n); }
        }));
    }).then(function () { return self.clients.claim(); }).then(function () { return gabAlte ? alteSeiten() : null; }));
});
// Pages of versions before frisch.js do not know how to renew themselves: whoever does not answer is loaded again, once.
function alteSeiten() {
    return self.clients.matchAll({ type: 'window' }).then(function (l) {
        return Promise.all(l.map(function (s) {
            return new Promise(function (ok) {
                var k = new MessageChannel(), uhr = setTimeout(function () { try { if (s.navigate) { s.navigate(s.url).catch(function () { /* next start */ }); } } catch (e) { /* next start */ } ok(); }, 1500);
                k.port1.onmessage = function () { clearTimeout(uhr); ok(); };
                s.postMessage({ frisch: 'neu' }, [k.port2]);
            });
        }));
    });
}
self.addEventListener('fetch', function (ev) {
    var anfrage = ev.request;
    if (anfrage.method !== 'GET') { return; }
    var url = new URL(anfrage.url);
    if (url.origin !== self.location.origin || /\/sw\.js$/.test(url.pathname)) { return; }      // sw.js = the question for a new version
    ev.respondWith(caches.match(anfrage, { ignoreSearch: true }).then(function (treffer) {
        if (treffer) { return treffer; }
        return fetch(anfrage).then(function (antwort) {
            if (antwort && antwort.status === 200 && antwort.type === 'basic') {
                var kopie = antwort.clone();
                caches.open(/\/stimme\/[^/]+\.bin$/.test(url.pathname) ? STIMME : KERN).then(function (c) { c.put(anfrage, kopie); });
            }
            return antwort;
        });
    }));
});
