# CLAUDE.md

Hinweise für Claude Code zur Arbeit in diesem Repository.

## Projekt

**Einkaufsapp** — PWA mit gemeinsamen Einkaufslisten für die Familie (Natalie, Mami, Papi,
Micha, Melinda). Build-frei: `index.html` enthält die ganze App (HTML, CSS, JavaScript ohne
Framework), Daten in Firebase Firestore (Projekt `einkaufsapp-dfoerd`), Anmeldung mit Google
oder E-Mail-Link, Zugang nur für Adressen in der Firestore-Sammlung `allowed`.
Details zu Einrichtung und Datenmodell: `README.md`.

## DEV-Version

https://dfoerder.github.io/einkaufsapp/dev/ — Ordner `dev/` mit `index.html` und `sw.js`
(beide **gleich** wie oben; DEV erkennt sich zur Laufzeit am Pfad `/dev/`, `window.IS_DEV`),
eigenem `dev/manifest.json` („Einkauf DEV“), eigenen Icons mit DEV-Band und `dev/config.js`
(gleich wie oben).

**Ablauf: Änderungen an der App zuerst nur in `dev/index.html` (bzw. `dev/sw.js`) machen und
pushen; der Besitzer testet. Erst nach seinem „passt“ mit `tools/dev_freigeben.sh` nach oben
kopieren** (danach sind beide Dateien wieder gleich).

Getrennte Daten: ein Skript ganz oben im `<head>` leitet in DEV alle `localStorage`-Schlüssel
`ek.…` auf `ek-dev.…` um, setzt `html.is-dev` (Band „DEV-VERSION“ oben) und den Titel
„Einkauf DEV“. Firestore: DEV liest und schreibt unter `envs/dev/…` (`db` ist dort ein kleiner
Wrapper, `rootDb` die echte Datenbank); die Freischaltung `allowed` ist gemeinsam.
Service Worker: eigener Cache je Version (`einkaufsapp-…` / `einkaufsapp-dev-…`, aus
`registration.scope`); beim Aufräumen nur eigene Caches löschen (`isOwnCache`), nicht die anderer
Apps auf dfoerder.github.io. Bei Änderungen `VERSION` in `sw.js` hochzählen.

## Firestore-Regeln

`firestore.rules` gilt nicht automatisch: nach jeder Änderung den Inhalt in der Firebase-Konsole
(Firestore → Regeln) einfügen und veröffentlichen. Neue Felder oder Sammlungen brauchen dort
eine Regel, für echte Daten und für `envs/dev/…`.

## Keine Browser-Dialoge

Nie `alert()`, `confirm()`, `prompt()` verwenden, sondern die eigenen `<dialog>`-Fenster und
den Rückgängig-Hinweis (`toast`).
