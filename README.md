# Einkaufsapp 🛒

Gemeinsame Einkaufslisten für die Familie (Natalie, Mami, Papi, Micha, Melinda)
als PWA. Läuft auf GitHub Pages, Anmeldung mit Google (nur freigeschaltete
Familienmitglieder), Daten in Firebase Firestore,
damit alle Handys dieselben Listen live sehen. Im Laden ohne Netz funktioniert
sie auch: Änderungen werden nachgeliefert, sobald wieder Empfang da ist.

## Funktionen

- **Artikel:** Name (Pflicht), Hersteller, Kategorie, Standard-Laden, Foto, Bemerkungen.
  Fotos werden im Browser verkleinert und direkt in Firestore gespeichert.
- **Einkaufslisten:** mehrere Listen; pro Eintrag Checkbox «im Wagen», Anzahl,
  Menge, Einheit (kg, g, Liter), Artikel, Laden und verantwortliche Person.
  Einträge sind nach Laden gruppiert und lassen sich nach Person filtern.
- **Läden und Kategorien:** unter «Einstellungen» frei bearbeitbar und sortierbar.
  Umbenennen ändert alle Artikel und Einträge mit. Die Reihenfolge der
  Kategorien bestimmt die Sortierung der Einkaufsliste in jedem Laden.
- Rückgängig nach dem Löschen.

## Aufbau

Build-frei: Dateien bearbeiten und pushen.

| Datei | Zweck |
|-------|-------|
| `index.html` | Komplette App (HTML, CSS, JavaScript) |
| `config.js` | Firebase-Zugangsdaten |
| `firestore.rules` | Sicherheitsregeln für Firestore |
| `sw.js` | Service Worker (offline-fähig) |
| `manifest.json` | PWA-Manifest |
| `dev/` | DEV-Version (gleicher Code, eigenes Manifest und Icons) |
| `tools/dev_freigeben.sh` | DEV-Version freigeben |
| `icon-192.png`, `icon-512.png` | App-Icons |

Bei Änderungen an der App `VERSION` in `sw.js` hochzählen.

## DEV-Version

Testversion mit eigenem Symbol (DEV-Band) und **eigenen Daten**:
https://dfoerder.github.io/einkaufsapp/dev/ (Ordner `dev/`). Änderungen kommen zuerst dorthin;
wenn sie passen, kopiert `tools/dev_freigeben.sh` sie in die normale Version. Mehr dazu in
`CLAUDE.md`.

## Vorschau-Modus

Solange in `config.js` die Platzhalter stehen, speichert die App nur lokal im
Browser, ohne Anmeldung. Lokal starten:

```sh
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Firebase einrichten

1. [console.firebase.google.com](https://console.firebase.google.com) →
   «Projekt hinzufügen» → Name `einkaufsapp`.
2. **Firestore Database** → «Datenbank erstellen» → Produktionsmodus →
   Region `europe-west6` (Zürich).
3. Projektübersicht → `</>`-Symbol → Web-App registrieren (Hosting nicht nötig).
4. Die Werte aus `firebaseConfig` in `config.js` eintragen und pushen.
5. Firestore → **Regeln**: Inhalt von `firestore.rules` einfügen und veröffentlichen.
6. **Authentication** → Anbieter **Google** aktivieren, ausserdem
   **E-Mail-Adresse/Passwort** mit der Option **«E-Mail-Link (Anmeldung ohne Passwort)»**.
7. Authentication → Einstellungen → **Autorisierte Domains** →
   `dfoerder.github.io` hinzufügen.
8. **Familie freischalten:** Firestore → Sammlung `allowed` anlegen. Pro Person
   ein Dokument, dessen **Dokument-ID die E-Mail-Adresse in Kleinbuchstaben** ist
   (z. B. `natalie@bluewin.ch`). Es kann jede Adresse sein: Google-Konto oder
   Anmeldung per E-Mail-Link. Felder sind egal, z. B. `name: "Natalie"`.

### Wer kann die Daten sehen?

Nur wer angemeldet ist (Google oder E-Mail-Link) **und** in `allowed` steht. Alle anderen,
auch wer den Link kennt, sehen nur den Anmeldebildschirm; Firestore verweigert
ihnen jeden Zugriff. Der `apiKey` in `config.js` ist kein Geheimnis: Er
identifiziert nur das Projekt, der Schutz kommt von den Regeln. Die
E-Mail-Adressen stehen nicht im Repository, sondern nur in Firestore.

Jemanden entfernen: das Dokument in `allowed` löschen.

## GitHub Pages

Repository → Settings → Pages → Source «Deploy from a branch» →
Branch `main`, Ordner `/ (root)`. Die App ist dann unter
`https://dfoerder.github.io/einkaufsapp/` erreichbar.

## Auf dem Handy installieren

- **iPhone (Safari):** Teilen → «Zum Home-Bildschirm».
- **Android (Chrome):** Menü ⋮ → «App installieren».

### Hinweis iPhone

Der E-Mail-Link öffnet sich in Safari, nicht in der installierten App vom
Home-Bildschirm (iOS trennt deren Speicher). Auf dem iPhone deshalb am besten
zuerst in Safari per Link anmelden und danach in Safari «Zum Home-Bildschirm»
wählen, oder in der installierten App die Google-Anmeldung verwenden.
