/* =========================================================================
   IM ORIENT – BEISPIEL-MENÜKARTE (Platzhalter)
   -------------------------------------------------------------------------
   Hier kannst du Gerichte, Beschreibungen und Preise später leicht
   austauschen. Struktur pro Kategorie:
     {
       id:      "eindeutige-id",
       icon:    "Emoji/Symbol",
       title:   { de: "...", en: "..." },
       items: [
         {
           name:  { de: "...", en: "..." },
           desc:  { de: "...", en: "..." },
           price: "7,90 €",
           tags:  ["vegetarisch"]   // optional: "vegetarisch", "vegan", "scharf"
         }
       ]
     }
   ========================================================================= */

const MENU_DATA = [
  {
    id: "mezze",
    icon: "🫓",
    title: { de: "Vorspeisen & Mezze", en: "Starters & Mezze" },
    items: [
      {
        name: { de: "Hummus", en: "Hummus" },
        desc: {
          de: "Cremiges Kichererbsenpüree mit Tahini, frischem Zitronensaft und einem Spritzer Olivenöl – dazu warmes Fladenbrot.",
          en: "Creamy chickpea purée with tahini, fresh lemon juice and a drizzle of olive oil – served with warm flatbread.",
        },
        price: "5,90 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "Baba Ghanoush", en: "Baba Ghanoush" },
        desc: {
          de: "Rauchige Auberginencreme mit Tahini, Knoblauch und Granatapfelkernen – orientalisch verführerisch.",
          en: "Smoky aubergine dip with tahini, garlic and pomegranate seeds – an Oriental seduction.",
        },
        price: "6,40 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "Falafel (5 Stück)", en: "Falafel (5 pieces)" },
        desc: {
          de: "Knusprig frittierte Kichererbsenbällchen mit frischen Kräutern und Sesam, goldbraun und innen herrlich saftig.",
          en: "Crispy fried chickpea balls with fresh herbs and sesame, golden brown and wonderfully tender inside.",
        },
        price: "5,50 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "Gefüllte Weinblätter", en: "Stuffed Vine Leaves" },
        desc: {
          de: "Zart marinierte Weinblätter, gefüllt mit duftendem Reis, Kräutern und Pinienkernen – kalt serviert.",
          en: "Tender marinated vine leaves filled with fragrant rice, herbs and pine nuts – served cold.",
        },
        price: "6,20 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "Orientalische Linsensuppe", en: "Oriental Lentil Soup" },
        desc: {
          de: "Samtige rote Linsensuppe mit Kreuzkümmel und einem Hauch Zitrone – wärmt Herz und Seele.",
          en: "Velvety red lentil soup with cumin and a hint of lemon – warms heart and soul.",
        },
        price: "4,90 €",
        tags: ["vegetarisch", "vegan"],
      },
    ],
  },
  {
    id: "grill",
    icon: "🔥",
    title: { de: "Vom Grill", en: "From the Grill" },
    items: [
      {
        name: { de: "Shish Kebab", en: "Shish Kebab" },
        desc: {
          de: "Saftige Lammspieße, mariniert in orientalischen Gewürzen, über offener Flamme gegrillt.",
          en: "Juicy lamb skewers marinated in Oriental spices, grilled over an open flame.",
        },
        price: "13,90 €",
        tags: ["scharf"],
      },
      {
        name: { de: "Hähnchenspieß", en: "Chicken Skewer" },
        desc: {
          de: "Zarte Hähnchenfiletstücke in Joghurt-Knoblauch-Marinade, goldgelb gegrillt und herrlich aromatisch.",
          en: "Tender chicken fillet pieces in a yoghurt-garlic marinade, grilled golden and wonderfully aromatic.",
        },
        price: "12,90 €",
        tags: [],
      },
      {
        name: { de: "Lammkotelett", en: "Lamb Chops" },
        desc: {
          de: "Drei rosa gegrillte Lammkoteletts mit Rosmarin und Knoblauch – ein Fest für Genießer.",
          en: "Three pink-grilled lamb chops with rosemary and garlic – a feast for connoisseurs.",
        },
        price: "16,90 €",
        tags: [],
      },
      {
        name: { de: "Gemischte Grillplatte", en: "Mixed Grill Platter" },
        desc: {
          de: "Eine großzügige Auswahl von Lamm, Hähnchen und Hackspieß mit Reis und Salat – ideal zum Teilen.",
          en: "A generous selection of lamb, chicken and minced-meat skewer with rice and salad – perfect for sharing.",
        },
        price: "21,90 €",
        tags: [],
      },
    ],
  },
  {
    id: "wraps",
    icon: "🌯",
    title: { de: "Wraps & Sandwiches", en: "Wraps & Sandwiches" },
    items: [
      {
        name: { de: "Shawarma-Wrap", en: "Shawarma Wrap" },
        desc: {
          de: "Hauchzart geschnittenes Fleisch vom Drehspieß mit Tahini, Gurken und Tomaten im warmen Fladenbrot.",
          en: "Thinly sliced spit-roasted meat with tahini, cucumber and tomato in warm flatbread.",
        },
        price: "8,90 €",
        tags: [],
      },
      {
        name: { de: "Falafel-Wrap", en: "Falafel Wrap" },
        desc: {
          de: "Knusprige Falafel mit Hummus, Salat und cremiger Sesamsauce – rein pflanzlich und voller Geschmack.",
          en: "Crispy falafel with hummus, salad and creamy sesame sauce – fully plant-based and full of flavour.",
        },
        price: "7,90 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "Dürüm", en: "Dürüm" },
        desc: {
          de: "Dünn gerolltes Yufka-Brot, gefüllt mit zartem Grillfleisch, frischem Salat und würziger Sauce.",
          en: "Thinly rolled yufka bread filled with tender grilled meat, fresh salad and savoury sauce.",
        },
        price: "9,40 €",
        tags: [],
      },
    ],
  },
  {
    id: "plates",
    icon: "🍽️",
    title: { de: "Teller-Gerichte", en: "Plates" },
    items: [
      {
        name: { de: "Shawarma-Teller mit Reis", en: "Shawarma Plate with Rice" },
        desc: {
          de: "Großzügige Portion Shawarma auf duftendem Safranreis, dazu Salat und hausgemachte Sauce.",
          en: "Generous portion of shawarma on fragrant saffron rice, with salad and homemade sauce.",
        },
        price: "13,40 €",
        tags: [],
      },
      {
        name: { de: "Gemischter Grillteller", en: "Mixed Grill Plate" },
        desc: {
          de: "Lamm, Hähnchen und Köfte mit Reis, gegrilltem Gemüse und Fladenbrot – satt und glücklich.",
          en: "Lamb, chicken and köfte with rice, grilled vegetables and flatbread – hearty and satisfying.",
        },
        price: "18,90 €",
        tags: [],
      },
      {
        name: { de: "Vegetarischer Teller", en: "Vegetarian Plate" },
        desc: {
          de: "Falafel, Hummus, Baba Ghanoush, gefüllte Weinblätter und Salat – ein buntes Mezze-Erlebnis.",
          en: "Falafel, hummus, baba ghanoush, stuffed vine leaves and salad – a colourful mezze experience.",
        },
        price: "12,90 €",
        tags: ["vegetarisch"],
      },
    ],
  },
  {
    id: "sides",
    icon: "🥙",
    title: { de: "Beilagen", en: "Sides" },
    items: [
      {
        name: { de: "Safranreis", en: "Saffron Rice" },
        desc: {
          de: "Lockerer Basmatireis, fein parfümiert mit Safran.",
          en: "Fluffy basmati rice, delicately scented with saffron.",
        },
        price: "3,50 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "Pommes Frites", en: "French Fries" },
        desc: {
          de: "Goldgelb und knusprig, mit einer Prise Sumach.",
          en: "Golden and crispy, with a pinch of sumac.",
        },
        price: "3,90 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "Fladenbrot", en: "Flatbread" },
        desc: {
          de: "Frisch gebackenes, warmes Fladenbrot mit Sesam.",
          en: "Freshly baked, warm flatbread with sesame.",
        },
        price: "2,50 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "Knoblauch- / Joghurtsauce", en: "Garlic / Yoghurt Sauce" },
        desc: {
          de: "Cremige hausgemachte Sauce – mild und aromatisch.",
          en: "Creamy homemade sauce – mild and aromatic.",
        },
        price: "1,50 €",
        tags: ["vegetarisch"],
      },
    ],
  },
  {
    id: "salads",
    icon: "🥗",
    title: { de: "Salate", en: "Salads" },
    items: [
      {
        name: { de: "Tabouleh", en: "Tabbouleh" },
        desc: {
          de: "Erfrischender Petersiliensalat mit Bulgur, Tomaten, Minze und Zitrone.",
          en: "Refreshing parsley salad with bulgur, tomatoes, mint and lemon.",
        },
        price: "6,50 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "Hirtensalat", en: "Shepherd's Salad" },
        desc: {
          de: "Knackige Gurken, Tomaten und Zwiebeln mit Schafskäse und Olivenöl.",
          en: "Crisp cucumber, tomato and onion with sheep's cheese and olive oil.",
        },
        price: "6,90 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "Fattoush", en: "Fattoush" },
        desc: {
          de: "Bunter Salat mit knusprigem Fladenbrot, Sumach und einem zitronigen Dressing.",
          en: "Colourful salad with crispy flatbread, sumac and a lemony dressing.",
        },
        price: "7,20 €",
        tags: ["vegetarisch", "vegan"],
      },
    ],
  },
  {
    id: "drinks",
    icon: "🫖",
    title: { de: "Getränke", en: "Drinks" },
    items: [
      {
        name: { de: "Ayran", en: "Ayran" },
        desc: {
          de: "Erfrischendes Joghurtgetränk, leicht gesalzen.",
          en: "Refreshing yoghurt drink, lightly salted.",
        },
        price: "2,50 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "Softdrinks", en: "Soft Drinks" },
        desc: {
          de: "Cola, Fanta, Sprite & Co. – 0,33 l, eisgekühlt.",
          en: "Cola, Fanta, Sprite & co. – 0.33 l, ice cold.",
        },
        price: "2,90 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "Orientalischer Tee", en: "Oriental Tea" },
        desc: {
          de: "Schwarzer Tee mit Minze und Kardamom, traditionell serviert.",
          en: "Black tea with mint and cardamom, traditionally served.",
        },
        price: "2,40 €",
        tags: ["vegetarisch", "vegan"],
      },
    ],
  },
  {
    id: "desserts",
    icon: "🍮",
    title: { de: "Desserts", en: "Desserts" },
    items: [
      {
        name: { de: "Baklava (3 Stück)", en: "Baklava (3 pieces)" },
        desc: {
          de: "Knuspriger Blätterteig mit Pistazien und Walnüssen, getränkt in goldenem Honigsirup.",
          en: "Crispy filo pastry with pistachios and walnuts, soaked in golden honey syrup.",
        },
        price: "5,50 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "Künefe", en: "Künefe" },
        desc: {
          de: "Warmer Engelshaarteig mit geschmolzenem Käse und Sirup, bestreut mit Pistazien.",
          en: "Warm kadayıf pastry with melted cheese and syrup, sprinkled with pistachios.",
        },
        price: "6,90 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "Milchpudding (Muhallebi)", en: "Milk Pudding (Muhallebi)" },
        desc: {
          de: "Zarter Milchpudding mit Rosenwasser und einem Hauch Zimt.",
          en: "Delicate milk pudding with rose water and a hint of cinnamon.",
        },
        price: "4,50 €",
        tags: ["vegetarisch"],
      },
    ],
  },
];

// Öffnungszeiten – zentral gepflegt (0 = Sonntag … 6 = Samstag)
// open/close in Minuten ab Mitternacht. close = 24*60 bedeutet 00:00 (Mitternacht).
const OPENING_HOURS = [
  { day: 0, label: { de: "Sonntag", en: "Sunday" }, open: 11 * 60, close: 23 * 60 },
  { day: 1, label: { de: "Montag", en: "Monday" }, open: 10 * 60, close: 23 * 60 },
  { day: 2, label: { de: "Dienstag", en: "Tuesday" }, open: 10 * 60, close: 23 * 60 },
  { day: 3, label: { de: "Mittwoch", en: "Wednesday" }, open: 10 * 60, close: 23 * 60 },
  { day: 4, label: { de: "Donnerstag", en: "Thursday" }, open: 10 * 60, close: 23 * 60 },
  { day: 5, label: { de: "Freitag", en: "Friday" }, open: 10 * 60, close: 24 * 60 },
  { day: 6, label: { de: "Samstag", en: "Saturday" }, open: 10 * 60, close: 24 * 60 },
];

if (typeof module !== "undefined") {
  module.exports = { MENU_DATA, OPENING_HOURS };
}
