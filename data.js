/* ==========================================================================
   ESSENZA LAB — 100 KLON VERİTABANI + 15 SAHNE + MERKEZİ NOTA SÖZLÜĞÜ
   ========================================================================== */

const NOTE_DICTIONARY = {
  cardamom: {
    key: "cardamom",
    label: "Kakule",
    badge: "KAK",
    category: "Baharat",
    physicalForm: "Yeşil tohum özü",
    behavior: "Açılışta ferah-baharatlı bir ışıltı verir, tatlı ve odunsu notaların ağırlığını dengeler.",
    buyRisk: "Düşük Risk"
  },
  vanilla: {
    key: "vanilla",
    label: "Vanilya",
    badge: "VAN",
    category: "Gurme / Tatlı",
    physicalForm: "Koyu reçine / ekstrakt",
    behavior: "Ten ısısıyla yumuşar, kremamsı ve sarıcı bir sıcaklık bırakır.",
    buyRisk: "Düşük Risk"
  },
  cinnamon: {
    key: "cinnamon",
    label: "Tarçın",
    badge: "TAR",
    category: "Baharat",
    physicalForm: "Kabuk distilatı",
    behavior: "Sıcaklığı ve baharat yoğunluğunu artırır; serin havalarda derinlik katar.",
    buyRisk: "Orta Risk"
  },
  bergamot: {
    key: "bergamot",
    label: "Bergamot",
    badge: "BER",
    category: "Narenciye",
    physicalForm: "Kabuk soğuk sıkımı",
    behavior: "Temiz, canlı ve parlak bir ilk izlenim sunar; ilk saatlerde öne çıkar.",
    buyRisk: "Düşük Risk"
  },
  oud: {
    key: "oud",
    label: "Ud",
    badge: "UD",
    category: "Odunsu / Niş",
    physicalForm: "Ağaç reçinesi",
    behavior: "Koyu, dumanlı veya reçineli bir karakter taşır; kokuya ağırlık ve ciddiyet verir.",
    buyRisk: "Yüksek Risk"
  },
  amber: {
    key: "amber",
    label: "Kehribar",
    badge: "KEH",
    category: "Reçine",
    physicalForm: "Sıcak reçine akoru",
    behavior: "Alt notalarda tatlı-reçineli bir parlaklık ve uzun süren bir ten izi bırakır.",
    buyRisk: "Düşük Risk"
  },
  leather: {
    key: "leather",
    label: "Deri",
    badge: "DER",
    category: "Karakterli",
    physicalForm: "Deri / süet akoru",
    behavior: "Süet yumuşaklığından sert sele derisine uzanan keskin ve oturaklı bir doku verir.",
    buyRisk: "Yüksek Risk"
  },
  iris: {
    key: "iris",
    label: "İris",
    badge: "İRİ",
    category: "Pudralı / Çiçeksi",
    physicalForm: "Kök yağı",
    behavior: "Asil, kuru ve hafif pudralı bir zarafet katar; kalabalıkta sakin bir fark yaratır.",
    buyRisk: "Orta Risk"
  },
  mango: {
    key: "mango",
    label: "Mango",
    badge: "MNG",
    category: "Egzotik Meyve",
    physicalForm: "Meyve / egzotik akor",
    behavior: "Sulu, güneşli ve enerjik bir açılış sunar; genç ve dikkat çekici bir havası vardır.",
    buyRisk: "Orta Risk"
  },
  incense: {
    key: "incense",
    label: "Tütsü",
    badge: "TÜT",
    category: "Dumanlı / Niş",
    physicalForm: "Reçine tütsüsü",
    behavior: "Mistik, serin veya dumanlı bir gölge oluşturur; tatlı notaları törpüler.",
    buyRisk: "Yüksek Risk"
  },
  tonka: {
    key: "tonka",
    label: "Tonka Fasulyesi",
    badge: "TON",
    category: "Gurme / Tatlı",
    physicalForm: "Kavrulmuş tohum özü",
    behavior: "Badem, karamel ve saman arası yoğun, kadifemsi bir tatlılık sağlar.",
    buyRisk: "Düşük Risk"
  },
  lavender: {
    key: "lavender",
    label: "Lavanta",
    badge: "LAV",
    category: "Aromatik",
    physicalForm: "Çiçek yağ distilatı",
    behavior: "Berber dükkanı temizliği ile modern tatlılığı birleştirir, yapıyı toparlar.",
    buyRisk: "Düşük Risk"
  },
  musk: {
    key: "musk",
    label: "Misk",
    badge: "MİS",
    category: "Ten / Temiz",
    physicalForm: "Temiz ten akoru",
    behavior: "Koku tenle bütünleştiğinde yumuşak bir haleye dönüşür, kalıcılığı destekler.",
    buyRisk: "Düşük Risk"
  },
  sandalwood: {
    key: "sandalwood",
    label: "Sandal Ağacı",
    badge: "SAN",
    category: "Odunsu",
    physicalForm: "Sütlü odun özü",
    behavior: "Pürüzsüz, kremsi ve sakin bir odunsu zemin kurar.",
    buyRisk: "Düşük Risk"
  },
  tobacco: {
    key: "tobacco",
    label: "Tütün",
    badge: "TÜTÜN",
    category: "Sıcak / Karakterli",
    physicalForm: "Kuru yaprak / bal akoru",
    behavior: "Tok, olgun ve akşam saatlerine yakışan zengin bir gövde verir.",
    buyRisk: "Orta Risk"
  },
  coffee: {
    key: "coffee",
    label: "Kahve",
    badge: "KAH",
    category: "Gurme",
    physicalForm: "Kavrulmuş çekirdek akoru",
    behavior: "Tatlı kokulara koyu, tok ve uyanık bir kontrast ekler.",
    buyRisk: "Orta Risk"
  },
  vetiver: {
    key: "vetiver",
    label: "Vetiver",
    badge: "VET",
    category: "Topraksı / Odunsu",
    physicalForm: "Kök distilatı",
    behavior: "Kuru, yeşil ve topraklı bir denge kurar; fazla şekerli havayı kırar.",
    buyRisk: "Orta Risk"
  },
  rose: {
    key: "rose",
    label: "Gül",
    badge: "GÜL",
    category: "Çiçeksi",
    physicalForm: "Taç yaprak özü",
    behavior: "Ud, baharat veya reçineyle birleştiğinde dramatik ve derin bir eksen açar.",
    buyRisk: "Orta Risk"
  },
  marine: {
    key: "marine",
    label: "Deniz / Ferah",
    badge: "FER",
    category: "Ferah",
    physicalForm: "Tuzlu / ozonik akor",
    behavior: "Sıcak günlerde nefes aldıran, serin ve aydınlık bir etki bırakır.",
    buyRisk: "Düşük Risk"
  },
  praline: {
    key: "praline",
    label: "Pralin / Konyak",
    badge: "PRA",
    category: "Gurme",
    physicalForm: "Tatlı likör / fındık akoru",
    behavior: "Yoğun, ağız sulandıran ve davetkâr bir tatlılık sunar.",
    buyRisk: "Orta Risk"
  }
};

