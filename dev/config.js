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
  apiKey:            "AIzaSyDlH5sz3hA0JdoW_bFrm-Jl57O3IUXe4zI",
  authDomain:        "einkaufsapp-dfoerd.firebaseapp.com",
  projectId:         "einkaufsapp-dfoerd",
  storageBucket:     "einkaufsapp-dfoerd.firebasestorage.app",
  messagingSenderId: "958560453887",
  appId:             "1:958560453887:web:fcf66ebad3338902fb78ca",
  measurementId:     "G-20WCHZDM7Q"
};
