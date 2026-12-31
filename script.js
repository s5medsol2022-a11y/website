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

  // Static-friendly contact form handler
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  if (form && feedback) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const interest = form.interest.value;
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        feedback.textContent = "Please fill in your name, email address, and message.";
        feedback.className = "form-feedback show";
        feedback.style.background = "#fef2f2";
        feedback.style.color = "#991b1b";
        feedback.style.border = "1px solid #fecaca";
        return;
      }

      // Reset custom error styles and show confirmation
      feedback.removeAttribute("style");
      feedback.className = "form-feedback show success";
      feedback.innerHTML =
        `Thank you, <strong>${escapeHtml(name)}</strong>! Your inquiry regarding ` +
        `<em>${escapeHtml(interest)}</em> is ready. Connect Formspree, Web3Forms, or Netlify Forms in ` +
        `<code>index.html</code> to receive live submissions by email.`;
      form.reset();
    });
  }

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
