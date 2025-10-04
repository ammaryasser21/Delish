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

          const gradient = `linear-gradient(
            to left,
            ${primaryColor} 0%,
            ${primaryColor} ${percentage}%,
            #ddd ${percentage}%,
            #ddd 100%
          )`;

          rangeInput.style.background = gradient;

          rangeValueDisplay.textContent = value;
        };

        updateRangeGradient(rangeInput.value);

        rangeInput.addEventListener("input", (e) => {
          updateRangeGradient(e.target.value);
        });

        rangeInput.addEventListener("change", (e) => {
          updateRangeGradient(e.target.value);
        });

        rangeInput.addEventListener("mouseenter", () => {
          rangeInput.style.transition = "background 0.3s ease";
        });

        rangeInput.addEventListener("mouseleave", () => {
          rangeInput.style.transition = "background 0.1s ease";
        });
      }
    };

    initRangeInput();

    const initFilterToggles = () => {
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

    initFilterToggles();

    const initTestimonialsSlider = () => {
      const sliderWrapper = document.querySelector('.slider-wrapper');
      const prevBtn = document.querySelector('.prev-btn');
      const nextBtn = document.querySelector('.next-btn');
      const dots = document.querySelectorAll('.pagination .dot');
      
      if (!sliderWrapper || !prevBtn || !nextBtn) {
        return; // Exit if elements don't exist
      }

      const cards = sliderWrapper.querySelectorAll('.card');
      const totalCards = cards.length;
      let currentIndex = 0;

      const isRTL = document.documentElement.dir === 'rtl' || 
                    document.body.dir === 'rtl' ||
                    getComputedStyle(document.documentElement).direction === 'rtl';

      const updateSlider = () => {
        const translateX = isRTL ? currentIndex * 100 : -currentIndex * 100;
        sliderWrapper.style.transform = `translateX(${translateX}%)`;
        
        if (dots.length > 0) {
          dots.forEach((dot, index) => {
            if (index === currentIndex) {
              dot.classList.add('active');
            } else {
              dot.classList.remove('active');
            }
          });
        }
      };

      const goToSlide = (index) => {
        if (index < 0) {
          currentIndex = totalCards - 1;
        } else if (index >= totalCards) {
          currentIndex = 0;
        } else {
          currentIndex = index;
        }
        
        updateSlider();
      };

      const nextSlide = () => {
        goToSlide(currentIndex + 1);
      };

      const prevSlide = () => {
        goToSlide(currentIndex - 1);
      };

      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        nextSlide();
      });
      
      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        prevSlide();
      });

      if (dots.length > 0) {
        dots.forEach((dot, index) => {
          dot.addEventListener('click', (e) => {
            e.preventDefault();
            goToSlide(index);
          });
        });
      }

      let startX = 0;
      let endX = 0;

      sliderWrapper.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
      });

      sliderWrapper.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        const diffX = startX - endX;
        const threshold = 50; 

        if (Math.abs(diffX) > threshold) {
            if (isRTL) {
              if (diffX > 0) {
                prevSlide();
              } else {
                nextSlide();
              }
            } else {
              if (diffX > 0) {
                nextSlide();
              } else {
                prevSlide();
              }
            }
        }
      });
      updateSlider();
    };

    initTestimonialsSlider();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
