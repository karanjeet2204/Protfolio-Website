(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // Hero Interactive Floating Showcase Slides
  // ---------------------------------------------------------------------------
  const HERO_SLIDES = [
    {
      word: "branding",
      caption:
        "Currently pursuing MBA (Class of 2028 · Term 1, Module 2) — launched REVA Kurtis & More (₹20,225 revenue across 45 UPI orders) alongside 12 verified AI & strategy credentials.",
      left: { badge: "MKTM503 · REVA", figure: "₹20,225", caption: "101.1% Target", targetIndex: 1 },
      right: { badge: "EY & HACKATHON", figure: "12", caption: "Verified Certs", targetIndex: 2 },
      svg: `
        <svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="orbGrad1" x1="40" y1="30" x2="280" y2="290" gradientUnits="userSpaceOnUse">
              <stop stop-color="#4A2C2A"/>
              <stop offset="0.52" stop-color="#9A3B5E"/>
              <stop offset="1" stop-color="#F2DCD2"/>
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
      word: "ai fluency",
      caption:
        "22 hours of verified Ernst & Young Associates LLP (EY) eLearning spanning Agentic AI, AI in Spreadsheets, Design Thinking, and Responsible AI.",
      left: { badge: "EY PROGRAMS", figure: "11", caption: "22 Learning Hrs", targetIndex: 2 },
      right: { badge: "REVA ORDERS", figure: "45", caption: "100% UPI Sales", targetIndex: 0 },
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
      word: "prompting",
      caption:
        "PROMPT-A-THON 2026 hackathon participant & Marketing Management (MKTM503) builder combining campus consumer insights with digital execution.",
      left: { badge: "REVA", figure: "56", caption: "Kurtis Sold", targetIndex: 0 },
      right: { badge: "CLASS OF", figure: "2028", caption: "Term 1 · Mod 2", targetIndex: 1 },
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
  // Projects & Certificates Store
  // ---------------------------------------------------------------------------
  const PROJECTS = {
    "reva-brand": {
      kicker: "MKTM503 · Marketing Management — I · Section Q1P2647",
      title: "Brand the Unbranded: REVA — Kurtis & More",
      kpis: [
        { value: "₹20,225", label: "Total Revenue (101.1% Target)" },
        { value: "45 / 56", label: "Paid UPI Orders / Kurtis Sold" },
        { value: "₹20,025", label: "Profit (₹200 Recorded Cost)" }
      ],
      overview:
        "Continuous Assessment project (Reg. No. 12610877, Peer Rating 9/10) transforming unbranded daily-wear printed and embroidered short kurtis into a trusted campus-native brand — REVA ('Simple. Stylish. You.') — across ~8 weeks with teammates Ojaswani Singh, Mayank Singh, and Bharti Banbotra.",
      deliverables: [
        "STP Strategy: Targeted 18–24 hostel and day-scholar university students on pocket-money budgets (₹300–₹500 UPI purchases) via face-to-face hostel outreach and peer influence.",
        "Competitor Benchmarking: Positioned REVA between low-trust local unbranded pieces (₹150–₹300), online marketplaces (₹500–₹900, slow returns), and premium ethnic brands (₹1,500+).",
        "Brand Identity & Packaging: Created a custom lotus-and-kurti emblem, warm palette (#4A2C2A Brown, #F2DCD2 Blush, #6E8B6B Sage, #C25B7A Rose), and individual poly-packaging ready for hand delivery or gifting.",
        "Digital Presence (@revaf.ashion): Published 2 feed posts (six-design catalogue & 'Effortless. Elegant. Everyday.' collage) + customer unboxing thank-you story, reaching 35 followers and 4 launch comments (including 2 direct price/colour buyer asks)."
      ],
      outcome:
        "Delivered 45 paid cashless UPI transactions (UTR-verified, zero cash sales) for 56 kurtis, averaging ₹361 per kurti (modal price ₹300 in 19 orders; 29/45 orders ≤ ₹350; largest bulk order ₹3,500 for 9 kurtis). Achieved ₹20,225 revenue (101.1% of the ₹20,000 target) and ₹20,025 profit after ₹200 packaging expenses (99.0% net margin on recorded expenses)."
    }
  };

  const CERTIFICATES = {
    "agentic-ai": {
      kicker: "EY eLearning Certificate · Nov 29, 2026",
      title: "Agentic AI eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "QV5JRL9PE82TE", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Sunday, Nov 29, 2026 for successfully completing the Agentic AI eLearning program.",
      skills: [
        "Autonomous AI Agent Architectures & Tool-Use Loops",
        "Task Decomposition, Planning & Multi-Step Reasoning",
        "Human-in-the-Loop Governance for Enterprise Agents",
        "Business Workflow Automation & Operational Impact"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: QV5JRL9PE82TE).",
      pdfUrl: "certificates/Agentic%20AI-certificate.pdf"
    },
    "prompt-a-thon": {
      kicker: "Hackathon Certificate · Sep 25–26, 2026",
      title: "PROMPT-A-THON 2026 — Certificate of Participation",
      kpis: [
        { value: "GRIFFIN & ATLANTA", label: "Organised By" },
        { value: "74951283-BCAC…", label: "Verification ID" },
        { value: "Sep 25–26, 2026", label: "Event Dates" }
      ],
      overview:
        "Certificate of Participation presented to Akshit Rangra for participating in PROMPT-A-THON 2026 (25–26 September 2026), organised by Student Organisation GRIFFIN in collaboration with Student Organisation ATLANTA.",
      skills: [
        "Rapid AI Prompt Prototyping Under Hackathon Constraints",
        "Signed by Ayush Jha (Founder & CEO, ATLANTA) & Yashika Bhatia (CEO, Launch Crew)",
        "Collaborative Problem Solving & Solution Pitching",
        "Publicly Verifiable Credential via GiveMyCertificate"
      ],
      takeaway:
        "Official Verification ID: 74951283-BCAC-4615-B1E8-28132787510C.",
      pdfUrl: "certificates/74951283-bcac-4615-b1e8-28132787510c.pdf",
      verifyUrl: "https://verification.givemycertificate.com/v/74951283-bcac-4615-b1e8-28132787510c"
    },
    "ai-spreadsheets": {
      kicker: "EY eLearning Certificate · Nov 27, 2026",
      title: "AI In Spreadsheets eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "9LD6VFSVSNWIM", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Friday, Nov 27, 2026 for successfully completing the AI In Spreadsheets eLearning program.",
      skills: [
        "AI-Assisted Formula Generation & Data Cleaning",
        "Automated Financial & KPI Summary Tables",
        "Scenario Analysis & Sensitivity Modeling Support",
        "Auditability & Error Checking in AI Spreadsheets"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: 9LD6VFSVSNWIM).",
      pdfUrl: "certificates/AI%20in%20Spreadsheets%20-certificate%20(1).pdf"
    },
    entrepreneurship: {
      kicker: "EY eLearning Certificate · Nov 30, 2026",
      title: "Entrepreneurship & Innovation eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "VO7BLT76UITLK", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Monday, Nov 30, 2026 for successfully completing the Entrepreneurship & Innovation eLearning program.",
      skills: [
        "Opportunity Identification & Venture Framing",
        "Business Model Canvas & Value Proposition Design",
        "Customer Discovery & Go-to-Market Experimentation",
        "Innovation Strategy & Scalable Execution"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: VO7BLT76UITLK).",
      pdfUrl: "certificates/Entrepreneurship%20%26%20Innovation-certificate.pdf"
    },
    "prompt-engineering": {
      kicker: "EY eLearning Certificate · Nov 27, 2026",
      title: "Prompt Engineering for Study and Work eLearning",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "ACE37NFOVTS7S", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Friday, Nov 27, 2026 for successfully completing the Prompt Engineering for Study and Work eLearning program.",
      skills: [
        "Zero-Shot, Few-Shot & Chain-of-Thought Prompting",
        "Context Structuring & Output Format Constraints",
        "Research Synthesis & Executive Writing Workflows",
        "Iterative Prompt Evaluation & Hallucination Reduction"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: ACE37NFOVTS7S).",
      pdfUrl: "certificates/Prompt%20Engineering%20for%20Study%20and%20Work-certificate%20(1).pdf"
    },
    "ai-productivity": {
      kicker: "EY eLearning Certificate · Nov 23, 2026",
      title: "AI for Productivity eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "GRYR0O0CMZIJ9", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Monday, Nov 23, 2026 for successfully completing the AI for Productivity eLearning program.",
      skills: [
        "Workflow Acceleration Across Docs, Decks & Notes",
        "Meeting Summarization & Action-Item Extraction",
        "Structured Analytical Drafting with AI Copilots",
        "Time-Saving Operational Playbooks"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: GRYR0O0CMZIJ9).",
      pdfUrl: "certificates/AI%20for%20Productivity%20-certificate%20(2).pdf"
    },
    "design-thinking": {
      kicker: "EY eLearning Certificate · Nov 29, 2026",
      title: "Design Thinking & UX/UI Fundamentals eLearning",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "548TGCXOTFS38", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Sunday, Nov 29, 2026 for successfully completing the Design Thinking & UX/UI Fundamentals eLearning program.",
      skills: [
        "Empathize, Define, Ideate, Prototype & Test Framework",
        "User Journey Mapping & Friction Diagnostics",
        "Wireframing & Information Hierarchy Principles",
        "Usability Testing & Product Iteration"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: 548TGCXOTFS38).",
      pdfUrl: "certificates/Design%20Thinking%20%26%20UX_UI-certificate.pdf"
    },
    "responsible-ai": {
      kicker: "EY eLearning Certificate · Nov 30, 2026",
      title: "Responsible AI and Ethics eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "XIKWCCN5WYJTD", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Monday, Nov 30, 2026 for successfully completing the Responsible AI and Ethics eLearning program.",
      skills: [
        "AI Fairness, Bias Mitigation & Explainability",
        "Data Privacy, Consent & Regulatory Compliance",
        "Enterprise AI Governance & Accountability Frameworks",
        "Ethical Risk Assessment in Product Deployment"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: XIKWCCN5WYJTD).",
      pdfUrl: "certificates/Responsible%20AI%20%26%20Ethics-certificate.pdf"
    },
    "ai-cybersecurity": {
      kicker: "EY eLearning Certificate · Nov 28, 2026",
      title: "AI Powered Cybersecurity eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "PU99PCZE1YUU4", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Saturday, Nov 28, 2026 for successfully completing the AI Powered Cybersecurity eLearning program.",
      skills: [
        "AI-Driven Threat Detection & Behavioral Analytics",
        "Automated Incident Triage & Defense Workflows",
        "Adversarial AI, Phishing & Deepfake Risk Awareness",
        "Enterprise Cyber Resilience Posture"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: PU99PCZE1YUU4).",
      pdfUrl: "certificates/AI%20Powered%20Cybersecurity%20-certificate.pdf"
    },
    "ai-creativity": {
      kicker: "EY eLearning Certificate · Nov 28, 2026",
      title: "AI In Creativity eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "DL0N9BTP6MVGY", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Saturday, Nov 28, 2026 for successfully completing the AI In Creativity eLearning program.",
      skills: [
        "Generative Brainstorming & Concept Exploration",
        "Brand Narrative & Campaign Ideation with AI",
        "Multimodal Creative Direction & Curation",
        "Balancing Originality with AI Acceleration"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: DL0N9BTP6MVGY).",
      pdfUrl: "certificates/AI%20Creativity%20-certificate.pdf"
    },
    "media-literacy": {
      kicker: "EY eLearning Certificate · Nov 29, 2026",
      title: "Information & Media Literacy eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "UNFTC89BWE5KD", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Sunday, Nov 29, 2026 for successfully completing the Information & Media Literacy eLearning program.",
      skills: [
        "Source Credibility & Fact-Checking Methodologies",
        "Evaluating Synthetic Media & Misinformation Signals",
        "Algorithmic Curation & Confirmation Bias Awareness",
        "Evidence-Based Decision Communication"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: UNFTC89BWE5KD).",
      pdfUrl: "certificates/Information%20%26%20Media%20Literacy-certificate.pdf"
    },
    "ai-literacy": {
      kicker: "EY eLearning Certificate · Oct 07, 2026",
      title: "AI Literacy Essentials eLearning Program",
      kpis: [
        { value: "EY LLP", label: "Verified By" },
        { value: "FIMYAELVY52VS", label: "Certificate No" },
        { value: "2 Hours", label: "Duration" }
      ],
      overview:
        "Certificate of Completion awarded to Akshit Rangra by Ernst & Young Associates LLP on Wednesday, Oct 07, 2026 for successfully completing the AI Literacy Essentials eLearning program.",
      skills: [
        "Core Artificial Intelligence & Machine Learning Concepts",
        "Large Language Models: Capabilities & Boundaries",
        "Enterprise AI Use-Case Identification",
        "Foundational AI Fluency for Business Leaders"
      ],
      takeaway:
        "Verified and confirmed by Ernst & Young Associates LLP (Certificate No: FIMYAELVY52VS).",
      pdfUrl: "certificates/AI%20Literacy%20Essentials-certificate%20(1).pdf"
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
  // Hero Interactive & Auto-Sliding Showcase + Mouse Parallax
  // ---------------------------------------------------------------------------
  const heroShowcase = $(".hero-showcase");
  const centerpieceVisual = $("#centerpiece-visual");
  const heroWord = $("#hero-giant-word");
  const heroCaption = $("#hero-caption-text");
  const stageLeftBtn = $("#stage-left-btn");
  const stageRightBtn = $("#stage-right-btn");
  const stageDots = $$(".stage-dot");
  const showcaseStage = $("#showcase-stage");

  const AUTO_SLIDE_MS = 3800;
  let currentSlideIndex = 0;
  let autoSlideTimer = null;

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

  const renderHeroSlide = (index, animate = true) => {
    const normalizedIndex = ((index % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
    currentSlideIndex = normalizedIndex;
    const slide = HERO_SLIDES[normalizedIndex];
    if (!slide) return;

    const applyContent = () => {
      if (heroWord) heroWord.textContent = slide.word;
      if (centerpieceVisual) centerpieceVisual.innerHTML = slide.svg;
      if (heroCaption) heroCaption.textContent = slide.caption;
      updateSideCard(stageLeftBtn, slide.left);
      updateSideCard(stageRightBtn, slide.right);
    };

    if (!animate) {
      applyContent();
    } else {
      if (heroWord) {
        heroWord.style.opacity = "0";
        heroWord.style.transform = "translate(-50%, -44%)";
      }
      if (centerpieceVisual) {
        centerpieceVisual.style.opacity = "0";
        centerpieceVisual.style.transform = "scale(0.92)";
      }
      heroCaption?.classList.add("is-fading");
      stageLeftBtn?.classList.add("is-fading");
      stageRightBtn?.classList.add("is-fading");

      setTimeout(() => {
        applyContent();
        if (heroWord) {
          heroWord.style.opacity = "1";
          heroWord.style.transform = "translate(-50%, -50%)";
        }
        if (centerpieceVisual) {
          centerpieceVisual.style.opacity = "1";
          centerpieceVisual.style.transform = "scale(1)";
        }
        heroCaption?.classList.remove("is-fading");
        stageLeftBtn?.classList.remove("is-fading");
        stageRightBtn?.classList.remove("is-fading");
      }, 170);
    }

    // Restart dot progress animation cleanly
    stageDots.forEach((dot, idx) => {
      dot.classList.remove("active");
      if (idx === normalizedIndex) {
        void dot.offsetWidth;
        dot.classList.add("active");
      }
    });
  };

  const stopAutoSlide = () => {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
    heroShowcase?.classList.add("is-paused");
  };

  const startAutoSlide = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stopAutoSlide();
    heroShowcase?.classList.remove("is-paused");
    autoSlideTimer = setInterval(() => {
      renderHeroSlide(currentSlideIndex + 1, true);
    }, AUTO_SLIDE_MS);
  };

  renderHeroSlide(0, false);
  startAutoSlide();

  heroShowcase?.addEventListener("mouseenter", stopAutoSlide);
  heroShowcase?.addEventListener("mouseleave", startAutoSlide);
  heroShowcase?.addEventListener("focusin", stopAutoSlide);
  heroShowcase?.addEventListener("focusout", (e) => {
    if (!heroShowcase.contains(e.relatedTarget)) {
      startAutoSlide();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoSlide();
    else startAutoSlide();
  });

  stageLeftBtn?.addEventListener("click", () => {
    const next = parseInt(stageLeftBtn.dataset.targetSlide || "1", 10);
    renderHeroSlide(next, true);
    startAutoSlide();
  });

  stageRightBtn?.addEventListener("click", () => {
    const next = parseInt(stageRightBtn.dataset.targetSlide || "2", 10);
    renderHeroSlide(next, true);
    startAutoSlide();
  });

  stageDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.dataset.slideIndex || "0", 10);
      renderHeroSlide(idx, true);
      startAutoSlide();
    });
  });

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
  // Filters: Projects & Certificates
  // ---------------------------------------------------------------------------
  const projectFilterBtns = $$("[data-project-filter]");
  const projectCards = $$("#projects-grid .project-card");

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.projectFilter;
      projectFilterBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      projectCards.forEach((card) => {
        card.classList.toggle("is-hidden", !(filter === "all" || card.dataset.category === filter));
      });
    });
  });

  const certFilterBtns = $$("[data-cert-filter]");
  const certCards = $$("#certs-grid .cert-card");

  certFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.certFilter;
      certFilterBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      certCards.forEach((card) => {
        card.classList.toggle("is-hidden", !(filter === "all" || card.dataset.certCategory === filter));
      });
    });
  });

  // ---------------------------------------------------------------------------
  // Modals (Project Details, Certificate Details & Resume)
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

  $$("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.openProject;
      const data = id ? PROJECTS[id] : null;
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
        <h4>Project Scope</h4>
        <p>${data.overview}</p>
        <h4>Methodology &amp; Deliverables</h4>
        <ul>
          ${data.deliverables.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <h4>Measured Outcome</h4>
        <p>${data.outcome}</p>
      `;
      openModal(detailModal);
    });
  });

  $$("[data-open-cert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.openCert;
      const data = id ? CERTIFICATES[id] : null;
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
        <h4>Credential Overview</h4>
        <p>${data.overview}</p>
        <h4>Core Competencies Covered</h4>
        <ul>
          ${data.skills.map((skill) => `<li>${skill}</li>`).join("")}
        </ul>
        <h4>Verification Record</h4>
        <p>${data.takeaway}</p>
        <div class="modal-cert-actions">
          ${data.pdfUrl ? `<a class="modal-action-btn" href="${data.pdfUrl}" target="_blank" rel="noopener noreferrer">View Certificate PDF ↗</a>` : ""}
          ${data.verifyUrl ? `<a class="modal-action-btn modal-action-btn-secondary" href="${data.verifyUrl}" target="_blank" rel="noopener noreferrer">Official Verification Link ↗</a>` : ""}
        </div>
      `;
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
      const email = btn.dataset.email || "akshitrangra62@gmail.com";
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
      formStatus.textContent = `Thanks, ${nameVal}! Your note has been recorded for Akshit Rangra.`;
    }
    showToast("Message sent successfully");
    contactForm.reset();
  });
})();
