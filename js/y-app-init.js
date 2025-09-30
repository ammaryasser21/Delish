(() => {
  const init = () => {
    const themeToggleButtons = document.querySelectorAll(".theme-toggle-btn");
    const body = document.body;

    const applyTheme = (theme) => {
      if (theme === "dark") {
        body.classList.add("dark-theme");
      } else {
        body.classList.remove("dark-theme");
      }
    };

    const getInitialTheme = () => {
      const saved = localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") return saved;
      const prefersDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      return prefersDark ? "dark" : "light";
    };

    const toggleTheme = () => {
      const currentTheme = localStorage.getItem("theme") || getInitialTheme();
      const newTheme = currentTheme === "dark" ? "light" : "dark";

      const runToggle = () => {
        localStorage.setItem("theme", newTheme);
        applyTheme(newTheme);
      };

      if (
        document.startViewTransition &&
        typeof document.startViewTransition === "function"
      ) {
        document.startViewTransition(() => {
          runToggle();
        });
      } else {
        runToggle();
      }
    };

    applyTheme(getInitialTheme());

    themeToggleButtons.forEach((button) => {
      button.addEventListener("click", toggleTheme);
    });

    const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
    const mobileMenuOverlay = document.querySelector(".mobile-menu-overlay");
    if (mobileMenuBtn && mobileMenuOverlay) {
      const openMobileMenu = () => {
        mobileMenuBtn.classList.add("active");
        mobileMenuOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
      };

      const closeMobileMenu = () => {
        mobileMenuBtn.classList.remove("active");
        mobileMenuOverlay.classList.remove("active");
        document.body.style.overflow = "";
      };

      const toggleMobileMenu = () => {
        if (mobileMenuOverlay.classList.contains("active")) {
          closeMobileMenu();
        } else {
          openMobileMenu();
        }
      };

      mobileMenuBtn.addEventListener("click", toggleMobileMenu);

      mobileMenuOverlay.addEventListener("click", (event) => {
        if (event.target === mobileMenuOverlay) {
          closeMobileMenu();
        }
      });

      const mobileMenuLinks =
        mobileMenuOverlay.querySelectorAll(".mobile-menu a");
      mobileMenuLinks.forEach((link) => {
        link.addEventListener("click", () => {
          closeMobileMenu();
        });
      });

      document.addEventListener("keydown", (event) => {
        if (
          event.key === "Escape" &&
          mobileMenuOverlay.classList.contains("active")
        ) {
          closeMobileMenu();
        }
      });
    }

    // Range input functionality with dynamic gradient
    const initRangeInput = () => {
      const rangeInput = document.getElementById("price-range");
      const rangeValueDisplay = document.getElementById("range-value");

      if (rangeInput && rangeValueDisplay) {
        const updateRangeGradient = (value) => {
          const percentage = (value / rangeInput.max) * 100;
          const primaryColor =
            getComputedStyle(document.documentElement)
              .getPropertyValue("--y-color-primary")
              .trim() || "#007bff";

          // Create dynamic gradient based on current value (opposite direction)
          const gradient = `linear-gradient(
            to left,
            ${primaryColor} 0%,
            ${primaryColor} ${percentage}%,
            #ddd ${percentage}%,
            #ddd 100%
          )`;

          rangeInput.style.background = gradient;

          // Update value display
          rangeValueDisplay.textContent = value;
        };

        // Initialize with current value
        updateRangeGradient(rangeInput.value);

        // Add event listener for real-time updates
        rangeInput.addEventListener("input", (e) => {
          updateRangeGradient(e.target.value);
        });

        // Add event listener for mouse/touch events
        rangeInput.addEventListener("change", (e) => {
          updateRangeGradient(e.target.value);
        });

        // Add smooth animation on hover
        rangeInput.addEventListener("mouseenter", () => {
          rangeInput.style.transition = "background 0.3s ease";
        });

        rangeInput.addEventListener("mouseleave", () => {
          rangeInput.style.transition = "background 0.1s ease";
        });
      }
    };

    // Initialize range input functionality
    initRangeInput();

    // Filter section toggle functionality
    const initFilterToggles = () => {
      // Main filter toggle (mobile)
      const filterToggle = document.querySelector(".filter-toggle");
      const filterContent = document.querySelector(".filter-content");

      if (filterToggle && filterContent) {
        filterToggle.addEventListener("click", () => {
          filterContent.classList.toggle("active");
          const icon = filterToggle.querySelector("i");
          if (icon) {
            icon.classList.toggle("fa-chevron-up");
            icon.classList.toggle("fa-chevron-down");
          }
        });
      }

      // Individual section toggles
      const sectionToggles = document.querySelectorAll(".section-toggle");

      sectionToggles.forEach((toggle) => {
        toggle.addEventListener("click", () => {
          const section = toggle.closest(".filter-section");
          const options = section.querySelector(".filter-options");
          const icon = toggle.querySelector("i");

          if (options && icon) {
            options.classList.toggle("active");
            icon.classList.toggle("fa-chevron-up");
            icon.classList.toggle("fa-chevron-down");
          }
        });
      });
    };

    // Initialize filter toggles
    initFilterToggles();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
