/* GeisterHAUS - usage statistics on this device (js/nutzung.js, the same file in all kukifex web apps; kept 1 year, nothing is sent).
     art 'raum'    was = room id | fest     (time)
     art 'schirm'  was = haus | album       (time)
     art 'geist'   was = ghost id           'gefunden', 'gefangen', 'zu zweit gefangen'
     art 'gross'   was = big ghost id       'gefunden', 'geschafft'
     art 'nacht'   was = nacht              'fertig'
     art 'ding'    was = <room>-<thing>     'angetippt'
   Parents' view: button "Nutzung ansehen" on the parents' page (gear, hold 3 s), or ?nutzung=1 (&test=1 without the question). */
(function () {
    'use strict';
    const GH = window.GH, N = window.NUTZUNG, gross = t => t.charAt(0).toUpperCase() + t.slice(1);
    const name = (art, was) => { if (art === 'raum') { return was === 'fest' ? 'Geisterfest' : (GH.raeume[was] || { name: was }).name; } if (art === 'schirm') { return was === 'album' ? 'Geisteralbum' : 'Haus von außen'; } if (art === 'geist') { return (GH.geister[was] || { name: was }).name; } if (art === 'gross') { return (GH.grosse[was] || { name: was }).name; } if (art === 'nacht') { return 'Nacht'; } if (art === 'ding') { const i = was.indexOf('-'), r = GH.raeume[was.slice(0, i)]; return (r ? r.name + ': ' : '') + gross(was.slice(i + 1)); } return was; };
    GH.nutzung = {
        aktiv: (art, was) => { if (N) { try { N.aktiv(art, was, name(art, was)); } catch (e) { /* statistics never break the game */ } } },
        ereignis: (art, was, erg) => { if (N) { try { N.ereignis(art, was, erg, name(art, was)); } catch (e) { /* ignore */ } } }
    };
    if (!N) { return; }
    N.start('GeisterHAUS', { farbe: '#5a45b0', name, arten: { raum: 'Räume', schirm: 'Bildschirm', geist: 'Geister', gross: 'Große Geister', nacht: 'Nächte', ding: 'Dinge angetippt' },
        bericht: () => ({ stand: { album: GH.stand.album, gross: GH.stand.gross, naechte: GH.stand.naechte, nacht: GH.stand.nacht }, einstellungen: GH.einst, bild: { stufe: GH.einst.stufe, karte: GH.bild.karte, groesse: [GH.bild.breite, GH.bild.hoehe] } }) });
    const k = document.getElementById('e-nutzung'); if (k) { k.hidden = false; k.addEventListener('click', () => { GH.eltern.zu(); N.ansicht(true); }); }
})();