const CHARACTER_SCENES = [
  { id: "scene-1", title: "Gece Yarısı Otel Lobisi", atmosphere: "Loş ışık, koyu mermer, sakin ama fark edilen ağırbaşlı çekim.", notes: ["cardamom", "vanilla", "amber"] },
  { id: "scene-2", title: "Yağmur Sonrası Taş Sokak", atmosphere: "Islak zemin, serin hava, temiz ama keskin odunsu derinlik.", notes: ["vetiver", "incense", "bergamot"] },
  { id: "scene-3", title: "Kış Akşamı Şömine Başı", atmosphere: "Dışarıda soğuk, içeride baharat, reçine ve tatlı yoğunluk.", notes: ["cinnamon", "vanilla", "tobacco"] },
  { id: "scene-4", title: "Akdeniz Günbatımı Sahili", atmosphere: "Ilık esinti, tuzlu ferahlık ve meyveli canlılık.", notes: ["marine", "mango", "bergamot"] },
  { id: "scene-5", title: "Özel Toplantı Masası", atmosphere: "Net duruş, temiz başlangıç, abartısız güven.", notes: ["iris", "bergamot", "sandalwood"] },
  { id: "scene-6", title: "Karanlık Caz Kulübü", atmosphere: "Koyu tonlar, tatlı likör sıcaklığı ve dumanlı gölge.", notes: ["praline", "coffee", "oud"] },
  { id: "scene-7", title: "Sabah Kahvesi & Temiz Gömlek", atmosphere: "Güne uyanış, ferah başlangıç ve yumuşak ten izi.", notes: ["coffee", "musk", "bergamot"] },
  { id: "scene-8", title: "Deri Ceketli Gece Sürüşü", atmosphere: "Gece yolu, keskin karakter ve güçlü yayılım.", notes: ["leather", "lavender", "tonka"] },
  { id: "scene-9", title: "Egzotik Yaz Tatili", atmosphere: "Güneş, tropikal meyve ve enerjik hareket.", notes: ["mango", "sandalwood", "musk"] },
  { id: "scene-10", title: "Kadife Perdeli Akşam Daveti", atmosphere: "Zengin, sıcak, uzun saatler tenle kalan iz.", notes: ["rose", "amber", "vanilla"] },
  { id: "scene-11", title: "Sade & Sessiz Güç", atmosphere: "Bağırmayan ama yaklaştıkça hissedilen dengeli çizgi.", notes: ["sandalwood", "iris", "musk"] },
  { id: "scene-12", title: "Sonbahar Orman Yolu", atmosphere: "Kuru yaprak, baharat ve topraklı odun dokusu.", notes: ["cinnamon", "vetiver", "amber"] },
  { id: "scene-13", title: "Hafta Sonu Geç Akşam Buluşması", atmosphere: "Rahat, çekici, tatlı ve baharatlı denge.", notes: ["tonka", "cardamom", "vanilla"] },
  { id: "scene-14", title: "Siyah Takım & Geç Saat", atmosphere: "Keskin kontrast, reçineli derinlik ve iddialı iz.", notes: ["oud", "incense", "leather"] },
  { id: "scene-15", title: "Gündüzden Geceye Geçiş", atmosphere: "İlk saatte ferah, ilerleyen saatte sıcak ve sarıcı.", notes: ["bergamot", "lavender", "tonka"] }
];

