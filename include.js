// querySelectorAll("[data-include]")                                                           -> sucht alle Elemente, die das Attribut "data-include" haben
// forEach                                                                                      -> führt den Code innerhalb der Funktion für alle Elemente, die das Attribut "data-include" haben aus. Die Elemente werden nacheinander abgearbeitet
// async                                                                                        -> erlaubt dem Code mit dem Befehl "await" gewartet werden darf
document.querySelectorAll("[data-include]").forEach(async (platzhalter) => {

  // dataset.include                                                                            -> liest den Wert von data-include
  const datei = platzhalter.dataset.include;

  try {
    // fetch                                                                                    -> fordert die Datei beim Server an
    // await                                                                                    -> wartet bis die Antwort da ist
    // cache: "no-store"                                                                        -> kein caching. Es wird immer die aktuellste Datei geladen
    const antwort = await fetch(datei, { cache: "no-store" });

    if (!antwort.ok) throw new Error(`Status ${antwort.status}`);                            // -> ! bedeutet nicht. Falls es die Datei nicht gibt (Status 404), wird ein Fehler geworfen und es geht im Code bei catch weiter

    // antwort.text                                                                             -> holt den Inhalt der Datei als Text
    // outerHTML                                                                                -> ersetzt das ganze <div> damit kein leeres <div> übrig bleibt
    platzhalter.outerHTML = await antwort.text();


  } catch (fehler) {                                                                        //  -> wenn im try Block etwas schief geht, wird hier der Fehler abgefangen. Wir definieren innerhalb des catch Blocks eine Handlung im Fehlerfall ausgeführt werden soll (z.B. logging, Anzeige von Fehlercodes die man in den Logs suchen kann usw.). Wir können damit auch Abbrüche der Codeausführung verhindern.
    console.error(`Template "${datei}" konnte nicht geladen werden:`, fehler);              //  -> Bei einem Fehler wird eine Meldung in die Konsole des Browsers geschrieben. 
  }
});