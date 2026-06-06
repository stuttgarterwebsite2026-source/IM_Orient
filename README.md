# IM ORIENT – Website

Professionelle One-Page-Website für das orientalische Restaurant **IM ORIENT**
in Böblingen. Zweisprachig (DE/EN), responsive, mit Live-Öffnungsstatus,
Beispiel-Menükarte, DSGVO-Cookie-Banner und rechtlichen Seiten.

> **Hinweis:** Dies ist eine Vorschau-Version. Menüpreise/-gerichte und die
> Pflichtangaben in Impressum & Datenschutz sind **Platzhalter** und müssen vor
> Veröffentlichung ersetzt werden (gelb markiert bzw. in `js/menu-data.js`).

---

## 🗂️ Ordnerstruktur

```
IM ORIENT/
├── index.html              # Startseite (Hero, Menü, Öffnungszeiten, Kontakt, Footer)
├── impressum.html          # Impressum nach § 5 TMG (DE/EN, mit Platzhaltern)
├── datenschutz.html        # Datenschutzerklärung DSGVO (DE/EN, mit Platzhaltern)
├── css/
│   └── styles.css          # Gesamtes Styling, Farbwelt aus dem Logo abgeleitet
├── js/
│   ├── translations.js     # Alle UI-Texte in DE & EN
│   ├── menu-data.js        # Menükarte + Öffnungszeiten (hier Preise/Gerichte ändern)
│   └── main.js             # Logik: Sprache, Menü-Rendering, Live-Status, Cookies, Map
├── assets/
│   └── logo.png            # Restaurant-Logo (Navbar, Footer, Favicon)
└── Logo/                   # Original-Logodatei
```

---

## ▶️ Lokal starten

Die Seite ist reines HTML/CSS/JS – **kein Build nötig**.

**Option A – einfach öffnen:**
`index.html` per Doppelklick im Browser öffnen.

**Option B – lokaler Server (empfohlen, für Google Maps/Fonts):**

```bash
cd "IM ORIENT"

# Mit Python (meist vorinstalliert)
python3 -m http.server 8000

# ODER mit Node
npx serve .
```

Dann im Browser öffnen: **http://localhost:8000**

---

## ✏️ Inhalte anpassen

| Was | Wo |
|-----|-----|
| **Gerichte, Beschreibungen, Preise** | `js/menu-data.js` → `MENU_DATA` |
| **Öffnungszeiten** | `js/menu-data.js` → `OPENING_HOURS` |
| **Texte (DE/EN)** | `js/translations.js` |
| **Farben** | `css/styles.css` → `:root` (Design Tokens) |
| **Logo** | `assets/logo.png` ersetzen |
| **Impressum-Pflichtangaben** | `impressum.html` → Platzhalter `[…]` |
| **Datenschutz-Verantwortlicher** | `datenschutz.html` → Platzhalter `[…]` |

### Beispiel: Preis ändern

```js
// js/menu-data.js
{
  name: { de: "Shawarma-Wrap", en: "Shawarma Wrap" },
  desc: { de: "…", en: "…" },
  price: "8,90 €",          // <-- hier anpassen
  tags: [],
}
```

---

## ✨ Funktionen

- **Zweisprachig DE/EN** – Toggle in der Navbar, schaltet die ganze Seite sofort
  um (ohne Neuladen), Auswahl wird im `localStorage` gespeichert.
- **Live-Öffnungsstatus** – „Jetzt geöffnet / Geschlossen" inkl. Hervorhebung des
  heutigen Tages; berücksichtigt Öffnungszeiten über Mitternacht (Fr/Sa).
- **Service-Badges** – „Zum Mitnehmen" und „Liefern lassen" prominent im Hero.
- **Klick-zum-Anrufen** (`tel:`), **WhatsApp**-Button und **Route** (Google Maps).
- **Google-Maps** wird DSGVO-konform erst nach Klick/Einwilligung geladen.
- **Cookie-Banner** (Akzeptieren / Ablehnen), Auswahl im `localStorage`.
- **Responsive** (Mobile-First) inkl. funktionierendem Hamburger-Menü.
- Dezente Scroll-Animationen, respektiert `prefers-reduced-motion`.

---

## 🎨 Farbwelt

Aus dem Logo abgeleitet: **Ziegelrot/Bordeaux** auf **Anthrazit**, ergänzt um
**Gold** und **Terrakotta** als Akzente. Anpassbar in `css/styles.css` unter
`:root`.

---

## 📦 Vor dem Go-Live – Checkliste

- [ ] Echte Gerichte & Preise in `js/menu-data.js` eintragen
- [ ] Menü-Hinweis „Beispielkarte …" entfernen (in `js/translations.js`, Key `menu.note`)
- [ ] Impressum-Platzhalter ausfüllen (`impressum.html`)
- [ ] Datenschutz-Platzhalter ausfüllen (`datenschutz.html`)
- [ ] Eigene Food-Fotos statt der Unsplash-Platzhalter einsetzen (Hero/Map in `css/styles.css`)
- [ ] Optional: Google Fonts lokal einbinden für maximale Datensparsamkeit
- [ ] Öffnungszeiten final prüfen
