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
    id: "menus",
    icon: "⭐",
    title: { de: "Orient Menü's", en: "Orient Menus" },
    items: [
      {
        name: { de: "Drehspieß Menü", en: "Spit-Roast Menu" },
        desc: {
          de: "Drehspieß im Fladenbrot mit Pommes und einem 0,33 l Softdrink – unser Klassiker zum Sattwerden.",
          en: "Spit-roasted döner in flatbread with fries and a 0.33 l soft drink – our hearty classic.",
        },
        price: "9,00 €",
        tags: [],
      },
      {
        name: { de: "Yufka Menü", en: "Yufka Menu" },
        desc: {
          de: "Yufka Drehspieß mit Pommes und einem 0,33 l Softdrink – herzhaft eingerollt und komplett.",
          en: "Yufka döner wrap with fries and a 0.33 l soft drink – savoury and complete.",
        },
        price: "10,00 €",
        tags: [],
      },
    ],
  },
  {
    id: "drehspiess",
    icon: "🥙",
    title: { de: "Drehspieß", en: "Spit-Roast (Döner)" },
    note: {
      de: "Hackfleischspieß nach Döner-Kebap-Art gewürzt.",
      en: "Minced-meat spit, seasoned döner-kebab style.",
    },
    items: [
      {
        name: { de: "01 · Drehspieß im Fladenbrot", en: "01 · Döner in Flatbread" },
        desc: {
          de: "Saftiges Drehspießfleisch mit frischem Salat und Soße im warmen Fladenbrot.",
          en: "Juicy spit-roasted meat with fresh salad and sauce in warm flatbread.",
        },
        price: "6,00 €",
        tags: [],
      },
      {
        name: { de: "02 · Drehspieß Spezial mit Weichkäse", en: "02 · Döner Special with Soft Cheese" },
        desc: {
          de: "Unser Drehspieß im Fladenbrot, verfeinert mit cremigem Weichkäse.",
          en: "Our döner in flatbread, refined with creamy soft cheese.",
        },
        price: "6,50 €",
        tags: [],
      },
      {
        name: { de: "03 · Yufka Drehspieß", en: "03 · Yufka Döner" },
        desc: {
          de: "Drehspießfleisch mit Salat und Soße in dünnem Yufka-Brot gerollt.",
          en: "Spit-roasted meat with salad and sauce rolled in thin yufka bread.",
        },
        price: "7,00 €",
        tags: [],
      },
      {
        name: { de: "04 · Yufka Spezial mit Weichkäse", en: "04 · Yufka Special with Soft Cheese" },
        desc: {
          de: "Yufka Drehspieß mit einer extra Portion cremigem Weichkäse.",
          en: "Yufka döner with an extra portion of creamy soft cheese.",
        },
        price: "7,50 €",
        tags: [],
      },
      {
        name: { de: "05 · Fladenbrot frisch gebacken", en: "05 · Freshly Baked Flatbread" },
        desc: {
          de: "Täglich frisch gebackenes, warmes Fladenbrot.",
          en: "Warm flatbread, freshly baked every day.",
        },
        price: "2,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "06 · Veggie im Fladenbrot mit Weichkäse", en: "06 · Veggie in Flatbread with Soft Cheese" },
        desc: {
          de: "Fladenbrot mit frischem Salat, Soße und cremigem Weichkäse – ganz ohne Fleisch.",
          en: "Flatbread with fresh salad, sauce and creamy soft cheese – completely meat-free.",
        },
        price: "5,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "07 · Yufka Veggie mit Weichkäse", en: "07 · Yufka Veggie with Soft Cheese" },
        desc: {
          de: "Yufka-Brot mit Salat, Soße und Weichkäse – vegetarisch eingerollt.",
          en: "Yufka bread with salad, sauce and soft cheese – rolled up vegetarian.",
        },
        price: "6,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "09 · Drehspieß Teller mit Pommes und Salat", en: "09 · Döner Plate with Fries and Salad" },
        desc: {
          de: "Großzügige Portion Drehspießfleisch mit knusprigen Pommes und frischem Salat.",
          en: "Generous portion of spit-roasted meat with crispy fries and fresh salad.",
        },
        price: "9,50 €",
        tags: [],
      },
      {
        name: { de: "10 · Drehspieß Box", en: "10 · Döner Box" },
        desc: {
          de: "Drehspießfleisch mit Pommes in der praktischen Box – ideal für unterwegs.",
          en: "Spit-roasted meat with fries in a handy box – perfect on the go.",
        },
        price: "6,00 €",
        tags: [],
      },
      {
        name: { de: "11 · Falafel im Brot mit Salat und Soße", en: "11 · Falafel in Bread with Salad and Sauce" },
        desc: {
          de: "Knusprige Kichererbsenbällchen mit frischem Salat und Soße im Fladenbrot.",
          en: "Crispy chickpea balls with fresh salad and sauce in flatbread.",
        },
        price: "6,00 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "12 · Falafel im Yufka mit Salat und Soße", en: "12 · Falafel in Yufka with Salad and Sauce" },
        desc: {
          de: "Falafel mit Salat und Soße in dünnem Yufka-Brot gerollt.",
          en: "Falafel with salad and sauce rolled in thin yufka bread.",
        },
        price: "7,00 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "13 · Falafel Teller mit Salat und Soße", en: "13 · Falafel Plate with Salad and Sauce" },
        desc: {
          de: "Großzügige Portion Falafel mit frischem Salat und Soße.",
          en: "Generous portion of falafel with fresh salad and sauce.",
        },
        price: "9,50 €",
        tags: ["vegetarisch", "vegan"],
      },
      {
        name: { de: "14 · Big Drehspieß mit ganzem Fladenbrot", en: "14 · Big Döner with Whole Flatbread" },
        desc: {
          de: "Extragroße Portion Drehspießfleisch im ganzen Fladenbrot – für den großen Hunger.",
          en: "Extra-large portion of spit-roasted meat in a whole flatbread – for a big appetite.",
        },
        price: "10,00 €",
        tags: [],
      },
      {
        name: { de: "15 · Drehspieß klein im Fladenbrot", en: "15 · Small Döner in Flatbread" },
        desc: {
          de: "Die kleinere Portion unseres Drehspießes im Fladenbrot.",
          en: "The smaller portion of our döner in flatbread.",
        },
        price: "5,00 €",
        tags: [],
      },
    ],
  },
  {
    id: "lahmacun",
    icon: "🫓",
    title: { de: "Lahmacun", en: "Lahmacun" },
    items: [
      {
        name: { de: "16 · Lahmacun mit Salat und Soße", en: "16 · Lahmacun with Salad and Sauce" },
        desc: {
          de: "Dünn ausgerollter Teigfladen mit würziger Auflage, frischem Salat und Soße.",
          en: "Thinly rolled dough flatbread with a spicy topping, fresh salad and sauce.",
        },
        price: "6,00 €",
        tags: [],
      },
      {
        name: { de: "17 · Lahmacun Spezial mit Drehspießfleisch", en: "17 · Lahmacun Special with Spit-Roast Meat" },
        desc: {
          de: "Lahmacun verfeinert mit saftigem Drehspießfleisch, Salat und Soße.",
          en: "Lahmacun refined with juicy spit-roasted meat, salad and sauce.",
        },
        price: "7,50 €",
        tags: [],
      },
    ],
  },
  {
    id: "seele",
    icon: "🥖",
    title: { de: "Seele", en: "Seele (Stuffed Loaf)" },
    note: {
      de: "Jede weitere Zutat: 0,50 €",
      en: "Each additional topping: €0.50",
    },
    items: [
      {
        name: { de: "20 · Seele mit Käse", en: "20 · Seele with Cheese" },
        desc: {
          de: "Knuspriges Seelenbrot, überbacken mit Käse.",
          en: "Crispy seele loaf baked with cheese.",
        },
        price: "7,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "21 · Seele mit Spinat und Käse", en: "21 · Seele with Spinach and Cheese" },
        desc: {
          de: "Seelenbrot mit Blattspinat und geschmolzenem Käse.",
          en: "Seele loaf with leaf spinach and melted cheese.",
        },
        price: "8,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "22 · Seele mit Salami", en: "22 · Seele with Salami" },
        desc: {
          de: "Seelenbrot mit würziger Salami und Käse überbacken.",
          en: "Seele loaf baked with spicy salami and cheese.",
        },
        price: "8,00 €",
        tags: [],
      },
      {
        name: { de: "23 · Seele mit Schinken", en: "23 · Seele with Ham" },
        desc: {
          de: "Seelenbrot mit herzhaftem Schinken und Käse.",
          en: "Seele loaf with hearty ham and cheese.",
        },
        price: "8,00 €",
        tags: [],
      },
      {
        name: { de: "24 · Seele mit Pilzen", en: "24 · Seele with Mushrooms" },
        desc: {
          de: "Seelenbrot mit frischen Pilzen und geschmolzenem Käse.",
          en: "Seele loaf with fresh mushrooms and melted cheese.",
        },
        price: "8,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "25 · Seele Spezial mit Drehspießfleisch", en: "25 · Seele Special with Spit-Roast Meat" },
        desc: {
          de: "Seelenbrot mit saftigem Drehspießfleisch und Käse überbacken.",
          en: "Seele loaf baked with juicy spit-roasted meat and cheese.",
        },
        price: "9,00 €",
        tags: [],
      },
    ],
  },
  {
    id: "pide",
    icon: "🛶",
    title: { de: "Pide", en: "Pide" },
    items: [
      {
        name: { de: "30 · Pide mit Käse", en: "30 · Pide with Cheese" },
        desc: {
          de: "Schiffchenförmiges Fladenbrot, frisch gebacken und mit Käse gefüllt.",
          en: "Boat-shaped flatbread, freshly baked and filled with cheese.",
        },
        price: "7,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "31 · Pide mit Hackfleisch", en: "31 · Pide with Minced Meat" },
        desc: {
          de: "Frische Pide mit würzig gebratenem Hackfleisch.",
          en: "Fresh pide with savoury minced meat.",
        },
        price: "8,00 €",
        tags: [],
      },
      {
        name: { de: "32 · Pide mit Spinat und Käse", en: "32 · Pide with Spinach and Cheese" },
        desc: {
          de: "Pide gefüllt mit Blattspinat und geschmolzenem Käse.",
          en: "Pide filled with leaf spinach and melted cheese.",
        },
        price: "8,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "33 · Pide mit Hackfleisch und Käse", en: "33 · Pide with Minced Meat and Cheese" },
        desc: {
          de: "Pide mit würzigem Hackfleisch und einer Schicht Käse.",
          en: "Pide with savoury minced meat and a layer of cheese.",
        },
        price: "8,50 €",
        tags: [],
      },
      {
        name: { de: "34 · Pide mit Drehspießfleisch, Spinat und Käse", en: "34 · Pide with Spit-Roast Meat, Spinach and Cheese" },
        desc: {
          de: "Reichhaltige Pide mit Drehspießfleisch, Blattspinat und Käse.",
          en: "Rich pide with spit-roasted meat, leaf spinach and cheese.",
        },
        price: "9,00 €",
        tags: [],
      },
      {
        name: { de: "35 · Pide mit Sucuk", en: "35 · Pide with Sucuk" },
        desc: {
          de: "Pide mit würziger türkischer Knoblauchwurst und Käse.",
          en: "Pide with spicy Turkish garlic sausage and cheese.",
        },
        price: "9,00 €",
        tags: [],
      },
      {
        name: { de: "36 · Pide mit Drehspießfleisch", en: "36 · Pide with Spit-Roast Meat" },
        desc: {
          de: "Frisch gebackene Pide mit saftigem Drehspießfleisch.",
          en: "Freshly baked pide with juicy spit-roasted meat.",
        },
        price: "9,00 €",
        tags: [],
      },
    ],
  },
  {
    id: "pizza",
    icon: "🍕",
    title: { de: "Pizza", en: "Pizza" },
    note: {
      de: "Alle Pizzen mit Tomatensauce und Käse · jede weitere Zutat: 0,50 €",
      en: "All pizzas with tomato sauce and cheese · each additional topping: €0.50",
    },
    items: [
      {
        name: { de: "40 · Pizza Margherita", en: "40 · Pizza Margherita" },
        desc: {
          de: "Klassisch mit Tomatensauce und Käse.",
          en: "Classic with tomato sauce and cheese.",
        },
        price: "7,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "41 · Pizza Mozzarella", en: "41 · Pizza Mozzarella" },
        desc: {
          de: "Mit cremiger Mozzarella verfeinert.",
          en: "Refined with creamy mozzarella.",
        },
        price: "8,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "42 · Pizza Paprika", en: "42 · Pizza Paprika" },
        desc: {
          de: "Mit frischer Paprika belegt.",
          en: "Topped with fresh bell pepper.",
        },
        price: "8,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "43 · Pizza Peperoni", en: "43 · Pizza Peperoni" },
        desc: {
          de: "Mit feurigen Peperoni für die scharfe Note.",
          en: "With fiery hot peppers for a spicy kick.",
        },
        price: "7,00 €",
        tags: ["vegetarisch", "scharf"],
      },
      {
        name: { de: "44 · Pizza Oliven mit Zwiebeln", en: "44 · Pizza Olives with Onions" },
        desc: {
          de: "Mit Oliven und Zwiebeln.",
          en: "With olives and onions.",
        },
        price: "8,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "45 · Pizza Salami", en: "45 · Pizza Salami" },
        desc: {
          de: "Mit würziger Salami.",
          en: "With spicy salami.",
        },
        price: "8,00 €",
        tags: [],
      },
      {
        name: { de: "46 · Pizza Funghi mit Pilzen", en: "46 · Pizza Funghi with Mushrooms" },
        desc: {
          de: "Mit frischen Champignons.",
          en: "With fresh mushrooms.",
        },
        price: "8,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "47 · Pizza Prosciutto mit Schinken", en: "47 · Pizza Prosciutto with Ham" },
        desc: {
          de: "Mit herzhaftem Schinken.",
          en: "With hearty ham.",
        },
        price: "8,00 €",
        tags: [],
      },
      {
        name: { de: "48 · Pizza Tonno mit Thunfisch und Zwiebeln", en: "48 · Pizza Tonno with Tuna and Onions" },
        desc: {
          de: "Mit Thunfisch und Zwiebeln.",
          en: "With tuna and onions.",
        },
        price: "9,00 €",
        tags: [],
      },
      {
        name: { de: "49 · Pizza Drehspieß mit Drehspießfleisch", en: "49 · Pizza Döner with Spit-Roast Meat" },
        desc: {
          de: "Mit saftigem Drehspießfleisch.",
          en: "With juicy spit-roasted meat.",
        },
        price: "9,00 €",
        tags: [],
      },
      {
        name: { de: "50 · Pizza Quattro Gusti mit Schinken und Salami", en: "50 · Pizza Quattro Gusti with Ham and Salami" },
        desc: {
          de: "Mit Schinken und Salami.",
          en: "With ham and salami.",
        },
        price: "8,50 €",
        tags: [],
      },
      {
        name: { de: "51 · Pizza Romana mit Pilzen und Schinken", en: "51 · Pizza Romana with Mushrooms and Ham" },
        desc: {
          de: "Mit Pilzen und Schinken.",
          en: "With mushrooms and ham.",
        },
        price: "8,50 €",
        tags: [],
      },
      {
        name: { de: "52 · Pizza Sophia Loren mit Schinken und Ei", en: "52 · Pizza Sophia Loren with Ham and Egg" },
        desc: {
          de: "Mit Schinken und Ei.",
          en: "With ham and egg.",
        },
        price: "8,50 €",
        tags: [],
      },
      {
        name: { de: "53 · Pizza Sucuk mit türk. Knoblauchwurst", en: "53 · Pizza Sucuk with Turkish Garlic Sausage" },
        desc: {
          de: "Mit würziger türkischer Knoblauchwurst.",
          en: "With spicy Turkish garlic sausage.",
        },
        price: "9,00 €",
        tags: [],
      },
      {
        name: { de: "54 · Pizza Hawaii mit Schinken und Ananas", en: "54 · Pizza Hawaii with Ham and Pineapple" },
        desc: {
          de: "Mit Schinken und Ananas.",
          en: "With ham and pineapple.",
        },
        price: "8,50 €",
        tags: [],
      },
      {
        name: { de: "55 · Pizza Chipolla mit Schinken, Salami und Pilzen", en: "55 · Pizza Chipolla with Ham, Salami and Mushrooms" },
        desc: {
          de: "Mit Schinken, Salami und Pilzen.",
          en: "With ham, salami and mushrooms.",
        },
        price: "9,00 €",
        tags: [],
      },
      {
        name: { de: "56 · Pizza Vegetarisch", en: "56 · Pizza Vegetarian" },
        desc: {
          de: "Mit Paprika, Artischocken, Peperoni und Oliven.",
          en: "With bell pepper, artichokes, hot peppers and olives.",
        },
        price: "9,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "57 · Pizza 4 Jahreszeiten", en: "57 · Pizza Four Seasons" },
        desc: {
          de: "Mit Artischocken, Schinken, Salami und Pilzen.",
          en: "With artichokes, ham, salami and mushrooms.",
        },
        price: "9,50 €",
        tags: [],
      },
      {
        name: { de: "58 · Pizza Spezial", en: "58 · Pizza Special" },
        desc: {
          de: "Mit Schinken, Salami, Pilzen, Peperoni und Zwiebeln.",
          en: "With ham, salami, mushrooms, hot peppers and onions.",
        },
        price: "9,50 €",
        tags: [],
      },
      {
        name: { de: "59 · Pizza Orient", en: "59 · Pizza Orient" },
        desc: {
          de: "Unsere Hauspizza mit Sucuk, Pilzen, Paprika, Peperoni und Zwiebeln.",
          en: "Our signature pizza with sucuk, mushrooms, bell pepper, hot peppers and onions.",
        },
        price: "10,00 €",
        tags: ["scharf"],
      },
    ],
  },
  {
    id: "snacks",
    icon: "🍟",
    title: { de: "Snack & Salat", en: "Snacks & Salad" },
    items: [
      {
        name: { de: "Pommes klein", en: "Fries (small)" },
        desc: {
          de: "Knusprige Pommes mit Ketchup oder Mayo.",
          en: "Crispy fries with ketchup or mayo.",
        },
        price: "3,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "Pommes groß", en: "Fries (large)" },
        desc: {
          de: "Große Portion knuspriger Pommes mit Ketchup oder Mayo.",
          en: "Large portion of crispy fries with ketchup or mayo.",
        },
        price: "4,00 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "Gemischter Salat", en: "Mixed Salad" },
        desc: {
          de: "Frischer gemischter Salat mit hausgemachtem Dressing.",
          en: "Fresh mixed salad with homemade dressing.",
        },
        price: "4,00 €",
        tags: ["vegetarisch"],
      },
    ],
  },
  {
    id: "drinks",
    icon: "🥤",
    title: { de: "Getränke", en: "Drinks" },
    items: [
      {
        name: { de: "Coca Cola, Fanta, Sprite", en: "Coca Cola, Fanta, Sprite" },
        desc: {
          de: "Eisgekühlt, zzgl. Pfand.",
          en: "Ice cold, plus deposit.",
        },
        price: "2,00 €",
        tags: [],
      },
      {
        name: { de: "Red Bull", en: "Red Bull" },
        desc: {
          de: "Der Energy-Drink, eisgekühlt.",
          en: "The energy drink, ice cold.",
        },
        price: "3,00 €",
        tags: [],
      },
      {
        name: { de: "Tetra Pack", en: "Tetra Pack" },
        desc: {
          de: "Saft im praktischen Tetra Pack.",
          en: "Juice in a handy tetra pack.",
        },
        price: "1,50 €",
        tags: [],
      },
      {
        name: { de: "Ayran", en: "Ayran" },
        desc: {
          de: "Erfrischendes Joghurtgetränk, leicht gesalzen.",
          en: "Refreshing yoghurt drink, lightly salted.",
        },
        price: "1,50 €",
        tags: ["vegetarisch"],
      },
      {
        name: { de: "Mineralwasser", en: "Mineral Water" },
        desc: {
          de: "Erfrischendes Mineralwasser.",
          en: "Refreshing mineral water.",
        },
        price: "2,00 €",
        tags: ["vegetarisch", "vegan"],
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
