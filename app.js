(function () {
  "use strict";

  const members = window.COUNCIL_MEMBERS || [];
  const customPhotos = {}; // session preview photos uploaded by the user
  let activeIndex = 0;

  const featuredSlot = document.getElementById("featured-slot");
  const gridSlot = document.getElementById("grid-slot");

  const introOverlay = document.getElementById("intro-overlay");
  const introBar = document.getElementById("intro-progress-bar");
  const introStatus = document.getElementById("intro-status");
  const replayBtn = document.getElementById("replay-intro-btn");

  const modal = document.getElementById("dossier-modal");
  const modalPanel = document.getElementById("dossier-panel");
  const modalBackdrop = document.getElementById("dossier-backdrop");
  const modalClose = document.getElementById("dossier-close");
  const modalGiant = document.getElementById("dossier-giant-word");
  const modalPortrait = document.getElementById("dossier-portrait-visual");
  const modalCodeTag = document.getElementById("dossier-code-tag");
  const modalFaction = document.getElementById("dossier-faction");
  const modalStars = document.getElementById("dossier-stars");
  const modalName = document.getElementById("modal-member-name");
  const modalRoleEn = document.getElementById("dossier-role-en");
  const modalMotto = document.getElementById("dossier-motto");
  const modalBio = document.getElementById("dossier-bio");
  const modalStats = document.getElementById("dossier-stats");
  const modalMissions = document.getElementById("dossier-missions");
  const navCounter = document.getElementById("nav-counter");
  const prevBtn = document.getElementById("prev-member-btn");
  const nextBtn = document.getElementById("next-member-btn");
  const uploadInput = document.getElementById("photo-upload-input");
  const resetPhotoBtn = document.getElementById("photo-reset-btn");

  /* =========================================================
     SVG SILHOUETTE PLACEHOLDER
  ========================================================= */
  function silhouetteSVG(accent) {
    return `
      <svg class="emblem-silhouette" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="g-${accent.replace("#", "")}" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
            <stop offset="55%" stop-color="${accent}" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#09090f" stop-opacity="0.9"/>
          </linearGradient>
        </defs>
        <path d="M60 10L106 36V84L60 110L14 84V36L60 10Z" stroke="${accent}" stroke-width="2" stroke-opacity="0.75" fill="rgba(8,8,14,0.55)"/>
        <circle cx="60" cy="44" r="16" fill="url(#g-${accent.replace("#", "")})"/>
        <path d="M28 94C32 72 44 62 60 62C76 62 88 72 92 94" fill="url(#g-${accent.replace("#", "")})"/>
        <path d="M40 34L60 22L80 34" stroke="#fff" stroke-width="1.5" stroke-opacity="0.65"/>
      </svg>
    `;
  }

  function getMemberPhoto(member) {
    return customPhotos[member.id] || member.photo || "";
  }

  /* =========================================================
     RENDER CARDS
  ========================================================= */
  function buildCard(member, index) {
    const card = document.createElement("article");
    card.className = `banner-card${member.featured ? " is-featured" : ""}`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `เปิดดูข้อมูล ${member.name}`);
    card.style.setProperty("--accent", member.accent);
    card.style.setProperty("--accent-glow", member.accentGlow);
    card.style.setProperty("--accent-soft", member.accentSoft);
    card.style.setProperty("--accent-deep", member.accentDeep);
    card.style.setProperty("--accent-secondary", member.accentSecondary);
    card.style.transitionDelay = `${index * 95}ms`;

    const photoUrl = getMemberPhoto(member);
    const portraitMarkup = photoUrl
      ? `<img class="banner-photo" src="${photoUrl}" alt="${member.name}" />`
      : `
        <div class="placeholder-emblem">
          <div class="emblem-ring"></div>
          ${silhouetteSVG(member.accent)}
          <span class="emblem-label">PHOTO SLOT ${member.id}</span>
        </div>
      `;

    card.innerHTML = `
      <div class="banner-inner">
        <div class="banner-color-block"></div>
        <div class="banner-giant-word">${member.giantWord}</div>
        <div class="banner-slash"></div>

        <div class="banner-portrait-stage" data-portrait-id="${member.id}">
          ${portraitMarkup}
        </div>

        <div class="banner-shade"></div>

        <div class="banner-top-bar">
          <span class="banner-code">${member.code}</span>
          <span class="banner-action-hint">VIEW DOSSIER</span>
        </div>

        <div class="banner-meta">
          <div class="banner-meta-left">
            <span class="banner-faction">${member.faction}</span>
            <h2 class="banner-name">${member.name}</h2>
            <span class="banner-role">▲ ${member.role}</span>
          </div>
          <div class="banner-meta-right">
            <div class="banner-stars">${"★".repeat(member.stars)}</div>
            <div class="banner-en">${member.nameEn}</div>
          </div>
        </div>

        <div class="banner-glare"></div>
      </div>
    `;

    // 3D Tilt + Dynamic Glare
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 10;
      const ry = (px - 0.5) * 12;
      card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });

    card.addEventListener("click", () => openModal(index));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(index);
      }
    });

    return card;
  }

  function renderAllCards() {
    featuredSlot.innerHTML = "";
    gridSlot.innerHTML = "";

    members.forEach((member, idx) => {
      const card = buildCard(member, idx);
      if (member.featured) {
        featuredSlot.appendChild(card);
      } else {
        gridSlot.appendChild(card);
      }
    });

    observeCards();
  }

  function refreshCardPortrait(member) {
    const stage = document.querySelector(`[data-portrait-id="${member.id}"]`);
    if (!stage) return;
    const url = getMemberPhoto(member);
    if (url) {
      stage.innerHTML = `<img class="banner-photo" src="${url}" alt="${member.name}" />`;
    } else {
      stage.innerHTML = `
        <div class="placeholder-emblem">
          <div class="emblem-ring"></div>
          ${silhouetteSVG(member.accent)}
          <span class="emblem-label">PHOTO SLOT ${member.id}</span>
        </div>
      `;
    }
  }

  /* =========================================================
     SCROLL REVEAL
  ========================================================= */
  function observeCards() {
    const cards = document.querySelectorAll(".banner-card");
    if (!("IntersectionObserver" in window)) {
      cards.forEach((c) => c.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    cards.forEach((c) => observer.observe(c));
  }

  /* =========================================================
     DOSSIER MODAL
  ========================================================= */
  function populateModal(index) {
    const member = members[index];
    if (!member) return;
    activeIndex = index;

    modalPanel.style.setProperty("--accent", member.accent);
    modalPanel.style.setProperty("--accent-glow", member.accentGlow);
    modalPanel.style.setProperty("--accent-deep", member.accentDeep);

    modalGiant.textContent = member.giantWord;
    modalCodeTag.textContent = member.code;
    modalFaction.textContent = member.faction;
    modalStars.textContent = "★".repeat(member.stars);
    modalName.textContent = member.name;
    modalRoleEn.textContent = `${member.nameEn} · ${member.role}`;
    modalMotto.textContent = member.motto;
    modalBio.textContent = member.bio;
    navCounter.textContent = `${member.id} / 0${members.length}`;

    const photoUrl = getMemberPhoto(member);
    if (photoUrl) {
      modalPortrait.innerHTML = `<img src="${photoUrl}" alt="${member.name}" />`;
    } else {
      modalPortrait.innerHTML = `
        ${silhouetteSVG(member.accent)}
        <span class="emblem-label">PHOTO SLOT ${member.id}</span>
      `;
    }

    modalStats.innerHTML = member.stats
      .map(
        (s) => `
        <div class="stat-row">
          <span class="stat-label">${s.label}</span>
          <div class="stat-track">
            <div class="stat-fill" data-target="${s.value}"></div>
          </div>
          <span class="stat-val">${s.value}</span>
        </div>
      `
      )
      .join("");

    requestAnimationFrame(() => {
      modalStats.querySelectorAll(".stat-fill").forEach((bar) => {
        bar.style.width = `${bar.dataset.target}%`;
      });
    });

    modalMissions.innerHTML = member.missions
      .map((m) => `<li>${m}</li>`)
      .join("");
  }

  function openModal(index) {
    populateModal(index);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  prevBtn.addEventListener("click", () => {
    populateModal((activeIndex - 1 + members.length) % members.length);
  });

  nextBtn.addEventListener("click", () => {
    populateModal((activeIndex + 1) % members.length);
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") {
      populateModal((activeIndex - 1 + members.length) % members.length);
    }
    if (e.key === "ArrowRight") {
      populateModal((activeIndex + 1) % members.length);
    }
  });

  document.querySelectorAll("[data-open-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(Number(btn.dataset.openIndex));
    });
  });

  // Client-side photo upload preview
  uploadInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const member = members[activeIndex];
    const url = URL.createObjectURL(file);
    customPhotos[member.id] = url;
    refreshCardPortrait(member);
    populateModal(activeIndex);
    uploadInput.value = "";
  });

  resetPhotoBtn.addEventListener("click", () => {
    const member = members[activeIndex];
    delete customPhotos[member.id];
    refreshCardPortrait(member);
    populateModal(activeIndex);
  });

  /* =========================================================
     DRAMATIC BOOT INTRO
  ========================================================= */
  function runIntro() {
    introOverlay.classList.remove("is-done", "is-opening");
    introBar.style.width = "0%";
    introStatus.textContent = "INITIALIZING TACTICAL INTERFACE...";

    let pct = 0;
    const timer = setInterval(() => {
      pct += Math.random() * 24 + 14;
      if (pct >= 100) {
        pct = 100;
        clearInterval(timer);
        introBar.style.width = "100%";
        introStatus.textContent = "SYSTEM ONLINE // 5 OPERATORS READY";
        setTimeout(() => {
          introOverlay.classList.add("is-opening");
          setTimeout(() => {
            introOverlay.classList.add("is-done");
          }, 820);
        }, 260);
      } else {
        introBar.style.width = `${pct.toFixed(0)}%`;
        if (pct > 55) {
          introStatus.textContent = "LOADING COUNCIL DOSSIERS...";
        }
      }
    }, 110);
  }

  replayBtn.addEventListener("click", runIntro);

  /* =========================================================
     AMBIENT PARTICLE CANVAS
  ========================================================= */
  function initCanvas() {
    const canvas = document.getElementById("fx-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const colors = ["#e11d74", "#dc2626", "#0ea5e9", "#f472b6", "#ffffff"];

    let width = 0;
    let height = 0;
    let particles = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(54, Math.max(22, Math.floor(width / 26)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.6,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -Math.random() * 0.55 - 0.15,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.55 + 0.18
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    }

    resize();
    tick();
    window.addEventListener("resize", resize);
  }

  /* =========================================================
     INIT
  ========================================================= */
  renderAllCards();
  initCanvas();
  runIntro();
})();