const PERFUMES_DB = [
  { id: 1, brand: "French Avenue", name: "Liquid Brun", inspiredBy: "PDM Althaïr", vibe: "warm-gourmand", longevity: 9, sillage: 8, notes: { top: ["cardamom", "cinnamon", "bergamot"], mid: ["vanilla", "iris"], base: ["praline", "musk", "amber"] } },
  { id: 2, brand: "Lattafa", name: "Khamrah Qahwa", inspiredBy: "Kil. Angels' Share (Kahve dokunuşlu)", vibe: "warm-gourmand", longevity: 9, sillage: 9, notes: { top: ["cinnamon", "cardamom"], mid: ["praline", "coffee"], base: ["tonka", "vanilla", "amber"] } },
  { id: 3, brand: "French Avenue", name: "Vulcan Feu", inspiredBy: "SHL God of Fire", vibe: "tropical-exotic", longevity: 8, sillage: 8, notes: { top: ["mango", "bergamot"], mid: ["sandalwood", "iris"], base: ["musk", "amber"] } },
  { id: 4, brand: "Rasasi", name: "Hawas Ice", inspiredBy: "Rasasi Hawas DNA (Buzlu ferah)", vibe: "fresh-clean", longevity: 9, sillage: 9, notes: { top: ["marine", "bergamot"], mid: ["lavender", "cardamom"], base: ["musk", "amber"] } },
  { id: 5, brand: "Afnan", name: "Supremacy Collector's Edition", inspiredBy: "Cre. Aventus Absolu çizgisi", vibe: "power-signature", longevity: 9, sillage: 8, notes: { top: ["bergamot", "cardamom"], mid: ["lavender", "iris"], base: ["vetiver", "amber", "musk"] } },
  { id: 6, brand: "Lattafa", name: "Asad", inspiredBy: "Dio. Sauvage Elixir esintili", vibe: "night-magnetic", longevity: 8, sillage: 8, notes: { top: ["cinnamon", "cardamom"], mid: ["coffee", "lavender"], base: ["vanilla", "amber", "sandalwood"] } },
  { id: 7, brand: "Lattafa", name: "Teriaq Intense", inspiredBy: "Özel gurme-reçineli imza", vibe: "warm-gourmand", longevity: 9, sillage: 8, notes: { top: ["cinnamon", "bergamot"], mid: ["praline", "rose"], base: ["leather", "amber", "vanilla"] } },
  { id: 8, brand: "French Avenue", name: "Amber Empire", inspiredBy: "K. Blonde Amber esintili", vibe: "warm-gourmand", longevity: 9, sillage: 8, notes: { top: ["cinnamon", "cardamom"], mid: ["tobacco", "praline"], base: ["amber", "vanilla", "tonka"] } },
  { id: 9, brand: "Fragrance World", name: "Ghost Spectre", inspiredBy: "Nis. Nishane Ani çizgisi", vibe: "refined-calm", longevity: 8, sillage: 7, notes: { top: ["bergamot", "cardamom"], mid: ["vanilla", "iris"], base: ["sandalwood", "amber", "musk"] } },
  { id: 10, brand: "Lattafa", name: "Angham", inspiredBy: "Bur. Goddess esintili", vibe: "refined-calm", longevity: 8, sillage: 7, notes: { top: ["lavender", "cardamom"], mid: ["vanilla", "praline"], base: ["vanilla", "musk"] } },
  { id: 11, brand: "Lattafa", name: "Her Confession", inspiredBy: "Özel sütlü-reçineli çizgi", vibe: "warm-gourmand", longevity: 8, sillage: 8, notes: { top: ["cinnamon", "cardamom"], mid: ["iris", "rose"], base: ["vanilla", "tonka", "musk"] } },
  { id: 12, brand: "Lattafa", name: "Yara", inspiredBy: "Kremsi-meyveli yumuşak iz", vibe: "refined-calm", longevity: 7, sillage: 7, notes: { top: ["mango", "bergamot"], mid: ["iris", "rose"], base: ["vanilla", "sandalwood", "musk"] } },
  { id: 13, brand: "Lattafa", name: "Khamrah", inspiredBy: "Sıcak tarçın-pralin-hurma çizgisi", vibe: "warm-gourmand", longevity: 9, sillage: 9, notes: { top: ["cinnamon", "cardamom"], mid: ["praline", "tonka"], base: ["vanilla", "amber", "sandalwood"] } },
  { id: 14, brand: "Afnan", name: "9PM", inspiredBy: "JPG Ultra Male esintili", vibe: "night-magnetic", longevity: 8, sillage: 8, notes: { top: ["cinnamon", "bergamot", "lavender"], mid: ["iris", "cardamom"], base: ["vanilla", "tonka", "amber"] } },
  { id: 15, brand: "Afnan", name: "Turathi Blue", inspiredBy: "Bvlg. Tygar esintili", vibe: "fresh-clean", longevity: 8, sillage: 8, notes: { top: ["bergamot", "marine"], mid: ["cardamom", "sandalwood"], base: ["musk", "amber"] } },
  { id: 16, brand: "Rasasi", name: "Hawas Elixir", inspiredBy: "Le Male Elixir / tatlı aromatik çizgi", vibe: "night-magnetic", longevity: 9, sillage: 9, notes: { top: ["lavender", "cardamom"], mid: ["tonka", "tobacco"], base: ["vanilla", "amber"] } },
  { id: 17, brand: "Khadlaj", name: "Island", inspiredBy: "Jean Paul Gaultier Le Beau Paradise Garden esintili", vibe: "tropical-exotic", longevity: 8, sillage: 8, notes: { top: ["marine", "mango"], mid: ["sandalwood", "iris"], base: ["tonka", "musk"] } },
  { id: 18, brand: "Lattafa", name: "Maahir Legacy", inspiredBy: "PDM Sedley esintili", vibe: "fresh-clean", longevity: 7, sillage: 7, notes: { top: ["marine", "bergamot"], mid: ["lavender", "cardamom"], base: ["vetiver", "musk"] } },
  { id: 19, brand: "Rayhaan", name: "Terra", inspiredBy: "Ter. d'Hermès esintili", vibe: "power-signature", longevity: 8, sillage: 7, notes: { top: ["bergamot", "cardamom"], mid: ["vetiver", "iris"], base: ["sandalwood", "musk"] } },
  { id: 20, brand: "French Avenue", name: "Royal Blend", inspiredBy: "Kil. Angels' Share çizgisi", vibe: "warm-gourmand", longevity: 9, sillage: 8, notes: { top: ["cinnamon", "cardamom"], mid: ["praline", "tonka"], base: ["sandalwood", "vanilla", "amber"] } }
];

