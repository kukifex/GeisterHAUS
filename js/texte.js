/* GeisterHAUS - texte.js: everything the voice says (besides names of rooms and ghosts, which stand in their own files as `satz`).
   Plain sentences in '...' ending in . ! or ?  tools\stimme\korpus.py collects them; never put sentences together at run time. */
(function () {
    'use strict';
    const GH = window.GH;
    GH.TEXTE = {
        hallo: ['Huhu! In diesem Haus wohnen lauter lustige Geister.'],
        neueNacht: ['Der Mond ist da. Heute Nacht wird gekichert!', 'Eine neue Nacht! Wer versteckt sich heute im Haus?', 'Die Geister sind wach. Wir laden sie zum Fest ein!'],
        fensterTipp: ['Tippe auf ein leuchtendes Fenster!'],
        leuchten: ['Dein Finger ist eine Laterne. Leuchte in alle Ecken!'],
        halten: ['Halte das Licht auf den Geist, bis er lacht!'],
        zweiLichter: ['Zwei Lichter! Das geht doppelt so schnell!'],
        gefangen: ['Er kommt mit zum Fest!', 'Hihi, der passt in die Laterne!', 'Schwupp, eingeladen!', 'Den hast du zum Lachen gebracht!', 'Juhu, noch ein Gast für das Fest!', 'Wunderbar geleuchtet!'],
        neuImAlbum: ['Ein neuer Geist für das Album!'],
        hilfeSuchen: ['Hör mal, da kichert etwas!', 'Die Katze hat etwas entdeckt!', 'Schau mal, wohin die Katze guckt!'],
        hilfeTippen: ['Tippe einmal dorthin!'],
        weiter: ['Hier sind alle eingeladen. Folge der leuchtenden Treppe!', 'Hier ist es jetzt still. Die Treppe zeigt den Weg!'],
        gewitter: ['Draußen leuchtet es in den Wolken. Hier drinnen ist es gemütlich.'], schnee: ['Draußen schneit es leise.'], vollmond: ['Heute ist Vollmond, da sind die Geister besonders albern!'], laternenfest: ['Heute ist Laternenfest! Überall leuchten bunte Laternen.'], regen: ['Hörst du den Regen? Er trommelt aufs Dach.'],
        grossHilfe: ['Beide Seiten gleichzeitig!', 'Einer links, einer rechts!'],
        katzeHilft: ['Die Katze hilft mit!'],
        alleDa: ['Alle Geister sind eingeladen! Jetzt wird gefeiert!'],
        fest: ['Tippe die Geister an, dann tanzen sie!'],
        muede: ['Oh, jetzt werden alle müde.'],
        guteNacht: ['Gute Nacht, ihr lieben Geister. Schlaft schön!'],
        album: ['Das ist das Geisteralbum. Hier wohnen alle, die schon mitgefeiert haben.'], albumWer: ['Wer ist das wohl? Den müssen wir noch finden!'],
        albumVoll: ['Das Album ist voll! Alle Geister sind deine Freunde!'],
        lob: ['Toll!', 'Super!', 'Klasse!', 'Prima!', 'Hihihi!', 'Wie lustig!']
    };
    // one of the variants, never the same twice in a row
    const zuletzt = {};
    GH.sag = (was, opt) => { const l = GH.TEXTE[was]; if (!l) { GH.fehlerMelden(new Error('Text fehlt: ' + was)); return; } let i = Math.floor(GH.zufall() * l.length); if (l.length > 1 && i === zuletzt[was]) { i = (i + 1) % l.length; } zuletzt[was] = i; if (GH.stimme) { GH.stimme.sag(l[i], opt); } };
    GH.sagSatz = (text, opt) => { if (text && GH.stimme) { GH.stimme.sag(text, opt); } };
})();
