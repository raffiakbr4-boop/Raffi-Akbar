/**
 * learning.js — Logic halaman Learning Subject (learning.html)
 * Fitur:
 * - Render 8 topik dari data/subjects.js
 * - Filter kategori & pencarian kata kunci
 * - Drawer detail membaca (ringkasan, topik kunci, framework, studi kasus, referensi)
 * - Catatan pribadi & status tersimpan lokal di browser (localStorage)
 * - Ekspor file subjects.js terbaru untuk langsung di-commit ke GitHub
 */

(function () {
  "use strict";

  const STORAGE_KEY = "raffi_learning_overrides_v1";
  const { escapeHtml, showToast } = window.SiteUtils;

  const baseSubjects = Array.isArray(window.LEARNING_SUBJECTS)
    ? window.LEARNING_SUBJECTS
    : [];

  let activeCategory = "Semua";
  let searchQuery = "";
  let currentSubjectId = null;

  function loadOverrides() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveOverrides(overrides) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore quota/storage errors silently
    }
  }

  function getMergedSubjects() {
    const overrides = loadOverrides();
    return baseSubjects.map((subject) => {
      const ov = overrides[subject.id];
      if (!ov) return { ...subject };
      return {
        ...subject,
        notes: typeof ov.notes === "string" ? ov.notes : subject.notes,
        status: typeof ov.status === "string" ? ov.status : subject.status
      };
    });
  }

  function getCategories(subjects) {
    const unique = Array.from(new Set(subjects.map((s) => s.category)));
    return ["Semua", ...unique];
  }

  function statusClass(status) {
    if (status === "Dipahami") return "subject-status done";
    return "subject-status";
  }

  function renderFilters(subjects) {
    const row = document.getElementById("filter-row");
    if (!row) return;
    const categories = getCategories(subjects);

    row.innerHTML =
      categories
        .map(
          (cat) => `
          <button
            type="button"
            class="filter-chip ${cat === activeCategory ? "active" : ""}"
            data-category="${escapeHtml(cat)}"
          >
            ${escapeHtml(cat)}
          </button>`
        )
        .join("") +
      `<span class="subject-count" id="subject-count"></span>`;

    row.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category") || "Semua";
        renderFilters(getMergedSubjects());
        renderGrid();
      });
    });
  }

  function getFilteredSubjects() {
    const q = searchQuery.trim().toLowerCase();
    return getMergedSubjects().filter((s) => {
      const matchCat = activeCategory === "Semua" || s.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const haystack = [
        s.title,
        s.englishSubtitle,
        s.category,
        s.summary,
        ...(s.keyTopics || []),
        ...(s.frameworks || []),
        s.notes || ""
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderGrid() {
    const grid = document.getElementById("subjects-grid");
    const countEl = document.getElementById("subject-count");
    if (!grid) return;

    const all = getMergedSubjects();
    const filtered = getFilteredSubjects();

    if (countEl) {
      countEl.textContent = `${filtered.length} dari ${all.length} subjek`;
    }

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>Tidak ada subjek yang cocok dengan pencarian "<strong>${escapeHtml(searchQuery)}</strong>".</p>
        </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (s) => `
        <button type="button" class="subject-card" data-subject-id="${escapeHtml(s.id)}">
          <div class="subject-card-top">
            <span class="subject-index">${escapeHtml(s.number)} / ${escapeHtml(s.category)}</span>
            <span class="${statusClass(s.status)}">${escapeHtml(s.status)}</span>
          </div>
          <h2 class="subject-card-title">${escapeHtml(s.title)}</h2>
          <div class="subject-card-en">${escapeHtml(s.englishSubtitle)}</div>
          <p class="subject-card-summary">${escapeHtml(s.summary)}</p>
          <div class="subject-card-footer">
            <span>${(s.keyTopics || []).length} topik kunci · ${(s.frameworks || []).length} kerangka</span>
            <span class="subject-card-cta">Buka catatan →</span>
          </div>
        </button>`
      )
      .join("");

    grid.querySelectorAll(".subject-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-subject-id");
        if (id) openDrawer(id);
      });
    });
  }

  function openDrawer(id) {
    const subjects = getMergedSubjects();
    const idx = subjects.findIndex((s) => s.id === id);
    if (idx === -1) return;

    const s = subjects[idx];
    currentSubjectId = id;

    const drawer = document.getElementById("subject-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const body = document.getElementById("drawer-body");
    const meta = document.getElementById("drawer-meta");
    const prevBtn = document.getElementById("drawer-prev");
    const nextBtn = document.getElementById("drawer-next");

    if (meta) {
      meta.textContent = `${s.number} · ${s.category}`;
    }

    if (body) {
      body.innerHTML = `
        <h2 class="drawer-title">${escapeHtml(s.title)}</h2>
        <div class="drawer-en">${escapeHtml(s.englishSubtitle)}</div>
        <p class="drawer-summary">${escapeHtml(s.summary)}</p>

        <div class="drawer-section">
          <h3>Topik Kunci</h3>
          <ul class="clean-list">
            ${(s.keyTopics || []).map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
          </ul>
        </div>

        <div class="drawer-section">
          <h3>Kerangka & Model Utama</h3>
          <div class="framework-tags">
            ${(s.frameworks || []).map((f) => `<span class="framework-tag">${escapeHtml(f)}</span>`).join("")}
          </div>
        </div>

        <div class="drawer-section">
          <h3>Refleksi Studi Kasus</h3>
          <div class="case-box">${escapeHtml(s.casePrompt)}</div>
        </div>

        <div class="drawer-section">
          <h3>Catatan Pribadi (Tersimpan Lokal)</h3>
          <textarea id="drawer-notes" class="notes-textarea" placeholder="Tulis rangkuman, poin penting, atau tautan tugas kamu di sini...">${escapeHtml(s.notes || "")}</textarea>
          <div class="notes-controls">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <label for="drawer-status" class="sr-only">Status belajar</label>
              <select id="drawer-status" class="status-select">
                <option value="Sedang Dipelajari" ${s.status === "Sedang Dipelajari" ? "selected" : ""}>Sedang Dipelajari</option>
                <option value="Dipahami" ${s.status === "Dipahami" ? "selected" : ""}>Dipahami</option>
                <option value="Arsip Catatan" ${s.status === "Arsip Catatan" ? "selected" : ""}>Arsip Catatan</option>
              </select>
              <button type="button" id="save-note-btn" class="btn btn-primary btn-sm">Simpan Catatan</button>
            </div>
            <span class="save-hint">Klik "Ekspor subjects.js" untuk simpan ke GitHub</span>
          </div>
        </div>

        <div class="drawer-section">
          <h3>Referensi Bacaan</h3>
          <ul class="clean-list">
            ${(s.references || []).map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
          </ul>
        </div>
      `;

      body.scrollTop = 0;

      const saveBtn = document.getElementById("save-note-btn");
      if (saveBtn) {
        saveBtn.addEventListener("click", () => {
          const notesEl = document.getElementById("drawer-notes");
          const statusEl = document.getElementById("drawer-status");
          const overrides = loadOverrides();
          overrides[s.id] = {
            notes: notesEl ? notesEl.value : s.notes,
            status: statusEl ? statusEl.value : s.status
          };
          saveOverrides(overrides);
          renderGrid();
          showToast("Catatan & status tersimpan di browser.");
        });
      }
    }

    // Prev / Next subject buttons
    if (prevBtn) {
      const prev = subjects[(idx - 1 + subjects.length) % subjects.length];
      prevBtn.onclick = () => openDrawer(prev.id);
      prevBtn.textContent = `← ${prev.number}`;
    }
    if (nextBtn) {
      const next = subjects[(idx + 1) % subjects.length];
      nextBtn.onclick = () => openDrawer(next.id);
      nextBtn.textContent = `${next.number} →`;
    }

    drawer.classList.add("open");
    backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (window.location.hash !== `#${id}`) {
      history.replaceState(null, "", `#${encodeURIComponent(id)}`);
    }
  }

  function closeDrawer() {
    const drawer = document.getElementById("subject-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    if (!drawer || !backdrop) return;
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    currentSubjectId = null;
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function exportSubjectsFile() {
    const merged = getMergedSubjects();
    const content = `/**
 * ============================================================
 * DATA LEARNING SUBJECT — 8 TOPIK PEMBELAJARAN
 * ============================================================
 * Diekspor dari halaman learning.html.
 * Ganti isi file data/subjects.js di repositori GitHub kamu
 * dengan file ini, lalu commit perubahan.
 */

window.LEARNING_SUBJECTS = ${JSON.stringify(merged, null, 2)};
`;
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "subjects.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("File subjects.js berhasil diunduh.");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("subjects-grid");
    if (!grid) return;

    renderFilters(getMergedSubjects());
    renderGrid();

    const searchInput = document.getElementById("subject-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value || "";
        renderGrid();
      });
    }

    const closeBtn = document.getElementById("drawer-close");
    const backdrop = document.getElementById("drawer-backdrop");
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    const exportBtn = document.getElementById("export-subjects-btn");
    if (exportBtn) exportBtn.addEventListener("click", exportSubjectsFile);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && currentSubjectId) {
        closeDrawer();
      }
    });

    // Auto-open drawer if URL has hash matching a subject ID
    const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (hashId && baseSubjects.some((s) => s.id === hashId)) {
      openDrawer(hashId);
    }
  });
})();
