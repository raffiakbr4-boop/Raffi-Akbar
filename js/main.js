/**
 * main.js — Logic halaman utama (index.html) & utilitas navigasi bersama
 * Semua konten diambil dari window.PROFILE_DATA & window.LEARNING_SUBJECTS.
 */

(function () {
  "use strict";

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  window.SiteUtils = {
    escapeHtml,
    showToast(message) {
      let toast = document.getElementById("site-toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "site-toast";
        toast.className = "toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
      }
      toast.textContent = message;
      toast.classList.add("show");
      clearTimeout(toast._timer);
      toast._timer = setTimeout(() => {
        toast.classList.remove("show");
      }, 2800);
    }
  };

  // Mobile navigation toggle
  function initNav() {
    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    // Dynamic year & brand text
    const profile = window.PROFILE_DATA;
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    if (profile) {
      document.querySelectorAll("[data-brand-name]").forEach((el) => {
        el.textContent = profile.shortName || profile.name;
      });
      document.querySelectorAll("[data-brand-mark]").forEach((el) => {
        el.textContent = (profile.initials || profile.name || "R").charAt(0).toUpperCase();
      });
      document.querySelectorAll("[data-footer-name]").forEach((el) => {
        el.textContent = profile.name;
      });
      document.querySelectorAll("[data-footer-linkedin]").forEach((el) => {
        el.setAttribute("href", profile.links.linkedin || "#");
      });
      document.querySelectorAll("[data-footer-github]").forEach((el) => {
        if (profile.links.github && !profile.links.github.includes("USERNAME_KAMU")) {
          el.setAttribute("href", profile.links.github);
        } else {
          el.setAttribute("href", profile.links.github || "#");
        }
      });
      document.querySelectorAll("[data-footer-email]").forEach((el) => {
        el.setAttribute("href", profile.links.email || "#");
      });
    }
  }

  // Smooth subtle reveal on scroll
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
  }

  // Render homepage content only on index.html
  function renderHome() {
    const profile = window.PROFILE_DATA;
    const subjects = window.LEARNING_SUBJECTS || [];
    const nameEl = document.getElementById("hero-name");
    if (!nameEl || !profile) return;

    document.title = `${profile.name} — Personal Website`;
    nameEl.textContent = profile.name;

    const roleEl = document.getElementById("hero-role");
    if (roleEl) roleEl.textContent = profile.role;

    const taglineEl = document.getElementById("hero-tagline");
    if (taglineEl) taglineEl.textContent = profile.tagline;

    const linkedinBtn = document.getElementById("hero-linkedin");
    if (linkedinBtn) linkedinBtn.setAttribute("href", profile.links.linkedin || "#");

    const locationCap = document.getElementById("hero-location");
    if (locationCap) locationCap.textContent = profile.location || "Indonesia";

    // Highlights
    const highlightsEl = document.getElementById("highlights-row");
    if (highlightsEl && Array.isArray(profile.highlights)) {
      highlightsEl.innerHTML = profile.highlights
        .map(
          (item) => `
          <div class="highlight-item">
            <div class="highlight-label">${escapeHtml(item.label)}</div>
            <div class="highlight-value">${escapeHtml(item.value)}</div>
            <div class="highlight-note">${escapeHtml(item.note)}</div>
          </div>`
        )
        .join("");
    }

    // About
    const aboutCopyEl = document.getElementById("about-copy");
    if (aboutCopyEl && Array.isArray(profile.aboutParagraphs)) {
      aboutCopyEl.innerHTML = profile.aboutParagraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }

    const aboutMetaEl = document.getElementById("about-meta");
    if (aboutMetaEl) {
      aboutMetaEl.innerHTML = `
        <div class="meta-block">
          <div class="meta-k">Nama</div>
          <div class="meta-v">${escapeHtml(profile.name)}</div>
        </div>
        <div class="meta-block">
          <div class="meta-k">Domisili</div>
          <div class="meta-v">${escapeHtml(profile.location)}</div>
        </div>
        <div class="meta-block">
          <div class="meta-k">Bidang Minat</div>
          <div class="meta-v">${escapeHtml(profile.role)}</div>
        </div>
        <div class="meta-block">
          <div class="meta-k">LinkedIn</div>
          <div class="meta-v">
            <a class="text-link" href="${escapeHtml(profile.links.linkedin)}" target="_blank" rel="noopener noreferrer">
              linkedin.com/in/raffi-akbar-suleman ↗
            </a>
          </div>
        </div>`;
    }

    // Learning Subject preview on homepage
    const previewEl = document.getElementById("learning-preview-grid");
    if (previewEl) {
      previewEl.innerHTML = subjects
        .map(
          (s) => `
          <a class="subject-preview-card" href="learning.html#${encodeURIComponent(s.id)}">
            <span class="subject-num">${escapeHtml(s.number)}</span>
            <div class="subject-preview-body">
              <h3>${escapeHtml(s.title)}</h3>
              <p>${escapeHtml(s.summary)}</p>
            </div>
          </a>`
        )
        .join("");
    }

    // Experience timeline
    const expEl = document.getElementById("experience-list");
    if (expEl && Array.isArray(profile.experience)) {
      expEl.innerHTML = profile.experience
        .map(
          (e) => `
          <div class="timeline-item">
            <div class="timeline-period">${escapeHtml(e.period)}</div>
            <div class="timeline-role">${escapeHtml(e.role)}</div>
            <div class="timeline-org">${escapeHtml(e.organization)}${e.location ? ` · ${escapeHtml(e.location)}` : ""}</div>
            <div class="timeline-desc">${escapeHtml(e.description)}</div>
          </div>`
        )
        .join("");
    }

    // Education timeline
    const eduEl = document.getElementById("education-list");
    if (eduEl && Array.isArray(profile.education)) {
      eduEl.innerHTML = profile.education
        .map(
          (ed) => `
          <div class="timeline-item">
            <div class="timeline-period">${escapeHtml(ed.period)}</div>
            <div class="timeline-role">${escapeHtml(ed.degree)}</div>
            <div class="timeline-org">${escapeHtml(ed.institution)}</div>
            <div class="timeline-desc">${escapeHtml(ed.focus)}</div>
          </div>`
        )
        .join("");
    }

    // Skills
    const skillsEl = document.getElementById("skills-grid");
    if (skillsEl && Array.isArray(profile.skills)) {
      skillsEl.innerHTML = profile.skills
        .map(
          (g) => `
          <div class="skill-group">
            <h3>${escapeHtml(g.group)}</h3>
            <ul class="skill-list">
              ${g.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>`
        )
        .join("");
    }

    // Contact links
    const contactEmail = document.getElementById("contact-email");
    if (contactEmail) {
      contactEmail.setAttribute("href", profile.links.email || "#");
      if (profile.links.emailDisplay) {
        contactEmail.setAttribute("title", profile.links.emailDisplay);
      }
    }
    const contactLinkedin = document.getElementById("contact-linkedin");
    if (contactLinkedin) {
      contactLinkedin.setAttribute("href", profile.links.linkedin || "#");
    }

    const footerNote = document.getElementById("footer-note");
    if (footerNote && profile.footerNote) {
      footerNote.textContent = profile.footerNote;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    renderHome();
    initReveal();
  });
})();
