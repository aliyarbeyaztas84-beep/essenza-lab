/* ==========================================================================
   ESSENZA LAB — KOKU ANALİZ, EVRİM, RADAR & KATMANLAMA MOTORU (engine.js)
   ========================================================================== */

(() => {
  const NOTE_KEYS = Object.keys(NOTE_DICTIONARY);

  const NOTE_SYNONYMS = {
    kakule: "cardamom",
    cardamom: "cardamom",
    vanilya: "vanilla",
    vanilla: "vanilla",
    tarcin: "cinnamon",
    tarçın: "cinnamon",
    cinnamon: "cinnamon",
    bergamot: "bergamot",
    ud: "oud",
    oud: "oud",
    kehribar: "amber",
    amber: "amber",
    deri: "leather",
    leather: "leather",
    iris: "iris",
    mango: "mango",
    tutsu: "incense",
    tütsü: "incense",
    incense: "incense",
    tonka: "tonka",
    lavanta: "lavender",
    lavender: "lavender",
    misk: "musk",
    musk: "musk",
    sandal: "sandalwood",
    sandalwood: "sandalwood",
    tutun: "tobacco",
    tütün: "tobacco",
    tobacco: "tobacco",
    kahve: "coffee",
    coffee: "coffee",
    vetiver: "vetiver",
    gul: "rose",
    gül: "rose",
    rose: "rose",
    deniz: "marine",
    ferah: "marine",
    marine: "marine",
    pralin: "praline",
    praline: "praline"
  };

  const MOOD_PRESETS = {
    "night-allure": {
      label: "Gece Çekimi",
      subtitle: "Sıcak, koyu ve akılda kalan akşam duruşu",
      preferredVibes: ["night-magnetic", "warm-gourmand", "dark-niche"],
      notes: ["cardamom", "vanilla", "amber"]
    },
    "clean-office": {
      label: "Temiz & Güven Veren",
      subtitle: "Ferah başlangıç, dengeli ve yormayan iz",
      preferredVibes: ["fresh-clean", "refined-calm", "power-signature"],
      notes: ["bergamot", "iris", "musk"]
    },
    "cozy-winter": {
      label: "Kış Sıcaklığı",
      subtitle: "Baharat, pralin, reçine ve sarıcı tatlılık",
      preferredVibes: ["warm-gourmand", "night-magnetic"],
      notes: ["cinnamon", "vanilla", "praline"]
    },
    "exotic-escape": {
      label: "Egzotik & Enerjik",
      subtitle: "Güneşli meyve, canlı açılış ve hareket",
      preferredVibes: ["tropical-exotic", "fresh-clean"],
      notes: ["mango", "marine", "sandalwood"]
    },
    "dark-character": {
      label: "Karanlık & Karakterli",
      subtitle: "Deri, ud, tütsü ve sert kontrast",
      preferredVibes: ["dark-niche", "power-signature"],
      notes: ["oud", "leather", "incense"]
    }
  };

  function normalizeKey(raw) {
    if (!raw) return "";
    const clean = String(raw).trim().toLowerCase();
    return NOTE_SYNONYMS[clean] || clean;
  }

  function getNoteMeta(key) {
    const norm = normalizeKey(key);
    return (
      NOTE_DICTIONARY[norm] || {
        key: norm,
        label: rawTitle(norm),
        badge: norm.slice(0, 3).toUpperCase(),
        category: "Nota",
        physicalForm: "Koku akoru",
        behavior: "Kompozisyona karakter ve derinlik katar.",
        buyRisk: "Orta Risk"
      }
    );
  }

  function rawTitle(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
  }

  function slugifyPerfume(p) {
    return `${p.brand}-${p.name}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function getPerfumeImage(p) {
    return `assets/perfumes/${slugifyPerfume(p)}.png`;
  }

  function getNoteLayerInPerfume(p, noteKey) {
    const k = normalizeKey(noteKey);
    if (p.notes.top.includes(k)) return "Üst";
    if (p.notes.mid.includes(k)) return "Orta";
    if (p.notes.base.includes(k)) return "Alt";
    return "Akor";
  }

  function computeRadar(p) {
    const all = [...p.notes.top, ...p.notes.mid, ...p.notes.base];
    const has = (arr) => arr.some((x) => all.includes(x));

    let sweetness = 5 + (p.vibe === "warm-gourmand" ? 3 : p.vibe === "night-magnetic" ? 2 : 0);
    if (has(["vanilla", "praline", "tonka", "mango"])) sweetness += 1;

    let freshness = 4 + (p.vibe === "fresh-clean" ? 4 : p.vibe === "tropical-exotic" ? 2 : 0);
    if (has(["bergamot", "marine", "lavender"])) freshness += 1;

    let spice = 4 + (has(["cinnamon", "cardamom"]) ? 3 : 0);
    if (p.vibe === "dark-niche") spice += 1;

    let woody = 5 + (has(["oud", "sandalwood", "vetiver", "leather", "tobacco"]) ? 3 : 0);

    let projection = Math.min(10, Math.round((p.longevity * 0.45 + p.sillage * 0.55)));

    const clamp = (n) => Math.max(2, Math.min(10, n));
    return {
      sweetness: clamp(sweetness),
      freshness: clamp(freshness),
      spice: clamp(spice),
      woody: clamp(woody),
      projection: clamp(projection)
    };
  }

  function buildEvolution(p) {
    const topLabels = p.notes.top.map((k) => getNoteMeta(k).label).join(", ") || "Ferah açılış";
    const midLabels = p.notes.mid.map((k) => getNoteMeta(k).label).join(", ") || "Dengeli kalp";
    const baseLabels = p.notes.base.map((k) => getNoteMeta(k).label).join(", ") || "Kalıcı dip";

    return [
      {
        stage: "İlk 15 Dk",
        phase: "Açılış",
        notesText: topLabels,
        summary: "İlk sıkımda karakteri ve tazeliği belirleyen açılış."
      },
      {
        stage: "1. - 3. Saat",
        phase: "Kalp & Ten Uyumu",
        notesText: midLabels,
        summary: "Ten ısısıyla birlikte kokunun asıl gövdesi oturur."
      },
      {
        stage: "3. Saat Sonrası",
        phase: "Dip İz",
        notesText: baseLabels,
        summary: "Saatler geçtikçe kıyafet ve tende kalan kalıcı imza."
      }
    ];
  }

  function buildBuyProfile(p) {
    const all = [...p.notes.top, ...p.notes.mid, ...p.notes.base];
    const highRiskNotes = ["oud", "leather", "incense", "tobacco"];
    const hasHighRisk = all.some((k) => highRiskNotes.includes(k));

    if (p.vibe === "fresh-clean" || p.vibe === "refined-calm") {
      return {
        riskBadge: "Kör Alıma Yakın",
        settingNote: "Ofis, gündüz ve kalabalık ortamlarda güvenli, yormayan tercih."
      };
    }
    if (hasHighRisk || p.vibe === "dark-niche") {
      return {
        riskBadge: "Karakterli / Seçici",
        settingNote: "Akşam saatleri, serin hava ve net duruş arayanlar için."
      };
    }
    return {
      riskBadge: "Dikkat Çekici / Dengeli",
      settingNote: "Akşam buluşmaları, serin günler ve tatlı-baharatlı iz sevenler için."
    };
  }

  function hydratePerfume(raw) {
    const accords = raw.accords || [
      getNoteMeta(raw.notes.top[0]).category,
      getNoteMeta(raw.notes.base[0]).category
    ];
    return {
      ...raw,
      accords,
      radar: computeRadar(raw),
      evolution: buildEvolution(raw),
      buyProfile: buildBuyProfile(raw)
    };
  }

  function buildDynamicStory(p, selectedNotes = []) {
    const matched = selectedNotes
      .map(normalizeKey)
      .filter((k) => [...p.notes.top, ...p.notes.mid, ...p.notes.base].includes(k))
      .map((k) => getNoteMeta(k).label);

    if (matched.length) {
      return `${p.brand} ${p.name}, seçtiğin ${matched.join(" ve ")} eksenini ${p.inspiredBy} çizgisinde birleştirir; ${p.buyProfile.settingNote.toLowerCase()}`;
    }
    return `${p.brand} ${p.name}, ${p.inspiredBy} esintisini ${p.accords.join(" & ")} dengesiyle sunar; ${p.buyProfile.settingNote.toLowerCase()}`;
  }

  function findTwinPerfume(target, allPerfumes) {
    const targetNotes = new Set([...target.notes.top, ...target.notes.mid, ...target.notes.base]);
    let best = null;
    let bestScore = -1;

    for (const cand of allPerfumes) {
      if (cand.id === target.id) continue;
      const candNotes = new Set([...cand.notes.top, ...cand.notes.mid, ...cand.notes.base]);
      let overlap = 0;
      targetNotes.forEach((n) => {
        if (candNotes.has(n)) overlap++;
      });
      const vibeBonus = cand.vibe === target.vibe ? 2 : 0;
      const total = overlap * 2 + vibeBonus;
      if (total > bestScore) {
        bestScore = total;
        best = cand;
      }
    }
    return best;
  }

  function findLayeringPartner(target, allPerfumes) {
    const targetNotes = new Set([...target.notes.top, ...target.notes.mid, ...target.notes.base]);
    for (const cand of allPerfumes) {
      if (cand.id === target.id) continue;
      const candNotes = new Set([...cand.notes.top, ...cand.notes.mid, ...cand.notes.base]);
      const overlap = [...targetNotes].filter((n) => candNotes.has(n)).length;
      if (overlap === 1 && cand.vibe !== target.vibe) {
        return {
          partner: cand,
          tip: `${target.name} üzerine 1-2 fıs ${cand.brand} ${cand.name} eklendiğinde tatlılıkla ferahlık/odunsu yapı birbirini dengeler.`
        };
      }
    }
    const fallback = allPerfumes.find((p) => p.id !== target.id);
    return fallback
      ? {
          partner: fallback,
          tip: `${target.name} ile ${fallback.brand} ${fallback.name} katmanlandığında açılış ve dip iz daha çok boyut kazanır.`
        }
      : null;
  }

  function scorePerfume(p, criteria) {
    const allNotes = [...p.notes.top, ...p.notes.mid, ...p.notes.base];
    let score = 0;

    const targetNotes = (criteria.notes || []).map(normalizeKey).filter(Boolean);
    targetNotes.forEach((nk, idx) => {
      if (allNotes.includes(nk)) {
        score += idx === 0 ? 12 : 9;
      }
    });

    if (criteria.pyramid) {
      if (criteria.pyramid.top && p.notes.top.includes(normalizeKey(criteria.pyramid.top))) score += 10;
      if (criteria.pyramid.mid && p.notes.mid.includes(normalizeKey(criteria.pyramid.mid))) score += 10;
      if (criteria.pyramid.base && p.notes.base.includes(normalizeKey(criteria.pyramid.base))) score += 10;
    }

    if (criteria.referenceQuery && criteria.referenceQuery.trim()) {
      const q = criteria.referenceQuery.trim().toLowerCase();
      const hay = `${p.brand} ${p.name} ${p.inspiredBy}`.toLowerCase();
      if (hay.includes(q)) score += 20;
    }

    if (criteria.mood && MOOD_PRESETS[criteria.mood]) {
      const mp = MOOD_PRESETS[criteria.mood];
      if (mp.preferredVibes.includes(p.vibe)) score += 10;
      mp.notes.forEach((nk) => {
        if (allNotes.includes(nk)) score += 6;
      });
    }

    return score + (p.longevity + p.sillage) * 0.25;
  }

  function resolveThreeRoles(allPerfumes, criteria = {}) {
    const scored = allPerfumes
      .map((p) => ({ perfume: p, score: scorePerfume(p, criteria) }))
      .sort((a, b) => b.score - a.score);

    const p1 = scored[0]?.perfume || allPerfumes[0];
    const p2 =
      scored.find((item) => item.perfume.id !== p1.id && item.perfume.vibe !== p1.vibe)?.perfume ||
      scored[1]?.perfume ||
      allPerfumes[1];
    const p3 =
      scored.find(
        (item) =>
          item.perfume.id !== p1.id &&
          item.perfume.id !== p2.id &&
          item.perfume.vibe !== p2.vibe
      )?.perfume ||
      scored[2]?.perfume ||
      allPerfumes[2];

    const selectedNotes = criteria.notes || [];

    return [
      {
        roleTitle: "1. Ana Karakter",
        roleTag: "En Güçlü Uyum",
        perfume: p1,
        story: buildDynamicStory(p1, selectedNotes),
        twin: findTwinPerfume(p1, allPerfumes),
        layering: findLayeringPartner(p1, allPerfumes)
      },
      {
        roleTitle: "2. Dengeli Harman",
        roleTag: "Farklı Katman",
        perfume: p2,
        story: buildDynamicStory(p2, selectedNotes),
        twin: findTwinPerfume(p2, allPerfumes),
        layering: findLayeringPartner(p2, allPerfumes)
      },
      {
        roleTitle: "3. Yan Nota & Karakter",
        roleTag: "Alternatif Eksen",
        perfume: p3,
        story: buildDynamicStory(p3, selectedNotes),
        twin: findTwinPerfume(p3, allPerfumes),
        layering: findLayeringPartner(p3, allPerfumes)
      }
    ];
  }

  function buildStyleSummary(viewedNoteKeys = [], trayPerfumes = []) {
    const counts = {};
    viewedNoteKeys.map(normalizeKey).forEach((k) => {
      if (!k) return;
      counts[k] = (counts[k] || 0) + 1;
    });
    trayPerfumes.forEach((p) => {
      [...p.notes.top, ...p.notes.mid, ...p.notes.base].forEach((k) => {
        counts[k] = (counts[k] || 0) + 1;
      });
    });

    const topKeys = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([k]) => getNoteMeta(k).label);

    if (!topKeys.length) {
      return "Henüz nota veya şişe seçilmedi — laboratuvarda keşfe başla.";
    }
    return `Senin Koku Tarzın: ${topKeys.join(" + ")} ağırlıklı seçki`;
  }

  function buildInstagramRecipe(trayPerfumes = [], styleSummary = "") {
    if (!trayPerfumes.length) {
      return "Merhaba @parfumessenzaa, Essenza Lab üzerinden koku seçkisi oluşturmak istiyorum.";
    }
    const lines = trayPerfumes.map((p, i) => `${i + 1}. ${p.brand} ${p.name} (İlham: ${p.inspiredBy})`);
    return [
      "Merhaba @parfumessenzaa, Essenza Lab koku reçetem:",
      ...lines,
      styleSummary ? `Özet: ${styleSummary}` : ""
    ]
      .filter(Boolean)
      .join("\n");
  }

  window.EssenzaEngine = {
    NOTE_KEYS,
    MOOD_PRESETS,
    normalizeKey,
    getNoteMeta,
    slugifyPerfume,
    getPerfumeImage,
    getNoteLayerInPerfume,
    hydratePerfume,
    buildDynamicStory,
    findTwinPerfume,
    findLayeringPartner,
    resolveThreeRoles,
    buildStyleSummary,
    buildInstagramRecipe
  };
})();
