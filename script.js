document.addEventListener("DOMContentLoaded", () => {

  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");
  const navbar = document.querySelector(".navbar");

  // PROFESSIONAL SVG SUN ICON
  const sunIcon = `
    <svg viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="1.8"
      stroke-linecap="round" stroke-linejoin="round"
      aria-hidden="true">
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42
      M17.65 17.65l1.42 1.42M2 12h2M20 12h2
      M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42">
      </path>
    </svg>`;

  // PROFESSIONAL SVG MOON ICON
  const moonIcon = `
    <svg viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="1.8"
      stroke-linecap="round" stroke-linejoin="round"
      aria-hidden="true">
      <path d="M20.5 14.2A8.5 8.5 0 0 1
      9.8 3.5 8.7 8.7 0 1 0 20.5 14.2Z">
      </path>
    </svg>`;

  // APPLY THEME
  function applyTheme(theme) {

    const isLight = theme === "light";

    document.body.classList.toggle("light-mode", isLight);

    if (themeIcon) {
      themeIcon.innerHTML = isLight ? moonIcon : sunIcon;
    }

    if (themeLabel) {
      themeLabel.textContent = isLight ? "Light" : "Dark";
    }

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        isLight
          ? "Switch to dark mode"
          : "Switch to light mode"
      );
    }

    const themeColor = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (themeColor) {
      themeColor.setAttribute(
        "content",
        isLight ? "#f5f7fa" : "#101b2b"
      );
    }
  }

  // LOAD SAVED THEME
  let savedTheme = "dark";

  try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  } catch (error) {
    // Continue using the default theme.
  }

  applyTheme(savedTheme);

  // TOGGLE DARK AND LIGHT MODE
  if (themeToggle) {

    themeToggle.addEventListener("click", () => {

      const nextTheme =
        document.body.classList.contains("light-mode")
          ? "dark"
          : "light";

      applyTheme(nextTheme);

      try {
        localStorage.setItem("portfolio-theme", nextTheme);
      } catch (error) {
        // Theme switching still works for this session.
      }

    });

  }

  // SCROLL REVEAL ANIMATION
  const revealElements = document.querySelectorAll(
    ".hero-content, .hero-panel, .section-label, " +
    ".section-heading, .about-intro, .about-content, " +
    ".skill-card, .project-card, .resume-sheet"
  );

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("active");

            currentObserver.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach((element, index) => {

      element.classList.add("reveal");

      if (
        element.classList.contains("skill-card") ||
        element.classList.contains("project-card")
      ) {

        element.style.transitionDelay =
          `${(index % 3) * 80}ms`;

      }

      observer.observe(element);

    });

  }

  // NAVBAR SCROLL EFFECT
  function updateNavbar() {

    if (navbar) {

      navbar.classList.toggle(
        "scrolled",
        window.scrollY > 30
      );

    }

  }

  updateNavbar();

  window.addEventListener(
    "scroll",
    updateNavbar,
    { passive: true }
  );

});
