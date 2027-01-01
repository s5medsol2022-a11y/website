// AITR-01 static website interactions

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const yearEl = document.getElementById("year");

  // Auto-update footer year
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Header scroll shadow
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile navigation toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav link highlighting based on scroll position
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));

  // Subtle scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Interactive System Architecture inspector
  const archInfo = {
    "mounted-us": {
      tag: "Input Module 01",
      title: "Mounted Ultrasound",
      desc: "Integrated fixed ultrasound imaging arm positioned at the head end of the platform for high-resolution abdominal, thoracic, and trauma FAST examinations without crowding the patient deck."
    },
    "handheld-us": {
      tag: "Input Module 02",
      title: "Handheld Ultrasound",
      desc: "Dockable portable ultrasound probe enabling responders to perform rapid bedside or on-scene scans around the patient's body, streaming imagery directly to the AI unit."
    },
    monitor: {
      tag: "Input Module 03",
      title: "Patient Monitor",
      desc: "Continuous multiparameter monitoring capturing ECG, SpO₂, blood pressure (BP), and temperature so vital trends are analyzed alongside ultrasound findings."
    },
    "ai-core": {
      tag: "Central Intelligence",
      title: "AI Processing Unit",
      desc: "Ingests ultrasound frames and continuous patient monitor signals onboard, assisting responders in detecting internal injuries and generating structured triage insights even before arriving at the hospital."
    },
    dashboard: {
      tag: "Output Module 01",
      title: "Patient Dashboard & Reports",
      desc: "Presents clear waveforms, annotated scan findings, and downloadable clinical summaries on the dual display so trauma teams can review status at a glance."
    },
    transfer: {
      tag: "Output Module 02",
      title: "Hospital Data Transfer",
      desc: "Transmits encrypted patient records, vitals, and diagnostic images ahead of arrival via 4G/5G, Wi-Fi, or Ethernet so receiving emergency rooms are prepared."
    },
    alerts: {
      tag: "Output Module 03",
      title: "Alerts & Notifications",
      desc: "Triggers timely visual and audible warnings when vital signs cross critical thresholds or when the AI flags suspected internal trauma requiring immediate action."
    }
  };

  const archButtons = document.querySelectorAll("[data-arch]");
  const detailTag = document.getElementById("archDetailTag");
  const detailTitle = document.getElementById("archDetailTitle");
  const detailDesc = document.getElementById("archDetailDesc");

  archButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-arch");
      const info = archInfo[key];
      if (!info) return;

      archButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      detailTag.textContent = info.tag;
      detailTitle.textContent = info.title;
      detailDesc.textContent = info.desc;
    });
  });

  // Poster reference lightbox modal
  const posterModal = document.getElementById("posterModal");
  const openBtns = document.querySelectorAll("[data-open-poster]");
  const closeBtns = document.querySelectorAll("[data-close-poster]");

  const openModal = () => {
    posterModal.classList.add("open");
    posterModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    posterModal.classList.remove("open");
    posterModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openBtns.forEach((btn) => btn.addEventListener("click", openModal));
  closeBtns.forEach((btn) => btn.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && posterModal.classList.contains("open")) {
      closeModal();
    }
  });

  // Live contact form handler via Web3Forms
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const submitBtn = document.getElementById("contactSubmitBtn");

  function showFormError(msg) {
    feedback.textContent = msg;
    feedback.className = "form-feedback show";
    feedback.style.background = "#fef2f2";
    feedback.style.color = "#991b1b";
    feedback.style.border = "1px solid #fecaca";
  }

  if (form && feedback) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const interest = form.interest.value;
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        showFormError("Please fill in your name, email address, and message.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormError("Please enter a valid email address.");
        return;
      }

      const defaultBtnText = submitBtn ? submitBtn.textContent : "Send Inquiry";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      feedback.removeAttribute("style");
      feedback.className = "form-feedback";

      try {
        const formData = new FormData(form);
        formData.set("subject", `S5MedSols Inquiry (${interest}) — ${name}`);

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });
        const data = await response.json();

        if (response.ok && data.success) {
          feedback.removeAttribute("style");
          feedback.className = "form-feedback show success";
          feedback.innerHTML =
            `Thank you, <strong>${escapeHtml(name)}</strong>! Your inquiry regarding ` +
            `<em>${escapeHtml(interest)}</em> has been sent. We'll get back to you soon.`;
          form.reset();
        } else {
          showFormError(data.message || "Could not send your inquiry. Please try again.");
        }
      } catch (err) {
        showFormError("Network error while sending your inquiry. Please check your connection and try again.");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = defaultBtnText;
        }
      }
    });
  }

  // Topic Tab Switcher (AITR-01 | Microplastics)
  const tabButtons = document.querySelectorAll(".topic-tab[data-tab-target]");
  const tabTriggers = document.querySelectorAll("[data-tab-target]");
  const tabPanels = {
    aitr: document.getElementById("tab-aitr"),
    microplastics: document.getElementById("tab-microplastics")
  };
  const topicNavLinks = document.querySelectorAll(".nav-links a[data-nav-topic]");

  function activateTab(topic, { scrollTop = true, updateHash = true } = {}) {
    if (!tabPanels[topic]) return;

    Object.entries(tabPanels).forEach(([key, panel]) => {
      const isMatch = key === topic;
      panel.hidden = !isMatch;
      panel.classList.toggle("is-active", isMatch);
    });

    tabButtons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-tab-target") === topic;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    topicNavLinks.forEach((link) => {
      link.hidden = link.getAttribute("data-nav-topic") !== topic;
      link.classList.remove("active");
    });

    // Ensure reveal animations trigger cleanly inside the newly visible tab
    tabPanels[topic].querySelectorAll(".reveal").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        el.classList.add("visible");
      }
    });

    if (navLinks && menuToggle) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    if (updateHash) {
      const targetHash = topic === "microplastics" ? "#microplastics" : "#trauma-rescue";
      if (window.location.hash !== targetHash) {
        history.replaceState(null, "", targetHash);
      }
    }

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  tabTriggers.forEach((el) => {
    el.addEventListener("click", (e) => {
      const target = el.getAttribute("data-tab-target");
      if (!target) return;
      if (el.tagName === "A") {
        e.preventDefault();
      }
      activateTab(target, { scrollTop: true, updateHash: true });
    });
  });

  // Preset contact dropdown interest from CTA buttons
  document.querySelectorAll("[data-preset-interest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const select = document.getElementById("interest");
      const val = btn.getAttribute("data-preset-interest");
      if (select && val) {
        select.value = val;
      }
    });
  });

  // Support direct hash links (#trauma / #aitr / #specs / etc.); default to Microplastics
  const initialHash = window.location.hash.replace("#", "");
  const traumaHashes = ["home", "aitr", "trauma", "capabilities", "specs", "architecture", "advantages", "applications", "plan"];
  if (traumaHashes.includes(initialHash)) {
    activateTab("aitr", { scrollTop: false, updateHash: false });
  } else {
    activateTab("microplastics", { scrollTop: false, updateHash: false });
  }

  // Interactive Microplastics Closed-Loop Workflow inspector
  const mpFlowInfo = {
    prefilter: {
      tag: "Stage 01 — Intake",
      title: "5 mm Pre-Filter",
      desc: "Raw water is pumped through a 5 mm pre-filter at a fixed, measured flow rate to remove coarse debris while allowing microplastics (<5 mm) into the sensing cell."
    },
    inlet: {
      tag: "Stage 02 — Sensing",
      title: "Inlet Dual-Mode Sensor Cell",
      desc: "Each particle passing through is measured at two electrical frequencies (magnitude and phase, kHz–low MHz) and imaged between crossed polarisers—requiring zero chemical dyes."
    },
    coagulation: {
      tag: "Stage 03 — Active Treatment",
      title: "Electrocoagulation Chamber",
      desc: "Water flows past aluminium anodes governed by Faraday's law. Generated Al(OH)₃ neutralises surface charge and forms flocs that trap microplastic particles. Current scales live with incoming load."
    },
    separation: {
      tag: "Stage 04 — Capture",
      title: "Floc Separation Stage",
      desc: "Microplastic-laden flocs are removed continuously by gravity settling and surface skimming, or via a compact cartridge filter stage."
    },
    outlet: {
      tag: "Stage 05 — Verification",
      title: "Outlet Verification Sensor",
      desc: "Re-counts remaining particles in the treated water. If above the target limit, the controller increases current or recirculates water; if well below, it lowers current to save energy and electrode life."
    },
    controller: {
      tag: "Control Core",
      title: "Edge Controller (ML Fusion & PID)",
      desc: "Extracts particle size (ΔZ), high-to-low frequency ratio, birefringence brightness, and shape class to label each particle as plastic or non-plastic. Calculates live load (particles/L), adjusts coagulation current I = f(load, flow), triggers periodic polarity reversal to reduce passivation, and logs energy-per-litre metrics."
    }
  };

  const mpButtons = document.querySelectorAll("[data-mp-step]");
  const mpTag = document.getElementById("mpDetailTag");
  const mpTitle = document.getElementById("mpDetailTitle");
  const mpDesc = document.getElementById("mpDetailDesc");

  mpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-mp-step");
      const info = mpFlowInfo[key];
      if (!info) return;

      mpButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      mpTag.textContent = info.tag;
      mpTitle.textContent = info.title;
      mpDesc.textContent = info.desc;
    });
  });

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };
      return map[ch];
    });
  }
});
