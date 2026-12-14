(function (global) {
  "use strict";

  const TRAY_STORAGE_KEY = "essenza_lab_tray_v1";

  const CANONICAL_NOTE_MAP = {
    "esmer amber (ambergris)": "Esmer Amber",
    "ambergris": "Esmer Amber",
    "karanfil (baharat)": "Karanfil",
    "karanfil (çiçek)": "Karanfil",
    "buhur (olibanum)": "Buhur",
    "olibanum": "Buhur",
    "kediotu çiçeği (heliotrop)": "Kediotu Çiçeği",
    "heliotrop": "Kediotu Çiçeği",
    "kipriyol (nagarmotha)": "Kipriyol",
    "nagarmotha": "Kipriyol"
  };

  function normalizeNoteLabel(rawNote) {
    const cleaned = String(rawNote || "").replace(/\s+/g, " ").trim();
    if (!cleaned) return "";

    const lower = cleaned.toLocaleLowerCase("tr");
    if (CANONICAL_NOTE_MAP[lower]) {
      return CANONICAL_NOTE_MAP[lower];
    }

    const stripped = cleaned.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
    const strippedLower = stripped.toLocaleLowerCase("tr");
    return CANONICAL_NOTE_MAP[strippedLower] || stripped;
  }

  function getItemNormalizedNotes(item) {
    const rawList = [
      ...(item.topNotes || []),
      ...(item.heartNotes || []),
      ...(item.baseNotes || [])
    ];
    const seen = new Map();
    for (const raw of rawList) {
      const norm = normalizeNoteLabel(raw);
      if (!norm) continue;
      const key = norm.toLocaleLowerCase("tr");
      if (!seen.has(key)) {
        seen.set(key, norm);
      }
    }
    return Array.from(seen.values());
  }

  function buildNoteDictionary(fragrances = []) {
    const counts = new Map();
    for (const item of fragrances) {
      const notes = getItemNormalizedNotes(item);
      for (const note of notes) {
        const key = note.toLocaleLowerCase("tr");
        const prev = counts.get(key) || { label: note, count: 0 };
        prev.count += 1;
        counts.set(key, prev);
      }
    }
    return Array.from(counts.values()).sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.label.localeCompare(b.label, "tr");
    });
  }

  function filterFragrances(fragrances = [], filters = {}) {
    const searchQ = String(filters.search || "").trim().toLocaleLowerCase("tr");
    const family = String(filters.family || "").trim();
    const blindBuy = String(filters.blindBuy || "").trim();
    const sceneId = filters.sceneId ? String(filters.sceneId).trim() : "";
    const noteFilter = filters.note ? normalizeNoteLabel(filters.note).toLocaleLowerCase("tr") : "";

    return fragrances.filter((item) => {
      if (family && item.family !== family) return false;
      if (blindBuy && item.blindBuy !== blindBuy) return false;
      if (sceneId && (!Array.isArray(item.sceneIds) || !item.sceneIds.includes(sceneId))) return false;

      if (noteFilter) {
        const itemNotes = getItemNormalizedNotes(item).map((n) => n.toLocaleLowerCase("tr"));
        if (!itemNotes.includes(noteFilter)) return false;
      }

      if (searchQ) {
        const haystack = [
          `#${item.order}`,
          item.name,
          item.house,
          item.family,
          item.inspiredBy,
          ...getItemNormalizedNotes(item)
        ]
          .join(" ")
          .toLocaleLowerCase("tr");
        if (!haystack.includes(searchQ)) return false;
      }

      return true;
    });
  }

  function getScenesPageData(scenes = [], fragrances = [], page = 1) {
    const totalPages = Math.max(1, Math.ceil(scenes.length / 3));
    const safePage = Math.min(totalPages, Math.max(1, Number(page) || 1));
    const start = (safePage - 1) * 3;
    const items = scenes.slice(start, start + 3).map((scene) => ({
      ...scene,
      matchCount: fragrances.filter(
        (item) => Array.isArray(item.sceneIds) && item.sceneIds.includes(scene.id)
      ).length
    }));

    return {
      page: safePage,
      totalPages,
      items
    };
  }

  function loadTrayIds(fragrances = []) {
    const validIds = new Set(fragrances.map((item) => item.id));
    try {
      const raw = localStorage.getItem(TRAY_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return Array.from(new Set(parsed.filter((id) => validIds.has(id))));
    } catch (_) {
      return [];
    }
  }

  function saveTrayIds(ids = []) {
    const unique = Array.from(new Set(ids));
    try {
      localStorage.setItem(TRAY_STORAGE_KEY, JSON.stringify(unique));
    } catch (_) {
      // Depolama erişim kısıtında bellek içi dizi korunur
    }
    return unique;
  }

  function formatTraySummary(trayItems = []) {
    if (!trayItems.length) {
      return "Essenza Lab (@parfumessenzaa) — Keşif Tepsisi şu anda boş.";
    }
    const rows = trayItems.map(
      (item, i) => `${i + 1}. #${item.order} ${item.name} — ${item.house} [${item.blindBuy}]`
    );
    return `Essenza Lab (@parfumessenzaa) — Keşif Tepsisi (${trayItems.length})\n${rows.join("\n")}`;
  }

  async function copyTraySummary(trayItems = [], fallbackTextarea = null) {
    const text = formatTraySummary(trayItems);
    if (fallbackTextarea) {
      fallbackTextarea.value = text;
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return { ok: true, mode: "clipboard", text };
      } catch (_) {
        // Pano izni reddedilirse yedek kutuya odaklanılır
      }
    }
    if (fallbackTextarea) {
      fallbackTextarea.focus();
      fallbackTextarea.select();
    }
    return { ok: true, mode: "fallback", text };
  }

  global.ESSENZA_ENGINE = {
    normalizeNoteLabel,
    getItemNormalizedNotes,
    buildNoteDictionary,
    filterFragrances,
    getScenesPageData,
    loadTrayIds,
    saveTrayIds,
    formatTraySummary,
    copyTraySummary
  };
})(window);
