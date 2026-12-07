(function () {
  "use strict";

  const cfg = window.LANDING_CONFIG;
  if (!cfg) return;

  const DEMO_STORAGE_KEY = "landing_page_demo_submissions_v1";

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function extractYouTubeId(urlOrId) {
    if (!urlOrId) return "";
    const trimmed = urlOrId.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const match = trimmed.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : "";
  }

  function getInitials(name) {
    const parts = String(name || "")
      .replace(/\(.*?\)/g, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function checkIconSvg() {
    return `
      <span class="check-icon" aria-hidden="true">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </span>
    `;
  }

  function applyTheme() {
    const t = cfg.theme || {};
    const root = document.documentElement.style;
    if (t.primaryRed) root.setProperty("--primary-red", t.primaryRed);
    if (t.ctaRed) root.setProperty("--cta-red", t.ctaRed);
    if (t.ctaYellow) root.setProperty("--cta-yellow", t.ctaYellow);
    if (t.ctaGreen) root.setProperty("--cta-green", t.ctaGreen);
    if (t.ctaCyan) root.setProperty("--cta-cyan", t.ctaCyan);
    if (t.heroBannerStart) root.setProperty("--hero-start", t.heroBannerStart);
    if (t.heroBannerEnd) root.setProperty("--hero-end", t.heroBannerEnd);
    if (t.formBgGray) root.setProperty("--form-bg-gray", t.formBgGray);
  }

  function renderPage() {
    document.title = cfg.brand.pageTitle || document.title;

    // 1. HERO
    document.getElementById("hero-headline").textContent = cfg.hero.headline;

    const bannerWrap = document.getElementById("hero-banner-wrap");
    if (cfg.hero.bannerImageUrl) {
      bannerWrap.innerHTML = `<img src="${escapeHtml(cfg.hero.bannerImageUrl)}" alt="${escapeHtml(
        cfg.hero.bannerTitle
      )}" class="hero-banner-img" />`;
    } else {
      const citiesHtml = (cfg.hero.bannerCities || [])
        .map((c) => `<span class="city-chip">${escapeHtml(c)}</span>`)
        .join("");

      bannerWrap.innerHTML = `
        <div class="hero-banner-generated">
          <div class="container-wide banner-grid">
            <div>
              <span class="banner-sublabel">${escapeHtml(cfg.hero.bannerSubLabel)}</span>
              <h2 class="banner-title">${escapeHtml(cfg.hero.bannerTitle)}</h2>
              <span class="banner-tagline">${escapeHtml(cfg.brand.tagline)}</span>
              <div class="banner-cities">${citiesHtml}</div>
            </div>
            <div class="banner-right-card">
              <div class="age-circle">${escapeHtml(cfg.brand.ageBadge)}</div>
              <div class="banner-wa-box">
                <span class="banner-wa-label">Informasi &amp; Pendaftaran</span>
                <span class="banner-wa-number">${escapeHtml(cfg.brand.whatsappDisplay)}</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    document.getElementById("intro-heading").textContent = cfg.hero.introHeading;

    const logoCard = document.getElementById("brand-logo-card");
    if (cfg.brand.logoUrl) {
      logoCard.innerHTML = `<img src="${escapeHtml(cfg.brand.logoUrl)}" alt="${escapeHtml(
        cfg.brand.name
      )}" class="brand-logo-img" />`;
    } else {
      logoCard.innerHTML = `
        <div class="brand-logo-badge">${escapeHtml(getInitials(cfg.brand.name))}</div>
        <p class="brand-logo-name">${escapeHtml(cfg.brand.name)}</p>
        <p class="brand-logo-sub">${escapeHtml(cfg.brand.shortName)}</p>
      `;
    }

    document.getElementById("intro-paragraphs").innerHTML = (cfg.hero.introParagraphs || [])
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    document.getElementById("session-box").innerHTML = `
      <strong>${escapeHtml(cfg.hero.sessionInfoTitle)}</strong>
      <span>${escapeHtml(cfg.hero.sessionInfoDetail)}</span>
    `;
    document.getElementById("cta-hero-text").textContent = cfg.hero.ctaText;

    // 2. VIDEO & WHY
    const videoWrapper = document.getElementById("video-wrapper");
    const ytId = extractYouTubeId(cfg.videoSection.youtubeUrlOrId);
    if (cfg.videoSection.showVideo && ytId) {
      videoWrapper.style.display = "block";
      videoWrapper.innerHTML = `
        <iframe
          src="https://www.youtube.com/embed/${escapeHtml(ytId)}"
          title="Video Profil Program"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      `;
    } else {
      videoWrapper.style.display = "none";
    }

    document.getElementById("why-heading").textContent = cfg.videoSection.heading;
    document.getElementById("why-paragraphs").innerHTML = (cfg.videoSection.paragraphs || [])
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    const posterCard = document.getElementById("poster-card");
    if (cfg.videoSection.posterImageUrl) {
      posterCard.innerHTML = `<img src="${escapeHtml(
        cfg.videoSection.posterImageUrl
      )}" alt="Poster Program" />`;
    } else {
      posterCard.innerHTML = `
        <div class="poster-generated">
          <h3>${escapeHtml(cfg.videoSection.posterCaptionTitle)}</h3>
          <p>${escapeHtml(cfg.videoSection.posterCaptionSubtitle)}</p>
        </div>
      `;
    }
    document.getElementById("cta-why-text").textContent = cfg.videoSection.ctaText;

    // 3. SKILLS
    document.getElementById("skills-heading").textContent = cfg.skillsSection.heading;
    const galleryGrid = document.getElementById("gallery-grid");
    const galleryImgs = cfg.skillsSection.galleryImages || [];
    galleryGrid.innerHTML = [0, 1]
      .map((idx) => {
        const src = galleryImgs[idx];
        if (src) {
          return `<div class="gallery-card"><img src="${escapeHtml(src)}" alt="Dokumentasi Kelas ${
            idx + 1
          }" /></div>`;
        }
        const label =
          idx === 0
            ? "Foto Kegiatan Kelas 1 (taruh file di assets/ & isi di config.js)"
            : "Foto Kegiatan Kelas 2 (taruh file di assets/ & isi di config.js)";
        return `
          <div class="gallery-card">
            <div class="gallery-placeholder">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="1.8" style="margin-bottom:8px;">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
              <span>${escapeHtml(label)}</span>
            </div>
          </div>
        `;
      })
      .join("");

    document.getElementById("skills-list").innerHTML = (cfg.skillsSection.items || [])
      .map(
        (item) => `
          <div class="skill-item">
            ${checkIconSvg()}
            <div>
              <span class="skill-pill" style="background-color: ${escapeHtml(
                item.color || "#ae0001"
              )};">${escapeHtml(item.title)}</span>
              <p class="skill-desc">${escapeHtml(item.description)}</p>
            </div>
          </div>
        `
      )
      .join("");
    document.getElementById("cta-skills-text").textContent = cfg.skillsSection.ctaText;

    // 4. BENEFITS
    document.getElementById("benefits-heading").textContent = cfg.benefitsSection.heading;
    document.getElementById("benefits-strip").innerHTML = `
      <h3>${escapeHtml(cfg.benefitsSection.bannerTagline)}</h3>
      <p>${escapeHtml(cfg.benefitsSection.bannerSubtext)}</p>
    `;
    document.getElementById("benefits-list").innerHTML = (cfg.benefitsSection.items || [])
      .map(
        (item) => `
          <div class="benefit-item">
            ${checkIconSvg()}
            <div>
              <p class="benefit-title">${escapeHtml(item.title)}</p>
              <p class="benefit-detail">${escapeHtml(item.detail)}</p>
            </div>
          </div>
        `
      )
      .join("");

    // 5. TESTIMONIALS
    document.getElementById("testimonials-heading").textContent = cfg.testimonialsSection.heading;
    document.getElementById("testimonials-list").innerHTML = (cfg.testimonialsSection.items || [])
      .map((item) => {
        const cardColor = escapeHtml(item.color || "#ae0001");
        const avatarContent = item.avatarUrl
          ? `<img src="${escapeHtml(item.avatarUrl)}" alt="${escapeHtml(item.name)}" />`
          : `<span class="avatar-initials" style="color:${cardColor};">${escapeHtml(
              getInitials(item.name)
            )}</span>`;

        return `
          <article class="testimonial-card" style="background-color: ${cardColor};">
            <div class="testimonial-header">
              <h3 class="testimonial-name">${escapeHtml(item.name)}</h3>
              <div class="testimonial-avatar-wrap" style="color: ${cardColor};">
                ${avatarContent}
              </div>
            </div>
            <p class="testimonial-quote">${escapeHtml(item.quote)}</p>
          </article>
        `;
      })
      .join("");
    document.getElementById("closing-prompt").textContent = cfg.testimonialsSection.closingPrompt;
    document.getElementById("cta-testimonials-text").textContent = cfg.testimonialsSection.ctaText;

    // 6. BONUS
    document.getElementById("bonus-heading").textContent = cfg.bonusSection.heading;
    document.getElementById("bonus-grid").innerHTML = (cfg.bonusSection.items || [])
      .map((item) => {
        let visualHtml = "";
        if (item.imageUrl) {
          visualHtml = `<img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title)}" />`;
        } else if (item.iconType === "bulb") {
          visualHtml = `
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 18h6"></path>
              <path d="M10 22h4"></path>
              <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2h6c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"></path>
            </svg>
          `;
        } else {
          visualHtml = `
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#ae0001" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
            </svg>
          `;
        }

        return `
          <div class="bonus-card">
            <div class="bonus-img-box">${visualHtml}</div>
            <h3 class="bonus-title">${escapeHtml(item.title)}</h3>
            <span class="bonus-value">${escapeHtml(item.valueText)}</span>
            <p class="bonus-desc">${escapeHtml(item.description)}</p>
          </div>
        `;
      })
      .join("");
    document.getElementById("cta-bonus-text").textContent = cfg.bonusSection.ctaText;

    // 7. FORM (#form-abu)
    const fs = cfg.formSection;
    document.getElementById("form-heading").textContent = fs.heading;
    document.getElementById("form-subheading").textContent = fs.subheading;
    document.getElementById("program-name").value = fs.programName || "";
    document.getElementById("label-name").textContent = fs.fields.fullNameLabel;
    document.getElementById("input-name").placeholder = fs.fields.fullNamePlaceholder;
    document.getElementById("label-phone").textContent = fs.fields.whatsappLabel;
    document.getElementById("input-phone").placeholder = fs.fields.whatsappPlaceholder;
    document.getElementById("helper-phone").textContent = fs.fields.whatsappHelper;
    document.getElementById("label-email").textContent = fs.fields.emailLabel;
    document.getElementById("input-email").placeholder = fs.fields.emailPlaceholder;
    document.getElementById("label-source").textContent = fs.fields.sourceLabel;
    document.getElementById("label-notes").textContent = fs.fields.notesLabel;
    document.getElementById("input-notes").placeholder = fs.fields.notesPlaceholder;
    document.getElementById("pre-submit-question").textContent = fs.preSubmitQuestion;
    document.getElementById("btn-submit").textContent = fs.submitButtonText;
    document.getElementById("security-note").textContent = fs.securityNote;

    const sourceSelect = document.getElementById("input-source");
    sourceSelect.innerHTML =
      `<option value="">- PILIH -</option>` +
      (fs.fields.sourceOptions || [])
        .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
        .join("");

    // 8. FOOTER & FLOATING WA
    document.getElementById("footer-phone").textContent = `Telp : ${cfg.brand.phoneDisplay}`;
    document.getElementById("footer-wa").textContent = `WA : ${cfg.brand.whatsappDisplay}`;
    document.getElementById("footer-privacy").textContent = cfg.brand.privacyNote;
    document.getElementById("footer-copyright").textContent = cfg.brand.copyrightText;

    const waHref = `https://wa.me/${encodeURIComponent(
      cfg.brand.whatsappNumber
    )}?text=${encodeURIComponent(cfg.brand.whatsappGreeting)}`;
    document.getElementById("floating-wa").href = waHref;
  }

  function scrollToFormAndFocus() {
    const target = document.getElementById("form-abu");
    const card = document.getElementById("form-card");
    const nameInput = document.getElementById("input-name");

    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });

    if (card) {
      card.classList.remove("highlight-pulse");
      void card.offsetWidth;
      card.classList.add("highlight-pulse");
      setTimeout(() => card.classList.remove("highlight-pulse"), 1800);
    }

    setTimeout(() => {
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 550);
  }

  function setupSmoothScroll() {
    document.querySelectorAll(".js-scroll-form").forEach((btn) => {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        history.replaceState(null, "", "#form-abu");
        scrollToFormAndFocus();
      });
    });

    if (window.location.hash === "#form-abu") {
      setTimeout(scrollToFormAndFocus, 200);
    }
  }

  function normalizePhone(countryCode, rawPhone) {
    let cleaned = rawPhone.trim().replace(/[^\d+]/g, "");
    if (cleaned.startsWith("+")) return cleaned;
    if (cleaned.startsWith("0")) {
      cleaned = cleaned.slice(1);
    }
    return `${countryCode}${cleaned}`;
  }

  function getDemoLeads() {
    try {
      return JSON.parse(localStorage.getItem(DEMO_STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveDemoLead(payload) {
    const leads = getDemoLeads();
    leads.push(payload);
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(leads));
    updateDemoCounter();
  }

  function updateDemoCounter() {
    const mode = (cfg.formBackend && cfg.formBackend.mode) || "demo";
    const demoTools = document.getElementById("demo-tools");
    const countSpan = document.getElementById("demo-count");
    if (mode === "demo") {
      demoTools.style.display = "block";
      countSpan.textContent = String(getDemoLeads().length);
    } else {
      demoTools.style.display = "none";
    }
  }

  async function submitLead(payload) {
    const backend = cfg.formBackend || { mode: "demo" };
    const mode = backend.mode || "demo";

    if (mode === "google_sheets") {
      if (!backend.googleScriptUrl) {
        throw new Error("URL Google Apps Script belum diisi di config.js");
      }
      // Menggunakan text/plain agar terhindar dari CORS preflight OPTIONS di Google Apps Script
      const res = await fetch(backend.googleScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return { savedTo: "Google Sheets" };
    }

    if (mode === "formspree") {
      if (!backend.formspreeUrl) {
        throw new Error("URL Formspree belum diisi di config.js");
      }
      const res = await fetch(backend.formspreeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return { savedTo: "Formspree" };
    }

    if (mode === "web3forms") {
      if (!backend.web3formsAccessKey) {
        throw new Error("Access Key Web3Forms belum diisi di config.js");
      }
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: backend.web3formsAccessKey,
          subject: `Pendaftar Baru: ${payload.nama} (${payload.program})`,
          ...payload,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Gagal mengirim ke Web3Forms");
      }
      return { savedTo: "Web3Forms" };
    }

    // Default: demo localStorage
    saveDemoLead(payload);
    return { savedTo: "Mode Demo (Browser LocalStorage)" };
  }

  function buildWhatsAppConfirmUrl(payload) {
    const msg =
      `Halo Admin ${cfg.brand.name}, saya baru saja mendaftar melalui website:\n` +
      `• Nama: ${payload.nama}\n` +
      `• No. WA: ${payload.whatsapp}\n` +
      `• Email: ${payload.email}\n` +
      (payload.catatan ? `• Catatan: ${payload.catatan}\n` : "") +
      `Mohon info jadwal selanjutnya. Terima kasih!`;
    return `https://wa.me/${encodeURIComponent(cfg.brand.whatsappNumber)}?text=${encodeURIComponent(
      msg
    )}`;
  }

  function setupForm() {
    const form = document.getElementById("registration-form");
    const btnSubmit = document.getElementById("btn-submit");
    const feedback = document.getElementById("form-feedback");

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      feedback.style.display = "none";

      const nama = document.getElementById("input-name").value.trim();
      const rawPhone = document.getElementById("input-phone").value.trim();
      const countryCode = document.getElementById("country-code").value;
      const email = document.getElementById("input-email").value.trim();
      const source = document.getElementById("input-source").value;
      const catatan = document.getElementById("input-notes").value.trim();
      const program = document.getElementById("program-name").value;

      if (!nama || !rawPhone || !email) {
        feedback.className = "form-feedback error";
        feedback.innerHTML =
          "<h4>Mohon Lengkapi Data</h4><p>Nama Lengkap, No. WhatsApp, dan Email wajib diisi.</p>";
        feedback.style.display = "block";
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        feedback.className = "form-feedback error";
        feedback.innerHTML =
          "<h4>Format Email Kurang Tepat</h4><p>Silakan masukkan alamat email yang valid.</p>";
        feedback.style.display = "block";
        return;
      }

      const whatsapp = normalizePhone(countryCode, rawPhone);
      const payload = {
        timestamp: new Date().toLocaleString("id-ID"),
        nama,
        whatsapp,
        email,
        source: source || "-",
        catatan: catatan || "-",
        program,
        halaman: window.location.href,
      };

      const originalBtnText = btnSubmit.textContent;
      btnSubmit.disabled = true;
      btnSubmit.textContent = "MENGIRIM DATA...";

      try {
        await submitLead(payload);
        const waUrl = buildWhatsAppConfirmUrl(payload);
        const showWa = cfg.formBackend && cfg.formBackend.showWhatsAppButtonAfterSubmit;

        feedback.className = "form-feedback success";
        feedback.innerHTML = `
          <h4>${escapeHtml(cfg.formSection.successTitle)}</h4>
          <p>${escapeHtml(cfg.formSection.successMessage)}</p>
          ${
            showWa
              ? `<a href="${escapeHtml(
                  waUrl
                )}" target="_blank" rel="noopener noreferrer" class="btn-wa-after">Konfirmasi via WhatsApp Sekarang</a>`
              : ""
          }
        `;
        feedback.style.display = "block";
        form.reset();

        if (cfg.formBackend && cfg.formBackend.autoRedirectToWhatsApp) {
          window.open(waUrl, "_blank", "noopener,noreferrer");
        }
      } catch (err) {
        feedback.className = "form-feedback error";
        feedback.innerHTML = `
          <h4>Gagal Mengirim Data</h4>
          <p>${escapeHtml(err.message || "Terjadi kendala koneksi. Silakan coba lagi.")}</p>
        `;
        feedback.style.display = "block";
      } finally {
        btnSubmit.disabled = false;
        btnSubmit.textContent = originalBtnText;
      }
    });
  }

  function setupDemoModal() {
    const modal = document.getElementById("demo-modal");
    const btnOpen = document.getElementById("btn-view-demo-data");
    const btnClose = document.getElementById("btn-close-modal");
    const btnClear = document.getElementById("btn-clear-demo");
    const btnExport = document.getElementById("btn-export-csv");
    const tableWrap = document.getElementById("demo-table-wrap");

    function renderTable() {
      const leads = getDemoLeads();
      if (leads.length === 0) {
        tableWrap.innerHTML = "<p>Belum ada data pendaftar di mode demo. Coba isi form lalu klik LANJUTKAN!</p>";
        return;
      }
      const rows = leads
        .map(
          (l) => `
            <tr>
              <td>${escapeHtml(l.timestamp)}</td>
              <td>${escapeHtml(l.nama)}</td>
              <td>${escapeHtml(l.whatsapp)}</td>
              <td>${escapeHtml(l.email)}</td>
              <td>${escapeHtml(l.source)}</td>
              <td>${escapeHtml(l.catatan)}</td>
            </tr>
          `
        )
        .join("");

      tableWrap.innerHTML = `
        <table class="demo-table">
          <thead>
            <tr>
              <th>Waktu</th>
              <th>Nama</th>
              <th>WhatsApp</th>
              <th>Email</th>
              <th>Sumber</th>
              <th>Catatan</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }

    btnOpen.addEventListener("click", () => {
      renderTable();
      modal.classList.add("open");
    });

    btnClose.addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });

    btnClear.addEventListener("click", () => {
      localStorage.removeItem(DEMO_STORAGE_KEY);
      updateDemoCounter();
      renderTable();
    });

    btnExport.addEventListener("click", () => {
      const leads = getDemoLeads();
      if (leads.length === 0) return;
      const headers = ["Timestamp", "Nama", "WhatsApp", "Email", "Sumber", "Catatan", "Program"];
      const csvRows = [
        headers.join(","),
        ...leads.map((l) =>
          [l.timestamp, l.nama, l.whatsapp, l.email, l.source, l.catatan, l.program]
            .map((v) => `"${String(v || "").replace(/"/g, '""')}"`)
            .join(",")
        ),
      ];
      const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "data-pendaftar.csv";
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // Initialize
  applyTheme();
  renderPage();
  setupSmoothScroll();
  setupForm();
  updateDemoCounter();
  setupDemoModal();
})();
