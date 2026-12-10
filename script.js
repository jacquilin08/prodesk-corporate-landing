// PRODESK IT — script.js

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const root = document.documentElement;
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const currentYear = document.getElementById("currentYear");

  // Automatically update footer year
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // =====================================
  // MOBILE NAVIGATION
  // =====================================

  if (menuToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
      );

      const icon = menuToggle.querySelector(".menu-icon");

      if (icon) {
        icon.textContent = "☰";
      }
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen
          ? "Close navigation menu"
          : "Open navigation menu"
      );

      const icon = menuToggle.querySelector(".menu-icon");

      if (icon) {
        icon.textContent = isOpen ? "✕" : "☰";
      }
    });

    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener("click", event => {
      if (
        navLinks.classList.contains("open") &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    // Close menu when resizing to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 800) {
        closeMenu();
      }
    });
  }

  // =====================================
  // DARK / LIGHT THEME CONTROLLER
  // =====================================

  if (themeToggle) {
    let savedTheme = null;

    try {
      savedTheme = localStorage.getItem("prodesk-theme");
    } catch (error) {
      // Continue with the default theme if storage is unavailable
    }

    if (savedTheme === "light") {
      body.classList.add("light-theme");
      root.classList.add("light-theme");
    }

    const syncThemeControl = () => {
      const isLight = root.classList.contains("light-theme");

      if (themeIcon) {
        themeIcon.textContent = isLight ? "☾" : "☀";
      }

      themeToggle.setAttribute(
        "aria-label",
        isLight
          ? "Switch to dark theme"
          : "Switch to light theme"
      );

      themeToggle.setAttribute(
        "aria-pressed",
        String(isLight)
      );
    };

    // Set the correct icon when the page loads
    syncThemeControl();

    // Toggle theme on click
    themeToggle.addEventListener("click", () => {
      root.classList.toggle("light-theme");
      body.classList.toggle("light-theme");

      const theme = root.classList.contains("light-theme")
        ? "light"
        : "dark";

      try {
        localStorage.setItem("prodesk-theme", theme);
      } catch (error) {
        // Theme still works for the current page session
      }

      syncThemeControl();
    });
  }
});
