(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // Hero Interactive Floating Showcase Slides
  // ---------------------------------------------------------------------------
  const HERO_SLIDES = [
    {
      word: "strategy",
      caption:
        "Bridging consumer insight, financial rigor, and bold commercial execution — 4.5+ years driving $18M+ pipeline impact.",
      left: { badge: "M&A · LBO", figure: "21.4%", caption: "Target IRR", targetIndex: 1 },
      right: { badge: "GTM · SaaS", figure: "+$9.4M", caption: "Net ARR Lift", targetIndex: 2 },
      svg: `
        <svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="orbGrad1" x1="40" y1="30" x2="280" y2="290" gradientUnits="userSpaceOnUse">
              <stop stop-color="#3B1230"/>
              <stop offset="0.52" stop-color="#89204F"/>
              <stop offset="1" stop-color="#F29F9B"/>
            </linearGradient>
            <linearGradient id="ringGrad1" x1="60" y1="60" x2="260" y2="260" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FFFFFF" stop-opacity="0.9"/>
              <stop offset="1" stop-color="#FFFFFF" stop-opacity="0.15"/>
            </linearGradient>
          </defs>
          <g transform="rotate(-10 160 160)">
            <rect x="52" y="52" width="216" height="216" rx="58" fill="url(#orbGrad1)"/>
            <rect x="54" y="54" width="212" height="212" rx="56" stroke="url(#ringGrad1)" stroke-width="2.5"/>
            <path d="M84 198L134 148L170 176L234 108" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.9"/>
            <circle cx="234" cy="108" r="11" fill="#FFD166"/>
            <path d="M86 116H154" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-opacity="0.45"/>
            <path d="M86 134H132" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-opacity="0.3"/>
          </g>
        </svg>
      `
    },
    {
      word: "venture",
      caption:
        "Institutional buy-side diligence, 3-statement LBO modeling, and unit-economics stress testing across SaaS & logistics.",
      left: { badge: "GROWTH", figure: "320 bps", caption: "Margin Gain", targetIndex: 2 },
      right: { badge: "STRATEGY", figure: "1st / 36", caption: "National Case", targetIndex: 0 },
      svg: `
        <svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="orbGrad2" x1="30" y1="40" x2="280" y2="280" gradientUnits="userSpaceOnUse">
              <stop stop-color="#1E1B4B"/>
              <stop offset="0.55" stop-color="#5B21B6"/>
              <stop offset="1" stop-color="#F472B6"/>
            </linearGradient>
          </defs>
          <g transform="rotate(8 160 160)">
            <circle cx="160" cy="160" r="116" fill="url(#orbGrad2)" stroke="rgba(255,255,255,0.55)" stroke-width="2.5"/>
            <rect x="98" y="168" width="26" height="54" rx="8" fill="#FFFFFF" fill-opacity="0.72"/>
            <rect x="147" y="132" width="26" height="90" rx="8" fill="#FFFFFF" fill-opacity="0.88"/>
            <rect x="196" y="96" width="26" height="126" rx="8" fill="#FDE68A"/>
          </g>
        </svg>
      `
    },
    {
      word: "product",
      caption:
        "Turning funnel telemetry and willingness-to-pay research into pricing tiers and onboarding flows that compound NDR.",
      left: { badge: "STRATEGY", figure: "117%", caption: "Net Retention", targetIndex: 0 },
      right: { badge: "FINANCE", figure: "$115M", caption: "Deal Model", targetIndex: 1 },
      svg: `
        <svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="orbGrad3" x1="40" y1="30" x2="290" y2="280" gradientUnits="userSpaceOnUse">
              <stop stop-color="#7F1D3A"/>
              <stop offset="0.55" stop-color="#DB2777"/>
              <stop offset="1" stop-color="#FDBA74"/>
            </linearGradient>
          </defs>
          <g transform="rotate(-6 160 160)">
            <polygon points="160,36 270,100 270,220 160,284 50,220 50,100" fill="url(#orbGrad3)" stroke="rgba(255,255,255,0.65)" stroke-width="2.5"/>
            <circle cx="160" cy="160" r="54" stroke="#FFFFFF" stroke-width="8" stroke-opacity="0.85"/>
            <circle cx="160" cy="160" r="20" fill="#FFFFFF"/>
          </g>
        </svg>
      `
    }
  ];

  // ---------------------------------------------------------------------------
  // Case Study & Insights Content Store
  // ---------------------------------------------------------------------------
  const CASE_STUDIES = {
    "saas-pricing": {
      kicker: "Corporate Strategy · Pricing Transformation",
      title: "Hybrid Usage-Based Pricing Transformation for Enterprise SaaS",
      kpis: [
        { value: "+$9.4M", label: "Incremental Net ARR" },
        { value: "108% → 117%", label: "Net Dollar Retention" },
        { value: "< 1.8%", label: "Pricing-Related Churn" }
      ],
      situation:
        "Veridian Cloud Systems relied on legacy seat-based pricing that penalized customer automation and left high-consumption enterprise accounts under-monetized by up to 35%.",
      approach: [
        "Ran Van Westendorp and conjoint willingness-to-pay surveys across 140 enterprise buyers and champions.",
        "Segmented 1,400+ accounts by compute intensity and workflow adoption to isolate expansion elasticity.",
        "Designed a 3-tier platform base plus metered API consumption blocks, paired with AE commission guardrails."
      ],
      impact:
        "Rolled out across new logos in Q1 and renewals in Q2, expanding Net Dollar Retention by 900 bps and adding $9.4M in net-new ARR within 12 months."
    },
    "ma-valuation": {
      kicker: "M&A · Corporate Finance",
      title: "Buy-Side Valuation & Synergy Model: Regional Logistics Roll-Up",
      kpis: [
        { value: "$115M", label: "Enterprise Value" },
        { value: "21.4%", label: "Base-Case Sponsor IRR" },
        { value: "4.2x → 2.6x", label: "5-Year De-leveraging" }
      ],
      situation:
        "Evaluated a mid-market cold-chain logistics operator as a platform acquisition for a growth-equity thesis amid fluctuating diesel costs and warehouse labor inflation.",
      approach: [
        "Constructed a 3-statement operating and LBO model with toggleable fuel-surcharge pass-through and utilization sensitivities.",
        "Benchmarked EV/EBITDA multiples across 11 precedent logistics transactions (8.5x–11.2x).",
        "Quantified $4.8M in route-density and procurement synergies phased over 24 months post-close."
      ],
      impact:
        "Delivered an investment committee memo recommending a structured earn-out tied to cold-storage occupancy thresholds, protecting downside IRR above 16%."
    },
    "fintech-onboarding": {
      kicker: "Product Strategy · Growth Operations",
      title: "AI-Assisted Underwriting & Merchant Onboarding Funnel Redesign",
      kpis: [
        { value: "+28%", label: "Merchant Activation" },
        { value: "5d → 14h", label: "Time to First Txn" },
        { value: "$4.2M", label: "First-Year Cross-Sell" }
      ],
      situation:
        "44% of approved SMB leads abandoned onboarding during manual KYB/KYC document verification, inflating effective CAC payback beyond 14 months.",
      approach: [
        "Instrumented step-level funnel telemetry in SQL to isolate the highest-friction verification screens.",
        "Co-led a cross-functional squad (Product, Risk, Engineering) to introduce progressive document capture and instant bank-account micro-verification.",
        "Validated changes via a 6-week controlled A/B test across 6,200 new merchant signups."
      ],
      impact:
        "Lifted 14-day activation by 28%, compressed time-to-first-transaction from 5 days to 14 hours, and unlocked $4.2M in incremental SMB lending cross-sell."
    },
    "market-entry": {
      kicker: "Market Entry · National MBA Case Competition",
      title: "ASEAN Decarbonization Grid Storage Entry Strategy",
      kpis: [
        { value: "1st / 36", label: "Competition Placement" },
        { value: "$1.9B", label: "Serviceable Market (2030)" },
        { value: "Yr 3", label: "Cash-Flow Breakeven" }
      ],
      situation:
        "A North American utility-scale battery manufacturer sought a capital-efficient entry path into Southeast Asia’s industrial microgrid market.",
      approach: [
        "Built bottom-up TAM/SAM models for Singapore, Vietnam, and Malaysia weighted by industrial tariff spreads and grid reliability indices.",
        "Assessed regulatory ownership caps and tariff exposure, recommending a local EPC joint-venture over greenfield buildout.",
        "Defined staged capex gates tied to 150 MWh contracted backlog milestones."
      ],
      impact:
        "Awarded 1st Place out of 36 MBA teams by senior partner judges for rigorous capital risk mitigation and actionable 18-month execution roadmap."
    }
  };

  const INSIGHTS = {
    "agentic-pricing": {
      kicker: "Perspective · SaaS Strategy",
      title: "Why Seat-Based Pricing Breaks in the Era of Agentic Workflows",
      sections: [
        {
          heading: "The Structural Mismatch",
          text: "Traditional B2B SaaS monetized headcount growth. When AI agents automate tier-1 support, reconciliation, or outbound research, customers need fewer human seats—creating a perverse ceiling on vendor revenue even as delivered value rises."
        },
        {
          heading: "The Transition Playbook",
          text: "Winning software teams pair a predictable platform fee (for CFO budget certainty) with outcome- or task-unit metering (resolved tickets, processed invoices, qualified meetings). Start by shadow-billing usage metrics for two quarters before renegotiating enterprise contracts."
        }
      ]
    },
    "ai-margins": {
      kicker: "Perspective · Corporate Finance",
      title: "Evaluating AI Gross Margins: Inference Costs vs. Pricing Power",
      sections: [
        {
          heading: "Look Beyond Blended Gross Margin",
          text: "In diligence, blended 70% software margins often mask 35% margins on new AI SKUs driven by heavy LLM token volume and vector retrieval overhead."
        },
        {
          heading: "Three Diligence Questions",
          text: "1) Does the product route simple tasks to smaller distilled models? 2) Is proprietary workflow context creating switching costs? 3) Can price tiers scale faster than compute intensity as customers mature?"
        }
      ]
    },
    "pmi-gtm": {
      kicker: "Perspective · Post-Merger Integration",
      title: "The First 90 Days of Post-Merger GTM Integration",
      sections: [
        {
          heading: "Protect Pipeline Before Optimizing Org Charts",
          text: "Most M&A revenue synergies slip in months 1–3 due to territory confusion and frozen compensation plans. Preserve existing account ownership during the first full quarter while launching targeted cross-sell SPIFFs."
        },
        {
          heading: "Single Source of Customer Truth",
          text: "Prioritize CRM account-ID mapping and unified renewal calendars in the first 30 days so leadership can spot overlapping enterprise relationships early."
        }
      ]
    }
  };

  // ---------------------------------------------------------------------------
  // DOM Helpers
  // ---------------------------------------------------------------------------
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const yearEl = $("#current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---------------------------------------------------------------------------
  // Header Scroll State & Mobile Menu
  // ---------------------------------------------------------------------------
  const headerEl = $(".site-header");
  const menuToggle = $("#menu-toggle");
  const primaryNav = $("#primary-nav");
  const navLinks = $$(".nav-link");

  const updateHeaderScroll = () => {
    headerEl?.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  const closeMobileNav = () => {
    primaryNav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = primaryNav?.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMobileNav));

  // Scroll spy
  const sections = $$("main section[id]");
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((sec) => spyObserver.observe(sec));

  // ---------------------------------------------------------------------------
  // Gradient Palette Switcher (Coral / Cobalt / Plum)
  // ---------------------------------------------------------------------------
  const paletteBtns = $$("[data-set-palette]");
  const savedPalette = localStorage.getItem("mba-lookbook-palette") || "coral";

  const applyPalette = (palette) => {
    document.documentElement.setAttribute("data-palette", palette);
    paletteBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.setPalette === palette);
    });
    localStorage.setItem("mba-lookbook-palette", palette);
  };

  applyPalette(savedPalette);
  paletteBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.setPalette) applyPalette(btn.dataset.setPalette);
    });
  });

  // ---------------------------------------------------------------------------
  // Hero Interactive Showcase Switcher + Subtle Mouse Parallax
  // ---------------------------------------------------------------------------
  const centerpieceVisual = $("#centerpiece-visual");
  const heroWord = $("#hero-giant-word");
  const heroCaption = $("#hero-caption-text");
  const stageLeftBtn = $("#stage-left-btn");
  const stageRightBtn = $("#stage-right-btn");
  const stageDots = $$(".stage-dot");
  const showcaseStage = $("#showcase-stage");

  let activeSlideIndex = 0;

  const updateSideCard = (btn, data) => {
    if (!btn) return;
    const badge = btn.querySelector(".obj-badge");
    const figure = btn.querySelector(".obj-figure");
    const caption = btn.querySelector(".obj-caption");
    if (badge) badge.textContent = data.badge;
    if (figure) figure.textContent = data.figure;
    if (caption) caption.textContent = data.caption;
    btn.dataset.targetSlide = String(data.targetIndex);
  };

  const renderHeroSlide = (index) => {
    activeSlideIndex = index;
    const slide = HERO_SLIDES[index];
    if (!slide) return;

    if (heroWord) {
      heroWord.style.opacity = "0";
      heroWord.style.transform = "translate(-50%, -44%)";
      setTimeout(() => {
        heroWord.textContent = slide.word;
        heroWord.style.opacity = "1";
        heroWord.style.transform = "translate(-50%, -50%)";
      }, 140);
    }

    if (centerpieceVisual) {
      centerpieceVisual.style.opacity = "0";
      centerpieceVisual.style.transform = "scale(0.94)";
      setTimeout(() => {
        centerpieceVisual.innerHTML = slide.svg;
        centerpieceVisual.style.opacity = "1";
        centerpieceVisual.style.transform = "scale(1)";
      }, 140);
    }

    if (heroCaption) heroCaption.textContent = slide.caption;
    updateSideCard(stageLeftBtn, slide.left);
    updateSideCard(stageRightBtn, slide.right);

    stageDots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === index);
    });
  };

  renderHeroSlide(0);

  stageLeftBtn?.addEventListener("click", () => {
    const next = parseInt(stageLeftBtn.dataset.targetSlide || "1", 10);
    renderHeroSlide(next);
  });

  stageRightBtn?.addEventListener("click", () => {
    const next = parseInt(stageRightBtn.dataset.targetSlide || "2", 10);
    renderHeroSlide(next);
  });

  stageDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.dataset.slideIndex || "0", 10);
      renderHeroSlide(idx);
    });
  });

  // Subtle pointer parallax on the floating centerpiece
  showcaseStage?.addEventListener("mousemove", (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = showcaseStage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    if (centerpieceVisual) {
      centerpieceVisual.style.transform = `translate(${x * 14}px, ${y * 10}px)`;
    }
  });

  showcaseStage?.addEventListener("mouseleave", () => {
    if (centerpieceVisual) {
      centerpieceVisual.style.transform = "translate(0, 0)";
    }
  });

  // ---------------------------------------------------------------------------
  // Scroll Reveal & Metric Counters
  // ---------------------------------------------------------------------------
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$("[data-reveal]").forEach((el) => revealObserver.observe(el));

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  $$("[data-count]").forEach((el) => counterObserver.observe(el));

  // ---------------------------------------------------------------------------
  // Filters: Case Studies & Experience
  // ---------------------------------------------------------------------------
  const caseFilterBtns = $$("[data-case-filter]");
  const caseCards = $$("#cases-grid .case-card");

  caseFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.caseFilter;
      caseFilterBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      caseCards.forEach((card) => {
        card.classList.toggle("is-hidden", !(filter === "all" || card.dataset.category === filter));
      });
    });
  });

  const expFilterBtns = $$("[data-exp-filter]");
  const expItems = $$("#experience-list .exp-card");

  expFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.expFilter;
      expFilterBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      expItems.forEach((item) => {
        item.classList.toggle("is-hidden", !(filter === "all" || item.dataset.expType === filter));
      });
    });
  });

  // ---------------------------------------------------------------------------
  // Modals (Case Study, Insights, and Resume)
  // ---------------------------------------------------------------------------
  const detailModal = $("#detail-modal");
  const modalKicker = $("#modal-kicker");
  const modalTitle = $("#modal-title");
  const modalBody = $("#modal-body");
  const modalCloseBtn = $("#modal-close");

  const resumeModal = $("#resume-modal");
  const openResumeBtns = [$("#open-resume-btn"), $("#footer-resume-btn")];
  const resumeCloseBtn = $("#resume-modal-close");
  const printResumeBtn = $("#print-resume-btn");

  let lastFocusedEl = null;

  const openModal = (modal) => {
    lastFocusedEl = document.activeElement;
    modal?.classList.add("open");
    modal?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal?.querySelector(".modal-close")?.focus();
  };

  const closeModal = (modal) => {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl instanceof HTMLElement) lastFocusedEl.focus();
  };

  $$("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.openCase;
      const data = id ? CASE_STUDIES[id] : null;
      if (!data || !modalKicker || !modalTitle || !modalBody) return;

      modalKicker.textContent = data.kicker;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = `
        <div class="modal-kpi-strip">
          ${data.kpis
            .map(
              (kpi) => `
            <div>
              <strong>${kpi.value}</strong>
              <span>${kpi.label}</span>
            </div>`
            )
            .join("")}
        </div>
        <h4>Business Context</h4>
        <p>${data.situation}</p>
        <h4>Analytical Approach</h4>
        <ul>
          ${data.approach.map((step) => `<li>${step}</li>`).join("")}
        </ul>
        <h4>Outcome &amp; Strategic Impact</h4>
        <p>${data.impact}</p>
      `;
      openModal(detailModal);
    });
  });

  $$("[data-open-insight]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.openInsight;
      const data = id ? INSIGHTS[id] : null;
      if (!data || !modalKicker || !modalTitle || !modalBody) return;

      modalKicker.textContent = data.kicker;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = data.sections
        .map((sec) => `<h4>${sec.heading}</h4><p>${sec.text}</p>`)
        .join("");
      openModal(detailModal);
    });
  });

  modalCloseBtn?.addEventListener("click", () => closeModal(detailModal));
  detailModal?.addEventListener("click", (e) => {
    if (e.target === detailModal) closeModal(detailModal);
  });

  openResumeBtns.forEach((btn) => btn?.addEventListener("click", () => openModal(resumeModal)));
  resumeCloseBtn?.addEventListener("click", () => closeModal(resumeModal));
  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeModal(resumeModal);
  });
  printResumeBtn?.addEventListener("click", () => window.print());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (detailModal?.classList.contains("open")) closeModal(detailModal);
      if (resumeModal?.classList.contains("open")) closeModal(resumeModal);
      closeMobileNav();
    }
  });

  // ---------------------------------------------------------------------------
  // Toast & Copy Email
  // ---------------------------------------------------------------------------
  const toastEl = $("#toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  };

  $$(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || "aarav.mehta.mba@example.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard");
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });

  // ---------------------------------------------------------------------------
  // Contact Form Validation
  // ---------------------------------------------------------------------------
  const contactForm = $("#contact-form");
  const nameInput = $("#sender-name");
  const emailInput = $("#sender-email");
  const messageInput = $("#sender-message");
  const errorName = $("#error-name");
  const errorEmail = $("#error-email");
  const errorMessage = $("#error-message");
  const formStatus = $("#form-status");

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const nameVal = nameInput?.value.trim() || "";
    const emailVal = emailInput?.value.trim() || "";
    const msgVal = messageInput?.value.trim() || "";

    if (errorName) errorName.textContent = "";
    if (errorEmail) errorEmail.textContent = "";
    if (errorMessage) errorMessage.textContent = "";
    if (formStatus) formStatus.textContent = "";

    if (nameVal.length < 2) {
      if (errorName) errorName.textContent = "Please enter your name.";
      valid = false;
    }
    if (!isValidEmail(emailVal)) {
      if (errorEmail) errorEmail.textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (msgVal.length < 10) {
      if (errorMessage) errorMessage.textContent = "Please include a short note (10+ characters).";
      valid = false;
    }

    if (!valid) return;

    if (formStatus) {
      formStatus.textContent = `Thanks, ${nameVal}! Your note has been recorded for Aarav Mehta.`;
    }
    showToast("Message sent successfully");
    contactForm.reset();
  });
})();