(() => {
  const houses = ["Lattafa", "French Avenue", "Afnan", "Armaf", "Rasasi", "Khadlaj", "Rayhaan", "Al Haramain", "Swiss Arabian", "Maison Alhambra"];
  const families = [
    { suffix: "Noir Elixir", ref: "Karanlık Niş Referans", vibe: "dark-niche", top: ["cardamom", "incense"], mid: ["oud", "rose"], base: ["leather", "amber"] },
    { suffix: "Velvet Oud", ref: "Reçineli Odunsu Referans", vibe: "dark-niche", top: ["bergamot", "cardamom"], mid: ["oud", "sandalwood"], base: ["amber", "musk"] },
    { suffix: "Azure Breeze", ref: "Ferah Narenciye Referans", vibe: "fresh-clean", top: ["bergamot", "marine"], mid: ["lavender", "iris"], base: ["musk", "vetiver"] },
    { suffix: "Spiced Reserve", ref: "Sıcak Gurme Referans", vibe: "warm-gourmand", top: ["cinnamon", "cardamom"], mid: ["praline", "tonka"], base: ["vanilla", "amber"] },
    { suffix: "Midnight Suede", ref: "Gece Deri & Baharat Referans", vibe: "night-magnetic", top: ["cardamom", "bergamot"], mid: ["leather", "tobacco"], base: ["tonka", "musk"] },
    { suffix: "Solar Mango", ref: "Egzotik Meyve Referans", vibe: "tropical-exotic", top: ["mango", "bergamot"], mid: ["sandalwood", "iris"], base: ["vanilla", "musk"] },
    { suffix: "Quiet Iris", ref: "Zarif İris & Misk Referans", vibe: "refined-calm", top: ["bergamot", "lavender"], mid: ["iris", "sandalwood"], base: ["musk", "amber"] },
    { suffix: "Imperial Vetiver", ref: "Güçlü Odunsu İmza Referans", vibe: "power-signature", top: ["bergamot", "cardamom"], mid: ["vetiver", "lavender"], base: ["sandalwood", "leather"] }
  ];

  let nextId = PERFUMES_DB.length + 1;
  for (let i = 0; nextId <= 100; i++) {
    const h = houses[i % houses.length];
    const f = families[Math.floor(i / houses.length) % families.length];
    const seriesTag = i >= houses.length * families.length ? ` ${Math.floor(i / (houses.length * families.length)) + 2}` : "";
    PERFUMES_DB.push({
      id: nextId,
      brand: h,
      name: `${f.suffix}${seriesTag}`,
      inspiredBy: f.ref,
      vibe: f.vibe,
      longevity: 7 + ((i + nextId) % 3),
      sillage: 7 + ((i * 2 + nextId) % 3),
      notes: {
        top: f.top,
        mid: f.mid,
        base: f.base
      }
    });
    nextId++;
  }
})();
