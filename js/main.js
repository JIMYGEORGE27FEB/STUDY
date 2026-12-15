/**
 * Jimy George — Static Portfolio Interactions
 * Pure ES6+ Vanilla JavaScript (Zero dependencies)
 */

(() => {
  "use strict";

  const THEME_STORAGE_KEY = "jimy-portfolio-theme";
  const EMAIL_ADDRESS = "jimygeorge27feb@gmail.com";

  const PROJECT_DETAILS = {
    skillpath: {
      category: "Web Application",
      title: "SkillPath Tracker",
      description:
        "A personal skill-building dashboard designed to log daily practice milestones, maintain learning streaks, and review weekly progress without needing a backend server.",
      highlights: [
        "Built entirely with semantic HTML5, CSS Grid, and modular vanilla JavaScript.",
        "Persists goals, practice logs, and streak metrics inside browser LocalStorage.",
        "Includes keyboard-accessible progress cards and light/dark theme support."
      ],
      tech: ["HTML5", "CSS Grid", "Vanilla JS", "LocalStorage"],
      github: "https://github.com/JIMYGEORGE27FEB"
    },
    uikit: {
      category: "Developer Tool",
      title: "Zero-Dependency UI Kit",
      description:
        "A lightweight collection of reusable interface patterns—modals, theme switchers, filterable grids, and accessible form controls—crafted without third-party frameworks.",
      highlights: [
        "CSS custom property tokens enable instant theme switching across components.",
        "Implements ARIA attributes, focus restoration, and Escape-key dismissal.",
        "Zero build step required: drop the stylesheet and script straight into any static site."
      ],
      tech: ["CSS3 Variables", "ARIA", "ES6+", "Flexbox"],
      github: "https://github.com/JIMYGEORGE27FEB"
    },
    sprint: {
      category: "Productivity Tool",
      title: "Focus Sprint Planner",
      description:
        "A distraction-free browser study timer and micro-task queue created to support deliberate skill practice in structured 25-minute blocks.",
      highlights: [
        "Clean visual countdown with audio-free visual cues and session history.",
        "Supports quick task reordering, completion toggles, and session summaries.",
        "Responsive layout tailored for both desktop sidebars and mobile screens."
      ],
      tech: ["HTML5", "CSS3", "Vanilla JS", "Web Storage"],
      github: "https://github.com/JIMYGEORGE27FEB"
    },
    atlas: {
      category: "Learning Resource",
      title: "Learning Atlas Notes",
      description:
        "A curated static knowledge hub organizing web standards, semantic patterns, and structured upskilling checklists for fast daily reference.",
      highlights: [
        "Instant client-side keyword search and category filtering with zero latency.",
        "Includes print-friendly CSS rules for exporting clean cheat sheets.",
        "Designed for rapid scanning and continuous expansion as new skills are learned."
      ],
      tech: ["Semantic HTML", "Search Filter", "Print CSS", "Accessibility"],
      github: "https://github.com/JIMYGEORGE27FEB"
    }
  };

  /* --------------------------------------------------------------------------
     1. Theme Management (localStorage + prefers-color-scheme)
     -------------------------------------------------------------------------- */
  function initTheme() {
    const htmlEl = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const getSavedTheme = () => {
      try {
        return localStorage.getItem(THEME_STORAGE_KEY);
      } catch {
        return null;
      }
    };

    const saveTheme = (theme) => {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
    };

    const applyTheme = (theme) => {
      const resolved = theme === "dark" ? "dark" : "light";
      htmlEl.setAttribute("data-theme", resolved);

      if (toggleBtn) {
        const isDark = resolved === "dark";
        toggleBtn.setAttribute("aria-pressed", String(isDark));
        toggleBtn.setAttribute(
          "aria-label",
          isDark ? "Switch to light theme" : "Switch to dark theme"
        );
      }
    };

    const initialTheme = getSavedTheme() || (mediaQuery.matches ? "dark" : "light");
    applyTheme(initialTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = htmlEl.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        saveTheme(next);
      });
    }

    mediaQuery.addEventListener("change", (event) => {
      if (!getSavedTheme()) {
        applyTheme(event.matches ? "dark" : "light");
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  function initMobileMenu() {
    const menuBtn = document.getElementById("menu-toggle");
    const nav = document.getElementById("primary-nav");
    if (!menuBtn || !nav) return;

    const navLinks = nav.querySelectorAll(".nav-link");

    const setMenuOpen = (open) => {
      nav.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );
    };

    menuBtn.addEventListener("click", () => {
      const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isExpanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(event.target) &&
        !menuBtn.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Active Section Highlighting on Scroll
     -------------------------------------------------------------------------- */
  function initActiveNavHighlight() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".primary-nav .nav-link");
    if (!sections.length || !navLinks.length) return;

    const setActiveLink = (sectionId) => {
      navLinks.forEach((link) => {
        const matches = link.getAttribute("href") === `#${sectionId}`;
        link.classList.toggle("active", matches);
      });
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-35% 0px -55% 0px",
          threshold: 0
        }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  /* --------------------------------------------------------------------------
     4. Smooth Scroll-Reveal Animations
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!revealEls.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js-ready");

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
     5. Filterable Project Cards
     -------------------------------------------------------------------------- */
  function initProjectFilter() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.getAttribute("data-filter");

        filterButtons.forEach((btn) => {
          const isCurrent = btn === button;
          btn.classList.toggle("active", isCurrent);
          btn.setAttribute("aria-pressed", String(isCurrent));
        });

        projectCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const shouldShow = filter === "all" || category === filter;
          card.classList.toggle("is-hidden", !shouldShow);
          if (shouldShow) {
            card.classList.add("is-visible");
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. Project Detail Modal
     -------------------------------------------------------------------------- */
  function initProjectModal() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close");
    const doneBtn = document.getElementById("modal-done-btn");
    const detailButtons = document.querySelectorAll(".project-detail-btn");
    if (!modal || !detailButtons.length) return;

    const categoryEl = document.getElementById("modal-category");
    const titleEl = document.getElementById("modal-title");
    const descEl = document.getElementById("modal-description");
    const highlightsEl = document.getElementById("modal-highlights-list");
    const techEl = document.getElementById("modal-tech");
    const githubEl = document.getElementById("modal-github-link");

    let lastFocusedElement = null;

    const openModal = (projectKey, triggerEl) => {
      const data = PROJECT_DETAILS[projectKey];
      if (!data) return;

      lastFocusedElement = triggerEl || document.activeElement;

      categoryEl.textContent = data.category;
      titleEl.textContent = data.title;
      descEl.textContent = data.description;
      githubEl.setAttribute("href", data.github);

      highlightsEl.innerHTML = "";
      data.highlights.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        highlightsEl.appendChild(li);
      });

      techEl.innerHTML = "";
      data.tech.forEach((tag) => {
        const span = document.createElement("span");
        span.textContent = tag;
        techEl.appendChild(span);
      });

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    const closeModal = () => {
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    };

    detailButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(btn.getAttribute("data-project"), btn);
      });
    });

    closeBtn.addEventListener("click", closeModal);
    doneBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     7. Copy Email Button
     -------------------------------------------------------------------------- */
  function initCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    const copyLabel = document.getElementById("copy-email-label");
    const copyStatus = document.getElementById("copy-status");
    if (!copyBtn || !copyLabel) return;

    let resetTimer = null;

    const showCopiedState = () => {
      copyBtn.classList.add("copied");
      copyLabel.textContent = "Copied!";
      if (copyStatus) {
        copyStatus.textContent = `Copied ${EMAIL_ADDRESS} to clipboard.`;
      }

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.classList.remove("copied");
        copyLabel.textContent = "Copy";
      }, 2200);
    };

    copyBtn.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(EMAIL_ADDRESS);
          showCopiedState();
          return;
        }
      } catch {
        // Fall through to legacy textarea fallback
      }

      const helper = document.createElement("textarea");
      helper.value = EMAIL_ADDRESS;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand("copy");
        showCopiedState();
      } finally {
        document.body.removeChild(helper);
      }
    });
  }

  /* --------------------------------------------------------------------------
     8. Contact Form Validation & mailto: Submission
     -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");
    if (!form || !statusEl) return;

    const fields = {
      name: {
        input: document.getElementById("sender-name"),
        error: document.getElementById("error-name"),
        validate: (val) => (val.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).")
      },
      email: {
        input: document.getElementById("sender-email"),
        error: document.getElementById("error-email"),
        validate: (val) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
            ? ""
            : "Please enter a valid email address."
      },
      subject: {
        input: document.getElementById("sender-subject"),
        error: document.getElementById("error-subject"),
        validate: (val) => (val.trim().length >= 3 ? "" : "Please enter a brief subject.")
      },
      message: {
        input: document.getElementById("sender-message"),
        error: document.getElementById("error-message"),
        validate: (val) =>
          val.trim().length >= 10 ? "" : "Please write a message of at least 10 characters."
      }
    };

    const validateField = (fieldKey) => {
      const { input, error, validate } = fields[fieldKey];
      const errorMessage = validate(input.value);
      error.textContent = errorMessage;
      input.classList.toggle("invalid", Boolean(errorMessage));
      input.setAttribute("aria-invalid", String(Boolean(errorMessage)));
      return !errorMessage;
    };

    Object.keys(fields).forEach((key) => {
      fields[key].input.addEventListener("input", () => {
        if (fields[key].input.classList.contains("invalid")) {
          validateField(key);
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      statusEl.textContent = "";
      statusEl.classList.remove("error");

      const results = Object.keys(fields).map((key) => validateField(key));
      const isValid = results.every(Boolean);

      if (!isValid) {
        statusEl.textContent = "Please fix the highlighted fields before sending.";
        statusEl.classList.add("error");
        const firstInvalid = Object.values(fields).find((f) =>
          f.input.classList.contains("invalid")
        );
        if (firstInvalid) firstInvalid.input.focus();
        return;
      }

      const senderName = fields.name.input.value.trim();
      const senderEmail = fields.email.input.value.trim();
      const subject = fields.subject.input.value.trim();
      const message = fields.message.input.value.trim();

      const mailtoBody = `Hi Jimy,\n\n${message}\n\n---\nFrom: ${senderName}\nEmail: ${senderEmail}`;
      const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(mailtoBody)}`;

      const mailLink = document.createElement("a");
      mailLink.href = mailtoUrl;
      mailLink.style.display = "none";
      document.body.appendChild(mailLink);
      mailLink.click();
      document.body.removeChild(mailLink);

      statusEl.textContent =
        "Your email client has been opened with your message prefilled. Thank you for reaching out!";
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     9. Dynamic Footer Year
     -------------------------------------------------------------------------- */
  function initFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* --------------------------------------------------------------------------
     Initialize Everything on DOM Ready
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileMenu();
    initActiveNavHighlight();
    initScrollReveal();
    initProjectFilter();
    initProjectModal();
    initCopyEmail();
    initContactForm();
    initFooterYear();
  });
})();
