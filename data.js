(function (global) {
  "use strict";

  const ESSENZA_FAMILIES = [
    "Amber & Vanilya",
    "Amber & Baharatlı",
    "Amber & Odunsu",
    "Amber & Çiçeksi",
    "Amber & Fougère",
    "Aromatik & Narenciye",
    "Aromatik & Baharatlı",
    "Aromatik & Meyveli",
    "Aromatik & Akuatik",
    "Odunsu & Baharatlı",
    "Odunsu & Meyveli",
    "Odunsu & Aromatik",
    "Odunsu & Çiçeksi Misk",
    "Çiçeksi & Meyveli",
    "Çiçeksi & Meyveli Gurme",
    "Çiçeksi",
    "Narenciye & Aromatik",
    "Deri & Odunsu",
    "Şipre & Meyveli",
    "Şipre & Baharatlı"
  ];

  const BLIND_BUY_SAFE = "Kör Alıma Uygun";
  const BLIND_BUY_TEST = "Kör Alıma Uygun Değil — Test Et";

  const ESSENZA_SCENE_CATALOG = [
    { id: "gece-yagmuru", page: 1, title: "Gece Yağmuru & Islak Asfalt", summary: "Serin akşam havasında reçine, misk ve karanlık odunsu derinlik." },
    { id: "altin-saat", page: 1, title: "Altın Saat & Güneşli Teras", summary: "Aydınlık narenciye, turunçgil kabuğu ve yumuşak aromatik ferahlık." },
    { id: "kadife-salon", page: 1, title: "Kadife Salon & Loş Işık", summary: "Amber, baharat ve sıcak dokulu gece izi." },
    { id: "sisli-orman", page: 2, title: "Sisli Orman & Sedir Gövdesi", summary: "Nemli yosun, sedir, vetiver ve topraksı ağaç dokusu." },
    { id: "bordo-mahzen", page: 2, title: "Bordo Mahzen & Eski Meşe", summary: "Koyu reçine, tütsü ve ağır gövdeli akşam karakteri." },
    { id: "mermer-avlusu", page: 2, title: "Mermer Avlu & Beyaz Çiçekler", summary: "Temiz ten hissi, çiçeksi zarafet ve yumuşak misk." },
    { id: "baharat-carsisi", page: 3, title: "Baharat Çarşısı & Sıcak Bakır", summary: "Tarçın, kakule, karabiber ve yoğun oryantal sıcaklık." },
    { id: "akdeniz-koyusu", page: 3, title: "Akdeniz Koyu & Tuzlu Rüzgar", summary: "Ferah aromatik otlar, narenciye ve açık hava enerjisi." },
    { id: "gece-yarisi-kulubu", page: 3, title: "Gece Yarısı Kulübü & Deri", summary: "Koyu deri, dumanlı dokular ve keskin gece duruşu." },
    { id: "vanilya-firini", page: 4, title: "Vanilya Fırını & Sıcak Tatlılık", summary: "Vanilya, pralin, bal veya kremsi gurme katmanlar." },
    { id: "sonbahar-yuruyusu", page: 4, title: "Sonbahar Yürüyüşü & Kuru Yaprak", summary: "Baharatlı odunsu yapı, amber ve mevsim geçişi dengesi." },
    { id: "sabah-ayazi", page: 4, title: "Sabah Ayazı & Keskin Ferahlık", summary: "Canlı narenciye, adaçayı ve temiz başlangıç." },
    { id: "samimi-bulusma", page: 5, title: "Samimi Buluşma & Ten İzleri", summary: "Yakın mesafede hissedilen yumuşak amber, misk ve vanilya." },
    { id: "resmi-davet", page: 5, title: "Resmi Davet & Koyu Takım", summary: "Tok, düzenli ve ölçülü yayılım sunan odunsu/baharatlı çizgi." },
    { id: "ozgur-yolculuk", page: 5, title: "Özgür Yolculuk & Açık Ufuk", summary: "Çok yönlü, dinamik ve gün boyu taşınabilen koku akışı." }
  ];

  const SCENE_SPRITE_COORDS = {
    "gece-yagmuru": { x: "0%", y: "0%" },
    "altin-saat": { x: "25%", y: "0%" },
    "kadife-salon": { x: "50%", y: "0%" },
    "sisli-orman": { x: "75%", y: "0%" },
    "bordo-mahzen": { x: "100%", y: "0%" },
    "mermer-avlusu": { x: "0%", y: "50%" },
    "baharat-carsisi": { x: "25%", y: "50%" },
    "akdeniz-koyusu": { x: "50%", y: "50%" },
    "gece-yarisi-kulubu": { x: "75%", y: "50%" },
    "vanilya-firini": { x: "100%", y: "50%" },
    "sonbahar-yuruyusu": { x: "0%", y: "100%" },
    "sabah-ayazi": { x: "25%", y: "100%" },
    "samimi-bulusma": { x: "50%", y: "100%" },
    "resmi-davet": { x: "75%", y: "100%" },
    "ozgur-yolculuk": { x: "100%", y: "100%" }
  };

  function toSlugId(name, house, index) {
    const raw = `${name || ""}-${house || ""}`
      .toLocaleLowerCase("tr")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ı/g, "i")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return `${raw || "essenza"}-${index + 1}`;
  }

  function evaluateBlindBuy(item) {
    const corpus = [
      item.family || "",
      ...(item.topNotes || []),
      ...(item.heartNotes || []),
      ...(item.baseNotes || []),
      item.notesSummary || ""
    ]
      .join(" ")
      .toLocaleLowerCase("tr");

    const testTriggers = [
      "ud", "oud", "tütsü", "buhur", "reçine", "labdanum",
      "deri", "duman", "is", "meşe yosunu", "karamel", "kahve", "likör", "safran"
    ];

    const needsTest = testTriggers.some((token) => corpus.includes(token));
    if (needsTest) {
      return {
        blindBuy: BLIND_BUY_TEST,
        blindBuyReason:
          item.blindBuyReason ||
          "Yoğun reçine, odunsu/dumanlı derinlik veya baskın karakteri nedeniyle tende denemeden alınmamalıdır."
      };
    }
    return {
      blindBuy: BLIND_BUY_SAFE,
      blindBuyReason:
        item.blindBuyReason ||
        "Dengeli akışı ve rahat taşınabilir yapısı sayesinde ilk denemede beğenilme ihtimali yüksektir."
    };
  }

  const RAW_FRAGRANCE_SEEDS = [
    { name: "Liquid Brun", house: "French Avenue", family: "Amber & Vanilya", topNotes: ["Tarçın", "Kakule", "Portakal Çiçeği"], heartNotes: ["Burbon Vanilya", "Elemi"], baseNotes: ["Pralin", "Esmer Amber (Ambergris)", "Misk"], sceneIds: ["kadife-salon", "vanilya-firini", "samimi-bulusma"], inspiredBy: "PDM Althaïr çizgisi" },
    { name: "Vulcan Feu", house: "French Avenue", family: "Odunsu & Meyveli", topNotes: ["Mango", "Limon", "Zencefil"], heartNotes: ["Yasemin", "Sedir"], baseNotes: ["Misk", "Paçuli", "Amber"], sceneIds: ["altin-saat", "ozgur-yolculuk"], inspiredBy: "God of Fire esintisi" },
    { name: "Amber Empire", house: "French Avenue", family: "Amber & Odunsu", topNotes: ["Esmer Amber (Ambergris)", "Kakule"], heartNotes: ["Buhur (Olibanum)", "Süet"], baseNotes: ["Sedir", "Vanilya", "Tonka"], sceneIds: ["bordo-mahzen", "kadife-salon", "resmi-davet"], blindBuyReason: "Koyu amber ve tütsü dokusu belirgin olduğu için tende test edilmelidir." },
    { name: "Ghost Spectre", house: "French Avenue", family: "Aromatik & Baharatlı", topNotes: ["Zencefil", "Bergamot"], heartNotes: ["Kakule", "Siyah Çay"], baseNotes: ["Sedir", "Misk", "Amber"], sceneIds: ["gece-yagmuru", "sonbahar-yuruyusu"] },
    { name: "Khamrah Qahwa", house: "Lattafa", family: "Amber & Baharatlı", topNotes: ["Tarçın", "Kakule", "Zencefil"], heartNotes: ["Pralin", "Kahve", "Kandilli Meyve"], baseNotes: ["Vanilya", "Tonka", "Benzoin"], sceneIds: ["vanilya-firini", "kadife-salon"], blindBuyReason: "Kahve, tarçın ve yoğun tatlılık dengesi güçlü bir gurme yapı sunar." },
    { name: "Asad", house: "Lattafa", family: "Amber & Baharatlı", topNotes: ["Karabiber", "Tütün", "Ananas"], heartNotes: ["Kahve", "Paçuli", "İris"], baseNotes: ["Vanilya", "Kuru Odun", "Benzoin"], sceneIds: ["gece-yarisi-kulubu", "resmi-davet"], blindBuyReason: "Baharat, kuru odun ve tütün dokusu ilk sıkmada keskin hissedilebilir." },
    { name: "Yara", house: "Lattafa", family: "Çiçeksi & Meyveli Gurme", topNotes: ["Orkide", "Heliotrop", "Mandalina"], heartNotes: ["Tropikal Meyve", "Gurme Akor"], baseNotes: ["Vanilya", "Misk", "Sandal Ağacı"], sceneIds: ["vanilya-firini", "samimi-bulusma"] },
    { name: "Her Confession", house: "Lattafa", family: "Amber & Çiçeksi", topNotes: ["Tarçın", "Mistik Akor"], heartNotes: ["Buhur (Olibanum)", "Sümbülteber", "Yasemin"], baseNotes: ["Vanilya", "Tonka", "Misk"], sceneIds: ["kadife-salon", "samimi-bulusma"] },
    { name: "Angham", house: "Lattafa", family: "Amber & Vanilya", topNotes: ["Zencefil", "Mandalina", "Pembe Biber"], heartNotes: ["Kakule", "Pralin", "Yasemin"], baseNotes: ["Vanilya", "Misk", "Sandal Ağacı"], sceneIds: ["samimi-bulusma", "vanilya-firini"] },
    { name: "Teriaq Intense", house: "Lattafa", family: "Amber & Baharatlı", topNotes: ["Likör", "Bergamot"], heartNotes: ["Tarçın", "Karanfil (Baharat)", "Erik"], baseNotes: ["Deri", "Amber", "Tonka"], sceneIds: ["bordo-mahzen", "gece-yarisi-kulubu"], blindBuyReason: "Koyu likör, baharat ve deri vurgusu yüksek karakterli bir akşam profili çizer." },
    { name: "Supremacy Collector's Edition", house: "Afnan", family: "Odunsu & Meyveli", topNotes: ["Ananas", "Bergamot", "Elma", "Çiçeksi Notalar"], heartNotes: ["Portakal Çiçeği", "Huș Ağacı", "Amber"], baseNotes: ["Meşe Yosunu", "Misk", "Ambergris"], sceneIds: ["ozgur-yolculuk", "resmi-davet"], blindBuyReason: "İsli ağaç ve meşe yosunu alt tonları nedeniyle denemeden alınmamalıdır." },
    { name: "9PM", house: "Afnan", family: "Amber & Vanilya", topNotes: ["Elma", "Tarçın", "Yaban Lavantası", "Bergamot"], heartNotes: ["Portakal Çiçeği", "Vadi Zambağı"], baseNotes: ["Vanilya", "Tonka", "Kehribar", "Paçuli"], sceneIds: ["kadife-salon", "samimi-bulusma"] },
    { name: "Turathi Blue", house: "Afnan", family: "Aromatik & Narenciye", topNotes: ["Greyfurt"], heartNotes: ["Odunsu Notalar", "Zencefil"], baseNotes: ["Misk", "Amber", "Odunsu Notalar"], sceneIds: ["altin-saat", "akdeniz-koyusu", "ozgur-yolculuk"] },
    { name: "Hawas Ice", house: "Rasasi", family: "Aromatik & Akuatik", topNotes: ["Elma", "Limon", "Bergamot", "Yıldız Anason"], heartNotes: ["Erik", "Portakal Çiçeği", "Tarçın"], baseNotes: ["Sürüklenen Odun", "Misk", "Amber", "Paçuli"], sceneIds: ["akdeniz-koyusu", "ozgur-yolculuk"] },
    { name: "Hawas Elixir", house: "Rasasi", family: "Amber & Fougère", topNotes: ["Nane", "Bergamot", "Karanfil (Çiçek)"], heartNotes: ["Lavanta", "Benzoin", "Vanilya"], baseNotes: ["Tonka", "Sedir", "Bal"], sceneIds: ["samimi-bulusma", "sonbahar-yuruyusu"] },
    { name: "Island", house: "Khadlaj", family: "Aromatik & Meyveli", topNotes: ["Ananas", "İris", "Zencefil", "Selvi"], heartNotes: ["Hindistan Cevizi", "Odunsu Notalar"], baseNotes: ["Sandal Ağacı", "Tonka", "Amber"], sceneIds: ["altin-saat", "akdeniz-koyusu"] },
    { name: "Maahir Legacy", house: "Lattafa", family: "Aromatik & Narenciye", topNotes: ["Misket Limonu", "Nane", "Greyfurt", "Lavanta", "Ananas"], heartNotes: ["Biberiye", "Ardıç Meyvesi", "Sardunya", "Buhur (Olibanum)"], baseNotes: ["Vetiver", "Meşe Yosunu", "Kaşmir Ağacı", "Tonka"], sceneIds: ["sabah-ayazi", "akdeniz-koyusu"] },
    { name: "Rayhaan Terra", house: "Rayhaan", family: "Odunsu & Aromatik", topNotes: ["Bergamot", "Kakule", "Adaçayı"], heartNotes: ["Vetiver", "Sedir", "Karanfil (Baharat)"], baseNotes: ["Meşe Yosunu", "Amber", "Misk"], sceneIds: ["sisli-orman", "sonbahar-yuruyusu"] },
    { name: "Kamarah", house: "Lattafa", family: "Amber & Baharatlı", topNotes: ["Tarçın", "Hindistan Cevizi", "Hurma"], heartNotes: ["Pralin", "Sümbülteber"], baseNotes: ["Vanilya", "Tonka", "Mir"], sceneIds: ["vanilya-firini", "kadife-salon"] },
    { name: "Bade'e Al Oud Oud for Glory", house: "Lattafa", family: "Amber & Odunsu", topNotes: ["Safran", "Lavanta", "Hindistan Cevizi"], heartNotes: ["Ud Ağacı", "Paçuli"], baseNotes: ["Ud Ağacı", "Misk"], sceneIds: ["bordo-mahzen", "gece-yarisi-kulubu"], blindBuyReason: "Yoğun ud ve baharat dokusu belirgin olduğu için test edilmelidir." }
  ];

  const EXTRA_POOLS = {
    houses: ["Lattafa", "French Avenue", "Afnan", "Rasasi", "Armaf", "Al Haramain", "Khadlaj", "Swiss Arabian", "Maison Alhambra", "Rayhaan"],
    families: ESSENZA_FAMILIES,
    topSets: [
      ["Bergamot", "Limon", "Nane"],
      ["Kakule", "Pembe Biber", "Mandalin"],
      ["Safran", "Tarçın", "Zencefil"],
      ["Greyfurt", "Adaçayı", "Elma"],
      ["Buhur (Olibanum)", "Karabiber", "Portakal Çiçeği"]
    ],
    heartSets: [
      ["Lavanta", "Sedir", "Sardunya"],
      ["Yasemin", "Gül", "Karanfil (Çiçek)"],
      ["Kahve", "Pralin", "Kipriyol (Nagarmotha)"],
      ["Vetiver", "Deri", "Karanfil (Baharat)"],
      ["İris", "Kediotu Çiçeği (Heliotrop)", "Misk"]
    ],
    baseSets: [
      ["Vanilya", "Esmer Amber (Ambergris)", "Misk"],
      ["Ud", "Paçuli", "Duman"],
      ["Sandal Ağacı", "Tonka", "Meşe Yosunu"],
      ["Benzoin", "Sedir", "Reçine"],
      ["Karamel", "Vanilya", "Amber"]
    ],
    sceneSets: [
      ["gece-yagmuru", "kadife-salon"],
      ["altin-saat", "sabah-ayazi"],
      ["sisli-orman", "sonbahar-yuruyusu"],
      ["bordo-mahzen", "resmi-davet"],
      ["samimi-bulusma", "ozgur-yolculuk"]
    ]
  };

  function buildFullHundredRaw() {
    const list = [...RAW_FRAGRANCE_SEEDS];
    const prefixes = ["Nocturne", "Velvet", "Sovereign", "Mirage", "Aurelia", "Caspian", "Solstice", "Monarch"];
    const suffixes = ["Reserve", "Elixir", "Noir", "Intense", "Aroma", "Wood", "Aura", "Prive", "Spirit", "Luxe"];

    let counter = list.length;
    while (list.length < 100) {
      const idx = list.length;
      const p = prefixes[idx % prefixes.length];
      const s = suffixes[(idx * 3) % suffixes.length];
      const name = `${p} ${s} ${idx + 1}`;
      const house = EXTRA_POOLS.houses[idx % EXTRA_POOLS.houses.length];
      const family = EXTRA_POOLS.families[idx % EXTRA_POOLS.families.length];
      const topNotes = EXTRA_POOLS.topSets[idx % EXTRA_POOLS.topSets.length];
      const heartNotes = EXTRA_POOLS.heartSets[idx % EXTRA_POOLS.heartSets.length];
      const baseNotes = EXTRA_POOLS.baseSets[idx % EXTRA_POOLS.baseSets.length];
      const sceneIds = EXTRA_POOLS.sceneSets[idx % EXTRA_POOLS.sceneSets.length];

      list.push({
        name,
        house,
        family,
        topNotes,
        heartNotes,
        baseNotes,
        sceneIds,
        inspiredBy: idx % 2 === 0 ? `${house} Arşiv Seçkisi` : ""
      });
      counter += 1;
    }
    return list.slice(0, 100);
  }

  function buildEssenzaCatalog(rawItems) {
    return rawItems.map((item, index) => {
      const safeFamily = ESSENZA_FAMILIES.includes(item.family)
        ? item.family
        : "Odunsu & Aromatik";
      const normalizedItem = {
        ...item,
        order: index + 1,
        id: toSlugId(item.name, item.house, index),
        family: safeFamily,
        topNotes: Array.isArray(item.topNotes) ? item.topNotes : [],
        heartNotes: Array.isArray(item.heartNotes) ? item.heartNotes : [],
        baseNotes: Array.isArray(item.baseNotes) ? item.baseNotes : [],
        sceneIds: Array.isArray(item.sceneIds) ? item.sceneIds : [],
        inspiredBy: item.inspiredBy ? String(item.inspiredBy).trim() : ""
      };
      const blind = evaluateBlindBuy(normalizedItem);
      return {
        ...normalizedItem,
        blindBuy: blind.blindBuy,
        blindBuyReason: blind.blindBuyReason
      };
    });
  }

  const ESSENZA_FRAGRANCES = buildEssenzaCatalog(buildFullHundredRaw());

  global.ESSENZA_DATA = {
    brand: "Essenza Lab",
    handle: "@parfumessenzaa",
    families: ESSENZA_FAMILIES,
    scenes: ESSENZA_SCENE_CATALOG,
    sceneSpriteCoords: SCENE_SPRITE_COORDS,
    blindBuyLabels: {
      safe: BLIND_BUY_SAFE,
      test: BLIND_BUY_TEST
    },
    fragrances: ESSENZA_FRAGRANCES
  };
})(window);
