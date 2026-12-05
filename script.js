document.addEventListener("DOMContentLoaded", function () {

    // LIGHT AND DARK MODE
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const themeLabel = document.getElementById("theme-label");

    // Load the saved theme
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    // Update the theme button
    function updateThemeButton() {
        const isLightMode =
            document.body.classList.contains("light-mode");

        if (themeIcon && themeLabel && themeToggle) {
            themeIcon.textContent = isLightMode ? "🌙" : "☀️";
            themeLabel.textContent = isLightMode ? "Light" : "Dark";

            themeToggle.setAttribute(
                "aria-label",
                isLightMode
                    ? "Switch to dark mode"
                    : "Switch to light mode"
            );
        }
    }

    // Toggle between themes
    if (themeToggle) {
        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("light-mode");

            const isLightMode =
                document.body.classList.contains("light-mode");

            localStorage.setItem(
                "portfolio-theme",
                isLightMode ? "light" : "dark"
            );

            updateThemeButton();
        });
    }

    updateThemeButton();


    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        ".hero-content, .hero-image, .about, .skills, .projects, .contact, .skill-card, .project-card"
    );

    revealElements.forEach((element, index) => {
        element.classList.add("reveal");

        if (
            element.classList.contains("skill-card") ||
            element.classList.contains("project-card")
        ) {
            element.style.transitionDelay = `${(index % 3) * 100}ms`;
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });


    // NAVBAR SCROLL EFFECT
    const navbar = document.querySelector(".navbar");

    if (navbar) {
        window.addEventListener("scroll", function () {
            navbar.classList.toggle("scrolled", window.scrollY > 50);
        });
    }

});
