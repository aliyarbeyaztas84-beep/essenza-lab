(function () {
  "use strict";

  const data = window.ESSENZA_DATA;
  const engine = window.ESSENZA_ENGINE;
  if (!data || !engine) return;

  const state = {
    activeTab: "archive",
    scenePage: 1,
    trayIds: engine.loadTrayIds(data.fragrances),
    filters: {
      search: "",
      family: "",
      blindBuy: "",
      sceneId: null,
      note: ""
    }
  };

  const els = {
    tabs: Array.from(document.querySelectorAll("[data-tab]")),
    panels: Array.from(document.querySelectorAll("[data-panel]")),
    searchInput: document.getElementById("filterSearch"),
    familySelect: document.getElementById("filterFamily"),
    blindBuySelect: document.getElementById("filterBlindBuy"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    activeFilterBar: document.getElementById("activeFilterBar"),
    archiveCount: document.getElementById("archiveCount"),
    archiveGrid: document.getElementById("archiveGrid"),
    notesGrid: document.getElementById("notesGrid"),
    scenesGrid: document.getElementById("scenesGrid"),
    scenePageInfo: document.getElementById("scenePageInfo"),
    prevScenePageBtn: document.getElementById("prevScenePageBtn"),
    nextScenePageBtn: document.getElementById("nextScenePageBtn"),
    trayList: document.getElementById("trayList"),
    trayCountBadge: document.getElementById("trayCountBadge"),
    copyTrayBtn: document.getElementById("copyTrayBtn"),
    clearTrayBtn: document.getElementById("clearTrayBtn"),
    trayStatusMsg: document.getElementById("trayStatusMsg"),
    trayExportBox: document.getElementById("trayExportBox")
  };

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function populateFamilyDropdown() {
    if (!els.familySelect) return;
    const options = ['<option value="">Tüm Koku Aileleri</option>'].concat(
      data.families.map((fam) => `<option value="${escapeHtml(fam)}">${escapeHtml(fam)}</option>`)
    );
    els.familySelect.innerHTML = options.join("");
  }

  function setTab(tabName) {
    state.activeTab = tabName;
    els.tabs.forEach((btn) => {
      const active = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    els.panels.forEach((panel) => {
      const visible = panel.getAttribute("data-panel") === tabName;
      panel.hidden = !visible;
      panel.classList.toggle("is-active", visible);
    });
    renderAll();
  }

  function renderActiveFilterBar() {
    if (!els.activeFilterBar) return;
    const chips = [];

    if (state.filters.family) {
      chips.push({ key: "family", label: `Aile: ${state.filters.family}` });
    }
    if (state.filters.blindBuy) {
      chips.push({ key: "blindBuy", label: `Kör Alım: ${state.filters.blindBuy}` });
    }
    if (state.filters.sceneId) {
      const found = data.scenes.find((s) => s.id === state.filters.sceneId);
      chips.push({
        key: "sceneId",
        label: `Sahne: ${found ? found.title : state.filters.sceneId}`
      });
    }
    if (state.filters.note) {
      chips.push({
        key: "note",
        label: `Nota: ${engine.normalizeNoteLabel(state.filters.note)}`
      });
    }

    if (!chips.length) {
      els.activeFilterBar.innerHTML = `<span class="essenza-filter-hint">Aktif ek filtre yok (100 kayıt listeleniyor).</span>`;
      return;
    }

    els.activeFilterBar.innerHTML = chips
      .map(
        (c) =>
          `<button type="button" class="essenza-chip" data-clear-filter="${escapeHtml(c.key)}">${escapeHtml(
            c.label
          )} <span aria-hidden="true">×</span></button>`
      )
      .join("");
  }

  function renderArchive() {
    const filtered = engine.filterFragrances(data.fragrances, state.filters);
    if (els.archiveCount) {
      els.archiveCount.textContent = `${filtered.length} / ${data.fragrances.length} kayıt`;
    }
    if (!els.archiveGrid) return;

    if (!filtered.length) {
      els.archiveGrid.innerHTML = `<div class="essenza-empty">Seçili filtrelere uyan parfüm bulunamadı.</div>`;
      return;
    }

    const sceneTitleMap = Object.fromEntries(data.scenes.map((s) => [s.id, s.title]));

    els.archiveGrid.innerHTML = filtered
      .map((item) => {
        const inTray = state.trayIds.includes(item.id);
        const safeBadgeClass =
          item.blindBuy === data.blindBuyLabels.safe ? "is-safe" : "is-test";
        const inspiredHtml = item.inspiredBy
          ? `<p class="essenza-inspired"><strong>İlham Referansı:</strong> ${escapeHtml(item.inspiredBy)}</p>`
          : "";
        const sceneTitles = (item.sceneIds || []).map((id) => sceneTitleMap[id]).filter(Boolean);
        const scenesHtml = sceneTitles.length
          ? `<div class="essenza-card-scenes">${sceneTitles
              .map((t) => `<span class="essenza-scene-pill">${escapeHtml(t)}</span>`)
              .join("")}</div>`
          : "";

        return `
          <article class="essenza-card">
            <div class="essenza-card-head">
              <span class="essenza-order">#${item.order}</span>
              <span class="essenza-blind-badge ${safeBadgeClass}">${escapeHtml(item.blindBuy)}</span>
            </div>
            <h3 class="essenza-card-title">${escapeHtml(item.name)}</h3>
            <p class="essenza-card-house">${escapeHtml(item.house)} · <span>${escapeHtml(item.family)}</span></p>
            ${inspiredHtml}
            <p class="essenza-notes-line"><strong>Üst:</strong> ${escapeHtml((item.topNotes || []).join(", "))}</p>
            <p class="essenza-notes-line"><strong>Orta:</strong> ${escapeHtml((item.heartNotes || []).join(", "))}</p>
            <p class="essenza-notes-line"><strong>Alt:</strong> ${escapeHtml((item.baseNotes || []).join(", "))}</p>
            ${scenesHtml}
            <p class="essenza-blind-reason">${escapeHtml(item.blindBuyReason)}</p>
            <button type="button" class="essenza-btn ${inTray ? "is-selected" : ""}" data-toggle-tray="${escapeHtml(
          item.id
        )}">
              ${inTray ? "Tepside Eklendi" : "Keşif Tepsisine Ekle"}
            </button>
          </article>
        `;
      })
      .join("");
  }

  function renderNotesDictionary() {
    if (!els.notesGrid) return;
    const dict = engine.buildNoteDictionary(data.fragrances);
    const activeNoteLower = state.filters.note
      ? engine.normalizeNoteLabel(state.filters.note).toLocaleLowerCase("tr")
      : "";

    els.notesGrid.innerHTML = dict
      .map((entry) => {
        const isSelected = activeNoteLower === entry.label.toLocaleLowerCase("tr");
        return `
          <button type="button" class="essenza-note-item ${isSelected ? "is-active" : ""}" data-select-note="${escapeHtml(
          entry.label
        )}">
            <span>${escapeHtml(entry.label)}</span>
            <strong>${entry.count}</strong>
          </button>
        `;
      })
      .join("");
  }

  function renderScenes() {
    if (!els.scenesGrid) return;
    const pageData = engine.getScenesPageData(data.scenes, data.fragrances, state.scenePage);
    state.scenePage = pageData.page;

    if (els.scenePageInfo) {
      els.scenePageInfo.textContent = `Sayfa ${pageData.page} / ${pageData.totalPages}`;
    }

    els.scenesGrid.innerHTML = pageData.items
      .map((scene) => {
        const coords = data.sceneSpriteCoords[scene.id] || { x: "0%", y: "0%" };
        const isCurrentFilter = state.filters.sceneId === scene.id;
        return `
          <article class="essenza-scene-card ${isCurrentFilter ? "is-selected" : ""}">
            <div class="essenza-scene-top">
              <span class="essenza-sprite" style="--sprite-x: ${escapeHtml(
                coords.x
              )}; --sprite-y: ${escapeHtml(coords.y)};" aria-hidden="true"></span>
              <span class="essenza-scene-count">${scene.matchCount} parfüm</span>
            </div>
            <h3 class="essenza-scene-title">${escapeHtml(scene.title)}</h3>
            <p class="essenza-scene-summary">${escapeHtml(scene.summary)}</p>
            <button type="button" class="essenza-btn" data-select-scene="${escapeHtml(scene.id)}">
              Sahnedeki Parfümleri Gör
            </button>
          </article>
        `;
      })
      .join("");
  }

  function renderTray() {
    const trayItems = state.trayIds
      .map((id) => data.fragrances.find((item) => item.id === id))
      .filter(Boolean);

    if (els.trayCountBadge) {
      els.trayCountBadge.textContent = String(trayItems.length);
    }
    if (els.trayExportBox) {
      els.trayExportBox.value = engine.formatTraySummary(trayItems);
    }
    if (!els.trayList) return;

    if (!trayItems.length) {
      els.trayList.innerHTML = `<div class="essenza-empty">Keşif Tepsisi boş. Arşivden denemek istediğiniz parfümleri ekleyebilirsiniz.</div>`;
      return;
    }

    els.trayList.innerHTML = trayItems
      .map(
        (item) => `
          <div class="essenza-tray-row">
            <div>
              <strong>#${item.order} ${escapeHtml(item.name)}</strong>
              <span>${escapeHtml(item.house)} · ${escapeHtml(item.blindBuy)}</span>
            </div>
            <button type="button" class="essenza-btn essenza-btn-ghost" data-remove-tray="${escapeHtml(
              item.id
            )}">Kaldır</button>
          </div>
        `
      )
      .join("");
  }

  function renderAll() {
    renderActiveFilterBar();
    renderArchive();
    renderNotesDictionary();
    renderScenes();
    renderTray();
  }

  function bindEvents() {
    els.tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        if (target) setTab(target);
      });
    });

    if (els.searchInput) {
      els.searchInput.addEventListener("input", (e) => {
        state.filters.search = e.target.value;
        renderArchive();
      });
    }

    if (els.familySelect) {
      els.familySelect.addEventListener("change", (e) => {
        state.filters.family = e.target.value;
        renderActiveFilterBar();
        renderArchive();
      });
    }

    if (els.blindBuySelect) {
      els.blindBuySelect.addEventListener("change", (e) => {
        state.filters.blindBuy = e.target.value;
        renderActiveFilterBar();
        renderArchive();
      });
    }

    if (els.resetFiltersBtn) {
      els.resetFiltersBtn.addEventListener("click", () => {
        state.filters = { search: "", family: "", blindBuy: "", sceneId: null, note: "" };
        if (els.searchInput) els.searchInput.value = "";
        if (els.familySelect) els.familySelect.value = "";
        if (els.blindBuySelect) els.blindBuySelect.value = "";
        renderAll();
      });
    }

    document.addEventListener("click", async (e) => {
      const clearKey = e.target.closest("[data-clear-filter]")?.getAttribute("data-clear-filter");
      if (clearKey) {
        state.filters[clearKey] = clearKey === "sceneId" ? null : "";
        if (clearKey === "family" && els.familySelect) els.familySelect.value = "";
        if (clearKey === "blindBuy" && els.blindBuySelect) els.blindBuySelect.value = "";
        renderAll();
        return;
      }

      const trayId = e.target.closest("[data-toggle-tray]")?.getAttribute("data-toggle-tray");
      if (trayId) {
        const exists = state.trayIds.includes(trayId);
        const next = exists
          ? state.trayIds.filter((id) => id !== trayId)
          : state.trayIds.concat(trayId);
        state.trayIds = engine.saveTrayIds(next);
        renderArchive();
        renderTray();
        return;
      }

      const removeId = e.target.closest("[data-remove-tray]")?.getAttribute("data-remove-tray");
      if (removeId) {
        state.trayIds = engine.saveTrayIds(state.trayIds.filter((id) => id !== removeId));
        renderArchive();
        renderTray();
        return;
      }

      const noteName = e.target.closest("[data-select-note]")?.getAttribute("data-select-note");
      if (noteName) {
        const currentNorm = state.filters.note
          ? engine.normalizeNoteLabel(state.filters.note).toLocaleLowerCase("tr")
          : "";
        const clickedNorm = engine.normalizeNoteLabel(noteName).toLocaleLowerCase("tr");
        state.filters.note = currentNorm === clickedNorm ? "" : noteName;
        setTab("archive");
        return;
      }

      const sceneId = e.target.closest("[data-select-scene]")?.getAttribute("data-select-scene");
      if (sceneId) {
        state.filters.sceneId = state.filters.sceneId === sceneId ? null : sceneId;
        setTab("archive");
      }
    });

    if (els.prevScenePageBtn) {
      els.prevScenePageBtn.addEventListener("click", () => {
        state.scenePage = Math.max(1, state.scenePage - 1);
        renderScenes();
      });
    }

    if (els.nextScenePageBtn) {
      els.nextScenePageBtn.addEventListener("click", () => {
        state.scenePage = Math.min(5, state.scenePage + 1);
        renderScenes();
      });
    }

    if (els.copyTrayBtn) {
      els.copyTrayBtn.addEventListener("click", async () => {
        const trayItems = state.trayIds
          .map((id) => data.fragrances.find((item) => item.id === id))
          .filter(Boolean);
        const res = await engine.copyTraySummary(trayItems, els.trayExportBox);
        if (els.trayStatusMsg) {
          els.trayStatusMsg.textContent =
            res.mode === "clipboard"
              ? "Tepsi özeti panoya kopyalandı."
              : "Özet metin alt kutuda seçildi; kopyalayabilirsiniz.";
        }
      });
    }

    if (els.clearTrayBtn) {
      els.clearTrayBtn.addEventListener("click", () => {
        state.trayIds = engine.saveTrayIds([]);
        if (els.trayStatusMsg) els.trayStatusMsg.textContent = "Keşif Tepsisi temizlendi.";
        renderArchive();
        renderTray();
      });
    }
  }

  populateFamilyDropdown();
  bindEvents();
  setTab("archive");
})();
