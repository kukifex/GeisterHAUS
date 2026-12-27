/* GeisterHAUS - texte.js: everything the voice says (besides names of rooms and ghosts, which stand in their own files as `satz`).
   Plain sentences in '...' ending in . ! or ?  tools\stimme\korpus.py collects them; never put sentences together at run time. */
(function () {
    'use strict';
    const GH = window.GH;
    GH.TEXTE = {
        hallo: ['Huhu! Die Geister haben alle Sachen für das Fest stibitzt!', 'Hihi! Heute ist Geisterfest, aber alle Sachen sind weg!'],
        neueNacht: ['Der Mond ist da. Heute Nacht wird gekichert!', 'Eine neue Nacht! Wer versteckt sich heute im Haus?', 'Schon wieder haben die Geister alles für das Fest versteckt!'],
        fensterTipp: ['Tippe auf ein leuchtendes Fenster!'],
        unfug: ['Hier hat ein Geist Unfug gemacht! Was stimmt hier nicht?', 'Oh nein, alles verhext! Tippe die verrückten Dinge an!'],
        versteckt: ['Alles wieder heil! Und wo wackelt es jetzt?'],
        entwischt: ['Husch, entwischt! Folge seiner Spur im Laternenlicht!'],
        haschen: ['Fang mich! Tippe ihn schnell an, wenn er herausguckt!'],
        doppel: ['Welcher ist der echte Geist? Schau genau hin!'],
        huetchen: ['Unter welchem Hut sitzt er? Pass gut auf!'],
        nachmachen: ['Mach es ihm nach! Erst zuhören, dann tippen.'],
        anschleichen: ['Schleich dich an, solange er wegschaut! Guckt er, dann warte.'],
        treiben: ['Er mag kein Licht. Scheuche ihn mit der Laterne in den Korb!'],
        blasen: ['In welcher Seifenblase sitzt der Geist?'],
        verkleidet: ['Er hat sich verkleidet! Wer blinzelt da?'],
        unsichtbar: ['Er ist unsichtbar! Nur deine Laterne zeigt ihn.'],
        wunsch: ['Was wünscht er sich? Finde es im Zimmer!'],
        meister: ['Meisterhaft! Drei Sterne!', 'Ohne einen einzigen Fehler! Drei Sterne!'],
        knobel1: ['Ein Stern. Schön gemütlich.'], knobel2: ['Zwei Sterne. Jetzt wird es knifflig!'], knobel3: ['Drei Sterne. Nur für echte Geisterprofis!'],
        hilfeUnfug: ['Schau mal, das sieht aber komisch aus!', 'Die Katze zeigt auf etwas Verhextes!'],
        gefangen: ['Er kommt mit zum Fest!', 'Hihi, der passt in die Laterne!', 'Schwupp, eingeladen!', 'Den hast du zum Lachen gebracht!', 'Juhu, noch ein Gast für das Fest!', 'Wunderbar geleuchtet!'],
        neuImAlbum: ['Ein neuer Geist für das Album!'],
        hilfeSuchen: ['Hör mal, da kichert etwas!', 'Die Katze hat etwas entdeckt!', 'Schau mal, wohin die Katze guckt!'],
        hilfeTippen: ['Tippe einmal dorthin!'],
        weiter: ['Hier sind alle eingeladen. Folge der leuchtenden Treppe!', 'Hier ist es jetzt still. Die Treppe zeigt den Weg!'],
        gewitter: ['Draußen leuchtet es in den Wolken. Hier drinnen ist es gemütlich.'], schnee: ['Draußen schneit es leise.'], vollmond: ['Heute ist Vollmond, da sind die Geister besonders albern!'], laternenfest: ['Heute ist Laternenfest! Überall leuchten bunte Laternen.'], regen: ['Hörst du den Regen? Er trommelt aufs Dach.'],
        grossHilfe: ['Beide Seiten gleichzeitig!', 'Einer links, einer rechts!'],
        katzeHilft: ['Die Katze hilft mit!'],
        alleDa: ['Alle Sachen sind wieder da! Jetzt wird gefeiert!'],
        fest: ['Tippe alles an, was zum Fest gehört!'],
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
