/* =========================================================================
   IM ORIENT – Übersetzungen (DE / EN)
   -------------------------------------------------------------------------
   Alle statischen UI-Texte. Wird von js/main.js gelesen und über
   data-i18n / data-i18n-attr Attribute in den HTML-Seiten eingesetzt.
   ========================================================================= */

const TRANSLATIONS = {
  de: {
    // --- Navigation ---
    "nav.home": "Start",
    "nav.menu": "Menü",
    "nav.hours": "Öffnungszeiten",
    "nav.contact": "Kontakt",
    "nav.langLabel": "Sprache",

    // --- Service-Badges ---
    "badge.takeaway": "Zum Mitnehmen",
    "badge.delivery": "Liefern lassen",

    // --- Hero ---
    "hero.tagline": "Orientalische & nahöstliche Küche",
    "hero.title": "Willkommen bei IM ORIENT",
    "hero.subtitle":
      "Frisch zubereitet, mit Liebe gewürzt – saftiger Drehspieß nach Döner-Kebap-Art, knusprige Falafel, ofenfrische Pide & Lahmacun und Pizza. Zum Mitnehmen oder bequem nach Hause geliefert.",
    "hero.btnCall": "Anrufen & Bestellen",
    "hero.btnRoute": "Route",
    "hero.scroll": "Menü entdecken",

    // --- Menü ---
    "menu.kicker": "Unsere Karte",
    "menu.title": "Unsere Speisekarte",
    "menu.note": "Alles auch zum Mitnehmen · Vorbestellung möglich · Täglich frisch.",
    "tag.vegetarisch": "vegetarisch",
    "tag.vegan": "vegan",
    "tag.scharf": "scharf",

    // --- Öffnungszeiten ---
    "hours.kicker": "Wann wir für Sie da sind",
    "hours.title": "Öffnungszeiten",
    "hours.today": "Heute",
    "hours.open": "Jetzt geöffnet",
    "hours.closed": "Geschlossen",
    "hours.closesAt": "schließt um",
    "hours.opensAt": "öffnet um",
    "hours.clock": "Uhr",
    "hours.colDay": "Tag",
    "hours.colTime": "Zeit",

    // --- Kontakt ---
    "contact.kicker": "Besuchen Sie uns",
    "contact.title": "Standort & Kontakt",
    "contact.addressLabel": "Adresse",
    "contact.phoneLabel": "Telefon",
    "contact.hoursLabel": "Öffnungszeiten",
    "contact.btnCall": "Jetzt anrufen",
    "contact.btnWhatsapp": "WhatsApp",
    "contact.btnRoute": "Route planen",
    "contact.mapTitle": "Standort von IM ORIENT auf der Karte",

    // --- Footer ---
    "footer.tagline": "Orientalische & nahöstliche Küche in Böblingen.",
    "footer.contact": "Kontakt",
    "footer.hours": "Öffnungszeiten",
    "footer.legal": "Rechtliches",
    "footer.impressum": "Impressum",
    "footer.datenschutz": "Datenschutz",
    "footer.rights": "Alle Rechte vorbehalten.",
    "footer.disclaimer":
      "Beispiel-Website zur Vorschau. Menüpreise und Pflichtangaben sind Platzhalter.",

    // --- Cookie-Banner ---
    "cookie.text":
      "Wir verwenden nur technisch notwendige Cookies sowie – nach Ihrer Zustimmung – eine eingebettete Google-Karte. Sie entscheiden, was geladen wird.",
    "cookie.accept": "Akzeptieren",
    "cookie.decline": "Ablehnen",
    "cookie.more": "Mehr im Datenschutz",

    // --- Karte (Consent-Platzhalter) ---
    "map.consentTitle": "Google Maps anzeigen",
    "map.consentText":
      "Um die Karte zu laden, werden Daten an Google übertragen. Mit Klick stimmen Sie der Anzeige zu.",
    "map.consentBtn": "Karte laden",

    // --- Rechtsseiten (gemeinsam) ---
    "legal.back": "Zurück zur Startseite",
  },

  en: {
    // --- Navigation ---
    "nav.home": "Home",
    "nav.menu": "Menu",
    "nav.hours": "Opening Hours",
    "nav.contact": "Contact",
    "nav.langLabel": "Language",

    // --- Service badges ---
    "badge.takeaway": "Takeaway",
    "badge.delivery": "Delivery",

    // --- Hero ---
    "hero.tagline": "Oriental & Middle Eastern Cuisine",
    "hero.title": "Welcome to IM ORIENT",
    "hero.subtitle":
      "Freshly prepared and seasoned with love – juicy spit-roasted döner kebab, crispy falafel, oven-fresh pide & lahmacun and pizza. Take it away or have it delivered to your door.",
    "hero.btnCall": "Call & Order",
    "hero.btnRoute": "Directions",
    "hero.scroll": "Discover the menu",

    // --- Menu ---
    "menu.kicker": "Our Menu",
    "menu.title": "Our Menu",
    "menu.note": "Everything also to take away · Pre-orders welcome · Freshly made every day.",
    "tag.vegetarisch": "vegetarian",
    "tag.vegan": "vegan",
    "tag.scharf": "spicy",

    // --- Opening hours ---
    "hours.kicker": "When we're here for you",
    "hours.title": "Opening Hours",
    "hours.today": "Today",
    "hours.open": "Open now",
    "hours.closed": "Closed",
    "hours.closesAt": "closes at",
    "hours.opensAt": "opens at",
    "hours.clock": "",
    "hours.colDay": "Day",
    "hours.colTime": "Time",

    // --- Contact ---
    "contact.kicker": "Visit us",
    "contact.title": "Location & Contact",
    "contact.addressLabel": "Address",
    "contact.phoneLabel": "Phone",
    "contact.hoursLabel": "Opening hours",
    "contact.btnCall": "Call now",
    "contact.btnWhatsapp": "WhatsApp",
    "contact.btnRoute": "Get directions",
    "contact.mapTitle": "Location of IM ORIENT on the map",

    // --- Footer ---
    "footer.tagline": "Oriental & Middle Eastern cuisine in Böblingen.",
    "footer.contact": "Contact",
    "footer.hours": "Opening hours",
    "footer.legal": "Legal",
    "footer.impressum": "Imprint",
    "footer.datenschutz": "Privacy",
    "footer.rights": "All rights reserved.",
    "footer.disclaimer":
      "Sample website for preview. Menu prices and legal details are placeholders.",

    // --- Cookie banner ---
    "cookie.text":
      "We only use technically necessary cookies and – with your consent – an embedded Google map. You decide what gets loaded.",
    "cookie.accept": "Accept",
    "cookie.decline": "Decline",
    "cookie.more": "More in Privacy",

    // --- Map consent placeholder ---
    "map.consentTitle": "Show Google Maps",
    "map.consentText":
      "Loading the map will transfer data to Google. By clicking you consent to the display.",
    "map.consentBtn": "Load map",

    // --- Legal pages (shared) ---
    "legal.back": "Back to homepage",
  },
};

if (typeof module !== "undefined") {
  module.exports = { TRANSLATIONS };
}
