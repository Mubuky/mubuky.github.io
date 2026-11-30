(function () {
  "use strict";

  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     Theme toggle (Light / Dark)
     ------------------------------------------------------------------------ */
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const colorSchemeMedia = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

  function getStoredTheme() {
    try {
      const value = localStorage.getItem("theme");
      return value === "dark" || value === "light" ? value : null;
    } catch (e) {
      return null;
    }
  }

  function applyTheme(theme, persist) {
    const resolved = theme === "dark" ? "dark" : "light";
    root.dataset.theme = resolved;

    if (persist) {
      try {
        localStorage.setItem("theme", resolved);
      } catch (e) {}
    }

    if (themeToggle) {
      const isDark = resolved === "dark";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      themeToggle.setAttribute(
        "title",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  const initialTheme =
    root.dataset.theme ||
    getStoredTheme() ||
    (colorSchemeMedia && colorSchemeMedia.matches ? "dark" : "light");
  applyTheme(initialTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  if (colorSchemeMedia && typeof colorSchemeMedia.addEventListener === "function") {
    colorSchemeMedia.addEventListener("change", (event) => {
      if (!getStoredTheme()) {
        applyTheme(event.matches ? "dark" : "light", false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Greedy Navigation (Vanilla JS replacement for jquery.greedy-navigation)
     ------------------------------------------------------------------------ */
  const nav = document.getElementById("site-nav");
  if (nav) {
    const btn = nav.querySelector(".greedy-nav__toggle");
    const vlinks = nav.querySelector(".visible-links");
    const hlinks = nav.querySelector(".hidden-links");
    const breaks = [];

    if (btn && vlinks && hlinks) {
      function closeMenu() {
        hlinks.classList.add("hidden");
        btn.classList.remove("close");
        btn.setAttribute("aria-expanded", "false");
      }

      function updateNav() {
        const navWidth = nav.clientWidth;
        const btnWidth = btn.classList.contains("hidden") ? 0 : btn.offsetWidth + 16;
        const availableSpace = Math.max(0, navWidth - btnWidth);

        if (vlinks.scrollWidth > availableSpace && vlinks.children.length > 1) {
          breaks.push(vlinks.scrollWidth);
          hlinks.prepend(vlinks.lastElementChild);
          btn.classList.remove("hidden");
        } else if (breaks.length > 0 && availableSpace > breaks[breaks.length - 1]) {
          vlinks.append(hlinks.firstElementChild);
          breaks.pop();
        }

        if (breaks.length < 1) {
          btn.classList.add("hidden");
          closeMenu();
        }

        btn.setAttribute("count", String(breaks.length));

        const updatedBtnWidth = btn.classList.contains("hidden") ? 0 : btn.offsetWidth + 16;
        if (vlinks.scrollWidth > Math.max(0, nav.clientWidth - updatedBtnWidth) && vlinks.children.length > 1) {
          updateNav();
        }
      }

      btn.addEventListener("click", () => {
        const isOpen = !hlinks.classList.contains("hidden");
        hlinks.classList.toggle("hidden", isOpen);
        btn.classList.toggle("close", !isOpen);
        btn.setAttribute("aria-expanded", String(!isOpen));
      });

      hlinks.addEventListener("click", (event) => {
        if (event.target.closest("a")) closeMenu();
      });

      document.addEventListener("click", (event) => {
        if (!nav.contains(event.target) && !hlinks.classList.contains("hidden")) {
          closeMenu();
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !hlinks.classList.contains("hidden")) {
          closeMenu();
          btn.focus();
        }
      });

      let resizeFrame;
      window.addEventListener(
        "resize",
        () => {
          window.cancelAnimationFrame(resizeFrame);
          resizeFrame = window.requestAnimationFrame(updateNav);
        },
        { passive: true }
      );

      if (document.fonts) {
        document.fonts.ready.then(updateNav);
      }

      updateNav();
    }
  }

  /* ------------------------------------------------------------------------
     External links in page content open safely in a new tab
     ------------------------------------------------------------------------ */
  const contentLinks = document.querySelectorAll(".page__content a[href]");
  contentLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("/") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return;
    }
    try {
      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin && (url.protocol === "http:" || url.protocol === "https:")) {
        if (!link.hasAttribute("target")) link.setAttribute("target", "_blank");
        const existingRel = (link.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
        if (!existingRel.includes("noopener")) existingRel.push("noopener");
        if (!existingRel.includes("noreferrer")) existingRel.push("noreferrer");
        link.setAttribute("rel", existingRel.join(" "));
      }
    } catch (e) {}
  });
})();
