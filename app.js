/* ==========================================================================
   ESSENZA LAB — ARAYÜZ & ETKİLEŞİM KONTROLCÜSÜ (app.js)
   ========================================================================== */

(() => {
  const hydratedPerfumes = PERFUMES_DB.map(EssenzaEngine.hydratePerfume);

  const state = {
    activeTab: "lab",
    activeMode: "notes",
    selectedNotes: ["cardamom", "vanilla"],
    selectedMood: "",
    selectedSceneId: "",
    referenceQuery: "",
    viewedNoteKeys: ["cardamom", "vanilla"],
    trayIds: [1, 2],
    trayOpen: false,
    openDetailIds: new Set()
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $("#toastBanner");
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function initAmbientParallax() {
    const bg = $("#ambientLogoBg");
    if (!bg) return;
    window.addEventListener(
      "pointermove",
      (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * -14;
        const y = (e.clientY / window.innerHeight - 0.5) * -14;
        bg.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      },
      { passive: true }
    );
  }

  function initTabs() {
    $$(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.tab;
        state.activeTab = tab;
        $$(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
        $$(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tab}`));
      });
    });
  }

  function initModes() {
    $$(".mode-chip[data-mode]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const mode = chip.dataset.mode;
        state.activeMode = mode;
        $$(".mode-chip[data-mode]").forEach((c) => c.classList.toggle("active", c.dataset.mode === mode));
        $$(".mode-view").forEach((v) => v.classList.toggle("active", v.id === `mode-${mode}`));
      });
    });

    $("#surpriseBtn").addEventListener("click", () => {
      const randomScene = CHARACTER_SCENES[Math.floor(Math.random() * CHARACTER_SCENES.length)];
      state.activeMode = "notes";
      state.selectedSceneId = randomScene.id;
      state.selectedNotes = [...randomScene.notes];
      state.viewedNoteKeys.push(...randomScene.notes);
      syncNoteUI();
      triggerAnalysisAnimationAndRender();
      showToast(`Sahne seçildi: ${randomScene.title}`);
    });

    $("#clearNotesBtn").addEventListener("click", () => {
      state.selectedNotes = [];
      state.selectedSceneId = "";
      syncNoteUI();
    });

    $("#referenceInput").addEventListener("input", (e) => {
      state.referenceQuery = e.target.value;
    });

    $("#analyzeBtn").addEventListener("click", () => {
      triggerAnalysisAnimationAndRender();
    });
  }

  function renderOrbitNodes() {
    const container = $("#orbitNodes");
    const keys = EssenzaEngine.NOTE_KEYS.slice(0, 12);
    const radius = Math.min(138, ($("#orbitStage")?.clientWidth || 320) * 0.4);

    container.innerHTML = keys
      .map((key, idx) => {
        const meta = EssenzaEngine.getNoteMeta(key);
        const angle = (idx / keys.length) * Math.PI * 2 - Math.PI / 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const isSel = state.selectedNotes.includes(key);
        return `<button class="orbit-node-btn ${isSel ? "selected" : ""}" data-note="${key}" style="transform: translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0);" title="${meta.label}">${meta.badge}</button>`;
      })
      .join("");

    $$(".orbit-node-btn").forEach((btn) => {
      btn.addEventListener("click", () => toggleNoteSelection(btn.dataset.note));
    });
  }

  function renderNoteChipsAndSelectors() {
    const grid = $("#noteSelectorGrid");
    grid.innerHTML = EssenzaEngine.NOTE_KEYS.map((key) => {
      const meta = EssenzaEngine.getNoteMeta(key);
      const active = state.selectedNotes.includes(key);
      return `<button class="note-chip ${active ? "active" : ""}" data-note="${key}">${meta.label}</button>`;
    }).join("");

    $$("#noteSelectorGrid .note-chip").forEach((chip) => {
      chip.addEventListener("click", () => toggleNoteSelection(chip.dataset.note));
    });

    const optionsHtml =
      `<option value="">Seçilmedi</option>` +
      EssenzaEngine.NOTE_KEYS.map((k) => `<option value="${k}">${EssenzaEngine.getNoteMeta(k).label}</option>`).join("");

    $("#pyramidTop").innerHTML = optionsHtml;
    $("#pyramidMid").innerHTML = optionsHtml;
    $("#pyramidBase").innerHTML = optionsHtml;

    const refs = ["Angels' Share", "Althaïr", "Imagination", "God of Fire", "Ganymede", "Naxos", "Blonde Amber", "Babycat"];
    $("#quickRefTags").innerHTML = refs
      .map((r) => `<button class="note-chip ref-quick" data-ref="${r}">${r}</button>`)
      .join("");

    $$(".ref-quick").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("#referenceInput").value = btn.dataset.ref;
        state.referenceQuery = btn.dataset.ref;
        triggerAnalysisAnimationAndRender();
      });
    });

    $("#moodGrid").innerHTML = Object.entries(EssenzaEngine.MOOD_PRESETS)
      .map(
        ([key, m]) =>
          `<button class="mood-card-btn ${state.selectedMood === key ? "active" : ""}" data-mood="${key}">
            <strong>${m.label}</strong>
            <small>${m.subtitle}</small>
          </button>`
      )
      .join("");

    $$(".mood-card-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedMood = btn.dataset.mood;
        $$(".mood-card-btn").forEach((b) => b.classList.toggle("active", b.dataset.mood === state.selectedMood));
        triggerAnalysisAnimationAndRender();
      });
    });
  }

  function toggleNoteSelection(key) {
    const norm = EssenzaEngine.normalizeKey(key);
    const idx = state.selectedNotes.indexOf(norm);
    if (idx >= 0) {
      state.selectedNotes.splice(idx, 1);
    } else {
      if (state.selectedNotes.length >= 3) {
        state.selectedNotes.shift();
      }
      state.selectedNotes.push(norm);
      state.viewedNoteKeys.push(norm);
    }
    state.selectedSceneId = "";
    $("#orbitStage").classList.add("active-pulse");
    setTimeout(() => $("#orbitStage").classList.remove("active-pulse"), 450);
    syncNoteUI();
  }

  function syncNoteUI() {
    $("#centerCountLabel").textContent = `${state.selectedNotes.length} Nota Seçili`;
    $("#selectedNotesStrip").innerHTML = state.selectedNotes
      .map((k) => `<span class="selected-pill">${EssenzaEngine.getNoteMeta(k).label}</span>`)
      .join("");

    $$(".orbit-node-btn").forEach((b) => b.classList.toggle("selected", state.selectedNotes.includes(b.dataset.note)));
    $$("#noteSelectorGrid .note-chip").forEach((c) => c.classList.toggle("active", state.selectedNotes.includes(c.dataset.note)));
    renderTray();
  }

  function triggerAnalysisAnimationAndRender() {
    const stage = $("#orbitStage");
    stage.classList.add("converging");
    setTimeout(() => {
      stage.classList.remove("converging");
      runAndRenderResults();
    }, 340);
  }

  function buildPerfumeCardHTML(entry, index = 0, showRole = true) {
    const p = entry.perfume || entry;
    const roleTitle = entry.roleTitle || "Klon Seçkisi";
    const roleTag = entry.roleTag || p.accords[0];
    const story = entry.story || EssenzaEngine.buildDynamicStory(p, state.selectedNotes);
    const twin = entry.twin || EssenzaEngine.findTwinPerfume(p, hydratedPerfumes);
    const layering = entry.layering || EssenzaEngine.findLayeringPartner(p, hydratedPerfumes);
    const imgSrc = EssenzaEngine.getPerfumeImage(p);
    const isOpen = state.openDetailIds.has(p.id);
    const inTray = state.trayIds.includes(p.id);

    const allNoteTags = [...p.notes.top, ...p.notes.mid, ...p.notes.base]
      .slice(0, 6)
      .map((nk) => {
        const meta = EssenzaEngine.getNoteMeta(nk);
        const layer = EssenzaEngine.getNoteLayerInPerfume(p, nk);
        const isMatched = state.selectedNotes.includes(nk);
        return `<span class="note-tag ${isMatched ? "highlighted-note" : ""}">${meta.label} · ${layer}</span>`;
      })
      .join("");

    const evolutionHtml = p.evolution
      .map(
        (ev) => `<div class="evolution-step">
          <strong>${ev.stage} (${ev.phase}):</strong> ${ev.notesText} — <span>${ev.summary}</span>
        </div>`
      )
      .join("");

    const radarHtml = `
      <div class="radar-mini-grid">
        <div class="radar-axis-box"><span class="radar-axis-val">${p.radar.sweetness}</span>Tatlılık</div>
        <div class="radar-axis-box"><span class="radar-axis-val">${p.radar.freshness}</span>Ferahlık</div>
        <div class="radar-axis-box"><span class="radar-axis-val">${p.radar.spice}</span>Baharat</div>
        <div class="radar-axis-box"><span class="radar-axis-val">${p.radar.woody}</span>Odunsuluk</div>
        <div class="radar-axis-box"><span class="radar-axis-val">${p.radar.projection}</span>Yayılım</div>
      </div>`;

    const layeringHtml = layering
      ? `<div class="layering-box"><strong>Katmanlama Önerisi (${layering.partner.brand} ${layering.partner.name}):</strong> ${layering.tip}</div>`
      : "";

    return `
      <article class="perfume-card" style="animation-delay:${index * 0.09}s;">
        <div class="role-badge-row">
          ${showRole ? `<span class="role-pill">${roleTitle} • ${roleTag}</span>` : `<span class="role-pill">${p.accords[0]}</span>`}
          <span class="risk-pill">${p.buyProfile.riskBadge}</span>
        </div>

        <div class="card-top-media">
          <div class="bottle-frame">
            <img src="${imgSrc}" alt="${p.brand} ${p.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <div class="bottle-mini-fallback" style="display:none;">
              <strong>${p.brand.slice(0, 8)}</strong>
              <span>${p.name}</span>
            </div>
          </div>
          <div>
            <div class="perfume-brand">${p.brand}</div>
            <div class="perfume-name">${p.name}</div>
            <div class="inspired-line">İlham: ${p.inspiredBy}</div>
          </div>
        </div>

        <div class="setting-line">${p.buyProfile.settingNote}</div>
        <div class="matched-notes-row">${allNoteTags}</div>

        <div class="metrics-mini">
          <div>
            <span>Kalıcılık: <strong>${p.longevity}/10</strong></span>
            <div class="metric-bar-bg"><div class="metric-bar-fill" style="width:${p.longevity * 10}%"></div></div>
          </div>
          <div>
            <span>Yayılım: <strong>${p.sillage}/10</strong></span>
            <div class="metric-bar-bg"><div class="metric-bar-fill" style="width:${p.sillage * 10}%"></div></div>
          </div>
        </div>

        <div class="card-actions">
          <button class="ghost-btn detail-toggle-btn" data-id="${p.id}">${isOpen ? "Detayı Kapat" : "Evrim & Profil"}</button>
          <button class="ghost-btn compare-btn" data-id="${p.id}" data-twin="${twin ? twin.id : ""}">Benzer Ama Farklı</button>
          <button class="accent-btn tray-add-btn" data-id="${p.id}">${inTray ? "Tepside ✓" : "Tepsiye Ekle"}</button>
        </div>

        <div class="card-detail-drawer ${isOpen ? "open" : ""}" id="detail-${p.id}">
          <p class="detail-story">${story}</p>
          <div class="evolution-list">${evolutionHtml}</div>
          ${radarHtml}
          ${layeringHtml}
        </div>
      </article>
    `;
  }

  function bindCardEvents(containerEl) {
    containerEl.querySelectorAll(".detail-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.id);
        if (state.openDetailIds.has(id)) state.openDetailIds.delete(id);
        else state.openDetailIds.add(id);
        runAndRenderResults();
        renderCatalog();
      });
    });

    containerEl.querySelectorAll(".compare-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const basePerfume = hydratedPerfumes.find((p) => p.id === Number(btn.dataset.id));
        const twinPerfume = hydratedPerfumes.find((p) => p.id === Number(btn.dataset.twin)) || EssenzaEngine.findTwinPerfume(basePerfume, hydratedPerfumes);
        openCompareModal(basePerfume, twinPerfume);
      });
    });

    containerEl.querySelectorAll(".tray-add-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.id);
        if (state.trayIds.includes(id)) {
          state.trayIds = state.trayIds.filter((item) => item !== id);
          showToast("Keşif tepsisinden çıkarıldı.");
        } else {
          if (state.trayIds.length >= 5) state.trayIds.shift();
          state.trayIds.push(id);
          showToast("Essenza Keşif Tepsisi'ne eklendi.");
        }
        renderTray();
        runAndRenderResults();
        renderCatalog();
      });
    });
  }

  function runAndRenderResults() {
    const pyramid =
      state.activeMode === "pyramid"
        ? { top: $("#pyramidTop").value, mid: $("#pyramidMid").value, base: $("#pyramidBase").value }
        : null;

    const roles = EssenzaEngine.resolveThreeRoles(hydratedPerfumes, {
      notes: state.activeMode === "notes" ? state.selectedNotes : [],
      mood: state.activeMode === "mood" ? state.selectedMood : "",
      sceneId: state.selectedSceneId,
      referenceQuery: state.activeMode === "reference" ? state.referenceQuery : "",
      pyramid
    });

    const grid = $("#rolesGrid");
    grid.innerHTML = roles.map((r, i) => buildPerfumeCardHTML(r, i, true)).join("");
    bindCardEvents(grid);
  }

  function openCompareModal(p1, p2) {
    if (!p1 || !p2) return;
    const summaryText = p1.comparisonNote || `${p1.name} ve ${p2.name} aynı koku ailesinde farklı denge ve yoğunluk sunar.`;

    $("#compareBody").innerHTML = `
      <p class="panel-desc"><strong>Tek Cümlelik Fark:</strong> ${summaryText}</p>
      <div class="compare-pair-grid">
        <div class="compare-col">
          <div class="perfume-brand">${p1.brand}</div>
          <h4>${p1.name}</h4>
          <p class="inspired-line">İlham: ${p1.inspiredBy}</p>
          <p class="setting-line">Kalıcılık ${p1.longevity}/10 • Yayılım ${p1.sillage}/10</p>
          <p class="detail-story">Akorlar: ${p1.accords.join(", ")}</p>
          <button class="accent-btn tray-add-btn" data-id="${p1.id}">${state.trayIds.includes(p1.id) ? "Tepside ✓" : "Tepsiye Ekle"}</button>
        </div>
        <div class="compare-col">
          <div class="perfume-brand">${p2.brand}</div>
          <h4>${p2.name}</h4>
          <p class="inspired-line">İlham: ${p2.inspiredBy}</p>
          <p class="setting-line">Kalıcılık ${p2.longevity}/10 • Yayılım ${p2.sillage}/10</p>
          <p class="detail-story">Akorlar: ${p2.accords.join(", ")}</p>
          <button class="accent-btn tray-add-btn" data-id="${p2.id}">${state.trayIds.includes(p2.id) ? "Tepside ✓" : "Tepsiye Ekle"}</button>
        </div>
      </div>
    `;

    $("#compareBody").querySelectorAll(".tray-add-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const id = Number(b.dataset.id);
        if (!state.trayIds.includes(id)) state.trayIds.push(id);
        renderTray();
        showToast("Tepsiye eklendi.");
      });
    });

    $("#compareModal").classList.add("open");
  }

  function renderScenes() {
    $("#scenesGrid").innerHTML = CHARACTER_SCENES.map(
      (sc) => `
        <article class="scene-card">
          <h3>${sc.title}</h3>
          <p>${sc.atmosphere}</p>
          <div class="matched-notes-row">
            ${sc.notes.map((n) => `<span class="note-tag">${EssenzaEngine.getNoteMeta(n).label}</span>`).join("")}
          </div>
          <button class="primary-cta scene-launch-btn" data-scene="${sc.id}">Sahnenin Klonlarını Göster</button>
        </article>
      `
    ).join("");

    $$(".scene-launch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sc = CHARACTER_SCENES.find((item) => item.id === btn.dataset.scene);
        if (!sc) return;
        state.activeTab = "lab";
        state.activeMode = "notes";
        state.selectedSceneId = sc.id;
        state.selectedNotes = [...sc.notes];
        state.viewedNoteKeys.push(...sc.notes);

        $$(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === "lab"));
        $$(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "tab-lab"));
        syncNoteUI();
        triggerAnalysisAnimationAndRender();
      });
    });
  }

  function renderDictionary(filterText = "") {
    const q = filterText.trim().toLowerCase();
    const list = Object.values(NOTE_DICTIONARY).filter(
      (n) => !q || n.label.toLowerCase().includes(q) || n.category.toLowerCase().includes(q) || n.physicalForm.toLowerCase().includes(q)
    );

    $("#dictionaryGrid").innerHTML = list
      .map(
        (n) => `
          <article class="dict-card">
            <div class="role-badge-row">
              <span class="role-pill">${n.category}</span>
              <span class="risk-pill">${n.buyRisk}</span>
            </div>
            <h3>${n.label}</h3>
            <p><strong>Form:</strong> ${n.physicalForm}</p>
            <p>${n.behavior}</p>
            <button class="ghost-btn send-to-lab-btn" data-note="${n.key}">Bu Notayı Laboratuvara Gönder</button>
          </article>
        `
      )
      .join("");

    $$(".send-to-lab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.note;
        state.activeTab = "lab";
        state.activeMode = "notes";
        if (!state.selectedNotes.includes(k)) {
          if (state.selectedNotes.length >= 3) state.selectedNotes.shift();
          state.selectedNotes.push(k);
        }
        state.viewedNoteKeys.push(k);
        $$(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === "lab"));
        $$(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "tab-lab"));
        syncNoteUI();
        triggerAnalysisAnimationAndRender();
      });
    });
  }

  function renderCatalog() {
    const q = ($("#catalogSearchInput")?.value || "").trim().toLowerCase();
    const vibe = $("#vibeFilterSelect")?.value || "all";

    const filtered = hydratedPerfumes.filter((p) => {
      const vibeOk = vibe === "all" || p.vibe === vibe;
      const textOk =
        !q ||
        `${p.brand} ${p.name} ${p.inspiredBy} ${p.accords.join(" ")}`.toLowerCase().includes(q);
      return vibeOk && textOk;
    });

    const grid = $("#catalogGrid");
    grid.innerHTML = filtered.map((p, idx) => buildPerfumeCardHTML({ perfume: p }, idx, false)).join("");
    bindCardEvents(grid);
  }

  function renderTray() {
    const trayPerfumes = hydratedPerfumes.filter((p) => state.trayIds.includes(p.id));
    const styleSummary = EssenzaEngine.buildStyleSummary(state.viewedNoteKeys, trayPerfumes);
    const recipeText = EssenzaEngine.buildInstagramRecipe(trayPerfumes, styleSummary);

    $("#trayCountBadge").textContent = `${trayPerfumes.length} Şişe`;
    $("#trayStyleSummary").textContent = styleSummary;
    $("#recipeText").textContent = recipeText;

    $("#trayItems").innerHTML = trayPerfumes.length
      ? trayPerfumes
          .map(
            (p) => `<span class="tray-chip">
              <strong>${p.brand} ${p.name}</strong>
              <button class="link-btn remove-tray-btn" data-id="${p.id}">✕</button>
            </span>`
          )
          .join("")
      : `<span class="section-sub">Tepsine parfüm ekleyerek hazır @parfumessenzaa reçetesi oluşturabilirsin.</span>`;

    $$(".remove-tray-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = Number(btn.dataset.id);
        state.trayIds = state.trayIds.filter((x) => x !== id);
        renderTray();
      });
    });

    if (trayPerfumes.length >= 2) {
      const layer = EssenzaEngine.findLayeringPartner(trayPerfumes[0], hydratedPerfumes);
      $("#trayLayeringBox").innerHTML = layer
        ? `<div class="layering-box"><strong>İkili Katmanlama İpucu:</strong> ${layer.tip}</div>`
        : "";
    } else {
      $("#trayLayeringBox").innerHTML = "";
    }
  }

  function initTrayAndModal() {
    $("#trayToggleBtn").addEventListener("click", () => {
      state.trayOpen = !state.trayOpen;
      $("#trayDrawer").classList.toggle("open", state.trayOpen);
      $("#trayExpandLabel").textContent = state.trayOpen ? "Kapat ↓" : "Keşif Tepsisi ↑";
    });

    $("#copyRecipeBtn").addEventListener("click", async () => {
      const txt = $("#recipeText").textContent;
      try {
        await navigator.clipboard.writeText(txt);
        showToast("Koku reçetesi panoya kopyalandı.");
      } catch {
        showToast("Reçete hazır; metni seçip kopyalayabilirsin.");
      }
    });

    $("#instagramLinkBtn").addEventListener("click", async () => {
      const txt = $("#recipeText").textContent;
      try {
        await navigator.clipboard.writeText(txt);
        showToast("Reçete kopyalandı, @parfumessenzaa açılıyor...");
      } catch {
        // sessiz devam
      }
    });

    $("#closeCompareModal").addEventListener("click", () => $("#compareModal").classList.remove("open"));
    $("#compareModal").addEventListener("click", (e) => {
      if (e.target.id === "compareModal") $("#compareModal").classList.remove("open");
    });

    $("#dictSearchInput").addEventListener("input", (e) => renderDictionary(e.target.value));
    $("#catalogSearchInput").addEventListener("input", renderCatalog);
    $("#vibeFilterSelect").addEventListener("change", renderCatalog);
  }

  // Başlat
  initAmbientParallax();
  initTabs();
  initModes();
  initTrayAndModal();
  renderOrbitNodes();
  renderNoteChipsAndSelectors();
  syncNoteUI();
  runAndRenderResults();
  renderScenes();
  renderDictionary();
  renderCatalog();
  renderTray();
})();
