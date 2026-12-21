/**
 * Main Portfolio Controller — Smooth 3D Frontend Developer Portfolio
 * Features:
 *  - Smooth 3D perspective depth canvas with gentle mouse parallax
 *  - Interactive 3D tilt cards with dynamic specular glare
 *  - Ambient cursor spotlight & scroll progress indicator
 *  - Role typewriter, tech stack inspector, project filters & detail modal
 *  - Direct Gmail email sending (FormSubmit AJAX + Open in Gmail compose fallback)
 */
(function () {
  const DATA = window.PORTFOLIO_DATA;
  const Sprites = window.PixelSprites;
  if (!DATA) return;

  const GMAIL_ADDRESS = DATA.profile.email;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const toastStack = document.getElementById("toastStack");

  // ---------- Toast & Clipboard ----------
  function showToast(msg, variant = "cyan") {
    const el = document.createElement("div");
    el.className = `toast-item ${variant}`;
    el.textContent = msg;
    toastStack.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity 0.25s, transform 0.25s";
      el.style.opacity = "0";
      el.style.transform = "translateX(20px)";
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(`${label} copied to clipboard`, "mint"))
        .catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast(`${label} copied to clipboard`, "mint");
  }

  // ---------- Smooth 3D Tilt & Specular Glare ----------
  function attachTilt(el, maxDeg = 8) {
    if (!canHover || reducedMotion || !el) return;
    if (el.dataset.tiltBound === "1") return;
    el.dataset.tiltBound = "1";

    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * (maxDeg * 2);
      const ry = (px - 0.5) * (maxDeg * 2);

      el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  }

  function initAllTilt() {
    document.querySelectorAll("[data-tilt]").forEach((el) => {
      attachTilt(el, Number(el.dataset.tiltMax || 8));
    });
  }

  // ---------- Cursor Spotlight & Scroll Progress ----------
  function initSmoothChrome() {
    const glow = document.getElementById("cursorGlow");
    const progress = document.getElementById("scrollProgress");

    if (glow && canHover && !reducedMotion) {
      let mx = window.innerWidth / 2;
      let my = window.innerHeight / 2;
      let cx = mx;
      let cy = my;
      let visible = false;

      window.addEventListener(
        "mousemove",
        (e) => {
          mx = e.clientX;
          my = e.clientY;
          if (!visible) {
            visible = true;
            glow.style.opacity = "1";
          }
        },
        { passive: true }
      );

      document.addEventListener("mouseleave", () => {
        glow.style.opacity = "0";
        visible = false;
      });

      function tickGlow() {
        cx += (mx - cx) * 0.1;
        cy += (my - cy) * 0.1;
        glow.style.left = `${cx}px`;
        glow.style.top = `${cy}px`;
        requestAnimationFrame(tickGlow);
      }
      requestAnimationFrame(tickGlow);
    }

    if (progress) {
      const updateProgress = () => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
        progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      };
      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();
    }
  }

  // ---------- Role Typewriter ----------
  function initTypewriter() {
    const target = document.getElementById("roleTyped");
    if (!target || reducedMotion) return;

    const roles = [
      "Frontend Developer",
      "React & Next.js Developer",
      "ASP.NET Core Developer",
      "C++ / OpenGL Developer",
    ];
    let rIdx = 0;
    let cIdx = roles[0].length;
    let deleting = true;

    function tick() {
      const word = roles[rIdx];
      if (!deleting) {
        cIdx += 1;
        target.textContent = word.slice(0, cIdx);
        if (cIdx === word.length) {
          deleting = true;
          return setTimeout(tick, 1800);
        }
        return setTimeout(tick, 58);
      } else {
        cIdx -= 1;
        target.textContent = word.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
          return setTimeout(tick, 320);
        }
        return setTimeout(tick, 32);
      }
    }

    setTimeout(tick, 2200);
  }

  // ---------- Populate Profile ----------
  function initProfile() {
    const p = DATA.profile;

    document.getElementById("heroStatusStrip").innerHTML = p.statusTags
      .map(
        (t) => `
      <div class="hero-stat-card">
        <span class="hero-stat-label">${t.label}</span>
        <span class="hero-stat-value">${t.value}</span>
      </div>`
      )
      .join("");

    document.getElementById("cardName").textContent = p.name;
    document.getElementById("summaryText").textContent = p.summary;
    document.getElementById("eduDegree").textContent = p.education.degree;
    document.getElementById("eduSchool").textContent = p.education.institution;
    document.getElementById("eduSemester").textContent = p.education.semester;
    document.getElementById("spawnLocation").textContent = p.location;
    document.getElementById("spawnPhone").textContent = p.phone;
    document.getElementById("spawnEmail").textContent = p.email;

    document.getElementById("focusAreas").innerHTML = p.focusAreas
      .map(
        (s) => `
      <div class="stat-row">
        <div class="stat-row-head">
          <span>${s.label}</span>
          <span class="stat-row-note">${s.note}</span>
        </div>
        <div class="stat-track">
          <div class="stat-fill ${s.color}" data-target="${s.fill}"></div>
        </div>
      </div>`
      )
      .join("");

    document.getElementById("copyPhoneBtn").addEventListener("click", () => copyText(p.phone, "Phone"));
    document.getElementById("copyEmailBtn").addEventListener("click", () => copyText(p.email, "Email"));
  }

  // ---------- Smooth 3D Perspective Grid Hero Canvas ----------
  function initHeroCanvas() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let W = 0;
    let H = 0;
    let nodes = [];
    let rafId = null;
    let zOffset = 0;
    let targetPX = 0;
    let targetPY = 0;
    let px = 0;
    let py = 0;

    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      nodes = Array.from({ length: Math.max(48, Math.floor(W / 24)) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H * 0.72,
        z: 0.4 + Math.random() * 1.4,
        r: Math.random() > 0.75 ? 2 : 1.2,
        c: ["#ffffff", "#45d9fd", "#38f9a7", "#b388ff"][Math.floor(Math.random() * 4)],
      }));
    }

    if (canHover) {
      window.addEventListener(
        "mousemove",
        (e) => {
          targetPX = (e.clientX / window.innerWidth - 0.5) * 2;
          targetPY = (e.clientY / window.innerHeight - 0.5) * 2;
        },
        { passive: true }
      );
    }

    function drawFrame() {
      ctx.clearRect(0, 0, W, H);
      px += (targetPX - px) * 0.05;
      py += (targetPY - py) * 0.05;

      const horizonY = H * 0.64 + py * 12;
      const vpX = W * 0.5 + px * 38;

      // Subtle atmospheric horizon glow
      const band = ctx.createLinearGradient(0, horizonY - 110, 0, horizonY + 110);
      band.addColorStop(0, "rgba(69, 217, 253, 0)");
      band.addColorStop(0.5, "rgba(69, 217, 253, 0.08)");
      band.addColorStop(1, "rgba(179, 136, 255, 0)");
      ctx.fillStyle = band;
      ctx.fillRect(0, horizonY - 110, W, 220);

      // Subtle ambient depth particles
      for (const n of nodes) {
        const nx = n.x - px * 16 * n.z;
        const ny = n.y - py * 10 * n.z;
        ctx.globalAlpha = 0.22 + 0.42 * (n.z / 1.8);
        ctx.fillStyle = n.c;
        ctx.beginPath();
        ctx.arc(nx, ny, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Smooth 3D perspective architectural floor grid
      const floorH = H - horizonY;
      if (floorH > 10) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, horizonY, W, floorH);
        ctx.clip();

        const numRows = 14;
        for (let i = 0; i < numRows; i++) {
          let depth = (i + zOffset) / numRows;
          if (depth > 1) depth -= 1;
          const y = horizonY + Math.pow(depth, 2.35) * floorH;
          ctx.strokeStyle = `rgba(69, 217, 253, ${(depth * 0.16).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(W, y);
          ctx.stroke();
        }

        const cols = 14;
        for (let i = -cols; i <= cols; i++) {
          const bottomX = vpX + i * (W / 7);
          const alpha = Math.max(0.025, 0.14 - Math.abs(i) * 0.008);
          ctx.strokeStyle = `rgba(179, 136, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(vpX, horizonY);
          ctx.lineTo(bottomX, H);
          ctx.stroke();
        }

        ctx.restore();

        ctx.strokeStyle = "rgba(69, 217, 253, 0.16)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, horizonY);
        ctx.lineTo(W, horizonY);
        ctx.stroke();
      }
    }

    function loop() {
      zOffset = (zOffset + 0.009) % 1;
      drawFrame();
      if (!reducedMotion) rafId = requestAnimationFrame(loop);
    }

    resize();
    drawFrame();
    if (!reducedMotion) loop();

    window.addEventListener("resize", () => {
      resize();
      drawFrame();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !reducedMotion && !rafId) {
        loop();
      }
    });
  }

  // ---------- Technical Skills ----------
  function initSkills() {
    const tabsEl = document.getElementById("skillTabs");
    const gridEl = document.getElementById("skillsGrid");
    const countEl = document.getElementById("skillCountLabel");
    const insIcon = document.getElementById("inspectorIcon");
    const insName = document.getElementById("inspectorName");
    const insCat = document.getElementById("inspectorCat");
    const insDesc = document.getElementById("inspectorDesc");
    const insUsed = document.getElementById("inspectorUsed");

    let activeCat = "all";

    function inspectSkill(skill, slotEl) {
      gridEl.querySelectorAll(".skill-slot").forEach((el) => el.classList.remove("selected"));
      if (slotEl) slotEl.classList.add("selected");

      insIcon.innerHTML = Sprites ? Sprites.skillIcon(skill.icon) : "";
      insName.textContent = skill.name;
      insCat.textContent = skill.category.toUpperCase();
      insDesc.textContent = skill.desc;
      insUsed.innerHTML = skill.usedIn
        .map((u) => `<span class="soft-tag tag-${skill.accent}">${u}</span>`)
        .join("");
    }

    function renderGrid() {
      const filtered =
        activeCat === "all" ? DATA.skills : DATA.skills.filter((s) => s.category === activeCat);

      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "SKILL" : "SKILLS"}`;
      gridEl.innerHTML = "";

      filtered.forEach((skill, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "skill-slot";
        btn.dataset.accent = skill.accent;
        btn.innerHTML = `
          <div class="skill-icon-box">${Sprites ? Sprites.skillIcon(skill.icon) : ""}</div>
          <span class="skill-slot-name">${skill.name}</span>
          <span class="skill-slot-cat">${skill.category}</span>
        `;

        btn.addEventListener("mouseenter", () => inspectSkill(skill, btn));
        btn.addEventListener("focus", () => inspectSkill(skill, btn));
        btn.addEventListener("click", () => inspectSkill(skill, btn));

        gridEl.appendChild(btn);
        if (idx === 0) inspectSkill(skill, btn);
      });
    }

    tabsEl.innerHTML = "";
    DATA.skillCategories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = `filter-tab${cat.id === activeCat ? " active" : ""}`;
      btn.textContent = cat.label;
      btn.setAttribute("aria-selected", String(cat.id === activeCat));

      btn.addEventListener("click", () => {
        activeCat = cat.id;
        tabsEl.querySelectorAll(".filter-tab").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderGrid();
      });

      tabsEl.appendChild(btn);
    });

    renderGrid();
  }

  // ---------- Featured Projects (All 8 with exact GitHub links) ----------
  function initProjects() {
    const filtersEl = document.getElementById("projectFilters");
    const gridEl = document.getElementById("projectsGrid");

    const modal = document.getElementById("projectModal");
    const modalClose = document.getElementById("modalCloseBtn");
    const modalDismiss = document.getElementById("modalDismissBtn");
    const modalIndex = document.getElementById("modalIndex");
    const modalBanner = document.getElementById("modalBanner");
    const modalCategoryBadge = document.getElementById("modalCategoryBadge");
    const modalType = document.getElementById("modalType");
    const modalStatus = document.getElementById("modalStatus");
    const modalTitle = document.getElementById("modalTitle");
    const modalSummary = document.getElementById("modalSummary");
    const modalHighlights = document.getElementById("modalHighlights");
    const modalStack = document.getElementById("modalStack");
    const modalGithubLink = document.getElementById("modalGithubLink");

    let activeFilter = "all";
    let lastFocused = null;

    function openProject(project, triggerEl) {
      lastFocused = triggerEl || document.activeElement;
      modalIndex.textContent = `PROJECT ${project.index}`;
      modalBanner.innerHTML = `<img src="${project.image}" alt="${project.title}" />`;
      modalCategoryBadge.textContent = project.categoryBadge;
      modalCategoryBadge.className = `soft-tag tag-${project.badgeColor}`;
      modalType.textContent = project.typeLabel;
      modalStatus.textContent = project.status;
      modalStatus.className = `soft-tag ${
        project.status === "In Progress"
          ? "tag-gold"
          : project.status === "Completed"
          ? "tag-mint"
          : "tag-cyan"
      }`;
      modalTitle.textContent = project.title;
      modalSummary.textContent = project.summary;
      modalHighlights.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join("");
      modalStack.innerHTML = project.stack.map((s) => `<span class="stack-chip">${s}</span>`).join("");
      modalGithubLink.href = project.githubUrl;

      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      modalClose.focus();
    }

    function closeProject() {
      if (modal.hidden) return;
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    modalClose.addEventListener("click", closeProject);
    modalDismiss.addEventListener("click", closeProject);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProject();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProject();
    });

    function renderProjects() {
      const list =
        activeFilter === "all"
          ? DATA.projects
          : DATA.projects.filter((p) => p.categories.includes(activeFilter));

      gridEl.innerHTML = "";
      list.forEach((proj) => {
        const card = document.createElement("article");
        card.className = "project-card";
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `View details for ${proj.title}`);

        const previewStack = proj.stack.slice(0, 4);
        const extraCount = proj.stack.length - previewStack.length;
        const statusClass = proj.status === "In Progress" ? " wip" : "";

        card.innerHTML = `
          <div class="card-glare" aria-hidden="true"></div>
          <div class="project-banner">
            <img src="${proj.image}" alt="${proj.title}" loading="lazy" />
            <div class="banner-overlay" aria-hidden="true"></div>
            <span class="banner-index-pill">${proj.index}</span>
            <span class="banner-status-pill${statusClass}">${proj.status}</span>
          </div>
          <div class="project-body">
            <div class="project-badges">
              <span class="soft-tag tag-${proj.badgeColor}">${proj.categoryBadge}</span>
              <span class="project-type">${proj.typeLabel}</span>
            </div>
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-desc">${proj.summary}</p>
            <div class="project-stack">
              ${previewStack.map((s) => `<span class="stack-chip">${s}</span>`).join("")}
              ${extraCount > 0 ? `<span class="stack-chip">+${extraCount}</span>` : ""}
            </div>
            <div class="project-footer">
              <span class="view-details-label">View Details →</span>
              <a
                href="${proj.githubUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="project-gh-link"
                aria-label="Open ${proj.title} on GitHub"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        `;

        // Allow direct click on GitHub link without opening the modal
        const ghLink = card.querySelector(".project-gh-link");
        ghLink.addEventListener("click", (e) => e.stopPropagation());

        card.addEventListener("click", () => openProject(proj, card));
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openProject(proj, card);
          }
        });

        attachTilt(card, 7);
        gridEl.appendChild(card);
      });
    }

    filtersEl.innerHTML = "";
    DATA.projectFilters.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = `filter-tab${f.id === activeFilter ? " active" : ""}`;
      btn.textContent = f.label;
      btn.setAttribute("aria-selected", String(f.id === activeFilter));

      btn.addEventListener("click", () => {
        activeFilter = f.id;
        filtersEl.querySelectorAll(".filter-tab").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderProjects();
      });

      filtersEl.appendChild(btn);
    });

    renderProjects();
  }

  // ---------- Navigation & Scroll Spy ----------
  function initNav() {
    const menuToggle = document.getElementById("menuToggle");
    const navLinksWrap = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {
      const open = navLinksWrap.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    navLinksWrap.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinksWrap.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    const sections = ["about", "skills", "projects", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = [...navLinksWrap.querySelectorAll(".nav-link")];

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.classList.toggle("active", l.dataset.section === entry.target.id));
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  // ---------- Scroll Reveal & Bar Animation ----------
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            entry.target.querySelectorAll(".stat-fill").forEach((bar) => {
              bar.style.width = `${bar.dataset.target}%`;
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
  }

  // ---------- Direct Gmail Contact Form ----------
  function initContactForm() {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");
    const sendBtn = document.getElementById("sendEmailBtn");
    const openGmailBtn = document.getElementById("openGmailBtn");
    const copyBtn = document.getElementById("copyMessageBtn");

    function getFields() {
      return {
        name: document.getElementById("senderName").value.trim(),
        email: document.getElementById("senderEmail").value.trim(),
        subject: document.getElementById("senderSubject").value.trim(),
        message: document.getElementById("senderMessage").value.trim(),
      };
    }

    function formatBody(f) {
      return `Hi Shanjidul,\n\n${f.message}\n\nBest regards,\n${f.name || "Visitor"}\n${f.email || ""}`.trim();
    }

    function buildGmailComposeUrl(f) {
      const su = encodeURIComponent(f.subject || "Portfolio Inquiry");
      const body = encodeURIComponent(formatBody(f));
      return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        GMAIL_ADDRESS
      )}&su=${su}&body=${body}`;
    }

    function validate(f) {
      if (!f.name || !f.email || !f.subject || !f.message) {
        status.className = "form-status error";
        status.textContent = "Please fill in your name, email, subject, and message.";
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
        status.className = "form-status error";
        status.textContent = "Please enter a valid return email address.";
        return false;
      }
      return true;
    }

    // Submit email:
    // 1) If offline -> inform visitor cleanly (viewing works offline, sending needs internet)
    // 2) If `profile.web3formsKey` is set in js/data.js -> instant silent in-page send via Web3Forms API
    // 3) Otherwise -> native non-AJAX POST to FormSubmit in a new tab (never hangs on CORS/activation!)
    form.addEventListener("submit", async (e) => {
      const f = getFields();
      if (!validate(f)) {
        e.preventDefault();
        return;
      }

      if (!navigator.onLine) {
        e.preventDefault();
        status.className = "form-status error";
        status.textContent =
          "You are currently offline. Viewing works offline, and you can send this email once reconnected — click 'Copy' to save it now.";
        showToast("Offline — reconnect to send email", "gold");
        return;
      }

      const web3Key = (DATA.profile.web3formsKey || "").trim();

      // Path 1: Instant in-page delivery via Web3Forms (recommended)
      if (web3Key) {
        e.preventDefault();
        sendBtn.disabled = true;
        sendBtn.textContent = "Sending...";
        status.className = "form-status";
        status.textContent = "Sending your email...";

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);

        try {
          const fd = new FormData();
          fd.append("access_key", web3Key);
          fd.append("name", f.name);
          fd.append("email", f.email);
          fd.append("subject", f.subject);
          fd.append("message", f.message);
          fd.append("from_name", `${f.name} (Portfolio Contact)`);

          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: fd,
            signal: controller.signal,
          });
          const data = await res.json().catch(() => ({}));

          if (!res.ok || !data.success) {
            throw new Error(data.message || "Could not send message.");
          }

          form.reset();
          status.className = "form-status";
          status.textContent = `Message sent directly to ${GMAIL_ADDRESS}!`;
          showToast("Email sent to Gmail!", "mint");
        } catch (err) {
          status.className = "form-status error";
          status.textContent =
            "Could not send right now. Please click 'Open in Gmail ↗' to send directly.";
          showToast("Use Open in Gmail ↗", "gold");
        } finally {
          clearTimeout(timeoutId);
          sendBtn.disabled = false;
          sendBtn.innerHTML = 'Send Email <span aria-hidden="true">→</span>';
        }
        return;
      }

      // Path 2: No Web3Forms key yet — let browser submit native POST to FormSubmit in new tab
      // (avoids AJAX CORS hangs & immediately shows FormSubmit's real confirmation/activation page).
      if (window.location.protocol === "file:") {
        e.preventDefault();
        status.className = "form-status";
        status.textContent = "Opening Gmail compose (local file:// URLs cannot POST directly).";
        window.open(buildGmailComposeUrl(f), "_blank", "noopener,noreferrer");
        showToast("Opened Gmail compose", "gold");
        return;
      }

      // Allow native form submit to proceed into target="_blank" tab
      status.className = "form-status";
      status.textContent =
        "Submitting to FormSubmit in a new tab — check that tab (and confirm your Gmail once if prompted).";
      showToast("Submitting email...", "cyan");
      // Reset after the browser dispatches the POST payload
      setTimeout(() => form.reset(), 800);
    });

    // Instant Gmail web compose option
    openGmailBtn.addEventListener("click", () => {
      const f = getFields();
      window.open(buildGmailComposeUrl(f), "_blank", "noopener,noreferrer");
      status.className = "form-status";
      status.textContent = `Opened Gmail compose addressed to ${GMAIL_ADDRESS}.`;
    });

    // Copy formatted message option
    copyBtn.addEventListener("click", () => {
      const f = getFields();
      if (!f.message) {
        copyText(GMAIL_ADDRESS, "Email address");
        return;
      }
      copyText(
        `To: ${GMAIL_ADDRESS}\nSubject: ${f.subject || "Portfolio Inquiry"}\n\n${formatBody(f)}`,
        "Message"
      );
      status.className = "form-status";
      status.textContent = "Message copied to clipboard.";
    });
  }

  // ---------- PWA Service Worker (Offline Support) ----------
  function initOfflinePWA() {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }

    window.addEventListener("offline", () => {
      showToast("Offline mode active — portfolio cached", "gold");
    });
    window.addEventListener("online", () => {
      showToast("Back online — email sending ready", "mint");
    });
  }

  // ---------- Boot ----------
  initSmoothChrome();
  initTypewriter();
  initProfile();
  initHeroCanvas();
  initSkills();
  initProjects();
  initNav();
  initAllTilt();
  initReveal();
  initContactForm();
  initOfflinePWA();
})();
