// ─────────────────────────────────────────────────────────────
//  Firebase-Konfiguration für die Einkaufsapp
// ─────────────────────────────────────────────────────────────
//
//  1. https://console.firebase.google.com  →  Projekt "einkaufsapp" anlegen
//  2. Firestore-Datenbank anlegen (Region europe-west6 Zürich, Produktionsmodus)
//  3. Web-App registrieren (</>-Symbol) und die Werte aus
//     "firebaseConfig" hier unten eintragen.
//  4. Unter Firestore → Regeln den Inhalt von firestore.rules einfügen.
//  5. Google-Anmeldung aktivieren und die Familie freischalten:
//     siehe README.md, Abschnitt "Firebase einrichten".
//
//  Solange hier die Platzhalter stehen, läuft die App im Vorschau-Modus:
//  Die Daten bleiben nur im Browser dieses Geräts.
// ─────────────────────────────────────────────────────────────

window.FIREBASE_CONFIG = {
  apiKey:            "DEIN_API_KEY",
  authDomain:        "DEIN_PROJEKT.firebaseapp.com",
  projectId:         "DEIN_PROJEKT",
  storageBucket:     "DEIN_PROJEKT.firebasestorage.app",
  messagingSenderId: "000000000000",
  appId:             "DEINE_APP_ID"
};
