document.querySelectorAll("[data-include]").forEach(async (platzhalter) => {
  const datei = platzhalter.dataset.include;

  try {
    const antwort = await fetch(datei, { cache: "no-store" });
    if (!antwort.ok) throw new Error(`Status ${antwort.status}`);
    platzhalter.outerHTML = await antwort.text();
  } catch (fehler) {
    console.error(`Template "${datei}" konnte nicht geladen werden:`, fehler);
  }
});