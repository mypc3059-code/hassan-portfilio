// ======================================
// PORTFOLIO WEBSITE SCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // LOADER
  // =========================
  const loader = document.getElementById("loader");
  const loaderFill = document.getElementById("loaderFill");

  let progress = 0;

  const loaderInterval = setInterval(() => {
    progress += 2;

    if (loaderFill) {
      loaderFill.style.width = progress + "%";
    }

    if (progress >= 100) {
      clearInterval(loaderInterval);

      setTimeout(() => {
        loader?.classList.add("hidden");
      }, 300);
    }
  }, 20);

  // =========================
  // SCROLL PROGRESS BAR
  // =========================
  const scrollProgress = document.getElementById("scrollProgress");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    const progress = (scrollTop / height) * 100;

    if (scrollProgress) {
      scrollProgress.style.width = progress + "%";
    }
  });

  // =========================
  // NAVBAR SCROLL EFFECT
  // =========================
  const nav = document.getElementById("nav");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      nav?.classList.add("scrolled");
    } else {
      nav?.classList.remove("scrolled");
    }
  });

  // =========================
  // MOBILE MENU
  // =========================
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      hamburger?.classList.remove("active");
      navLinks?.classList.remove("open");
    });
  });

  // =========================
  // THEME TOGGLE
  // =========================
  const themeToggle = document.getElementById("themeToggle");
  const html = document.documentElement;

  const savedTheme = localStorage.getItem("theme");

  if (savedTheme) {
    html.setAttribute("data-theme", savedTheme);
  }

  // Function to initialize/reinitialize Vanta with correct background
  function initVantaAnimation() {
    const currentTheme = html.getAttribute("data-theme") || "dark";
    const bgColor = currentTheme === "light" ? 0xffffff : 0x080808;
    
    // Destroy existing Vanta instance if any
    if (window.VANTA?.effect) {
      window.VANTA.effect.destroy();
    }
    
    if (window.VANTA && document.getElementById("hero")) {
      VANTA.TOPOLOGY({
        el: "#hero",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: 0xffc400,
        backgroundColor: bgColor
      });
    }
  }

  // Initialize Vanta on page load
  initVantaAnimation();

  themeToggle?.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");

    const nextTheme = current === "dark" ? "light" : "dark";

    html.setAttribute("data-theme", nextTheme);

    localStorage.setItem("theme", nextTheme);

    // Reinitialize Vanta with new background color
    setTimeout(() => {
      initVantaAnimation();
    }, 100);
  });

  // =========================
  // REVEAL ANIMATION
  // =========================
  const reveals = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  reveals.forEach(el => revealObserver.observe(el));

  // =========================
  // SKILL BARS
  // =========================
  const skillBars = document.querySelectorAll(".skill-fill");

  const skillObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const width = entry.target.dataset.width;

          entry.target.style.width = width + "%";
        }
      });
    },
    {
      threshold: 0.3
    }
  );

  skillBars.forEach(bar => skillObserver.observe(bar));

  // =========================
  // COUNTER ANIMATION
  // =========================
  const counters = document.querySelectorAll(".stat-num");

  const counterObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = +counter.dataset.target;

          let count = 0;

          const updateCounter = () => {
            const increment = target / 80;

            if (count < target) {
              count += increment;
              counter.innerText = Math.floor(count);
              requestAnimationFrame(updateCounter);
            } else {
              counter.innerText = target;
            }
          };

          updateCounter();
          counterObserver.unobserve(counter);
        }
      });
    },
    {
      threshold: 0.3
    }
  );

  counters.forEach(counter => counterObserver.observe(counter));

  // =========================
  // PORTFOLIO FILTER
  // =========================
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {

      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      portfolioItems.forEach(item => {

        const category = item.dataset.category;

        if (filter === "all" || category === filter) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  // =========================
  // PORTFOLIO SEARCH
  // =========================
  const searchInput = document.getElementById("portfolioSearch");

  searchInput?.addEventListener("keyup", e => {

    const value = e.target.value.toLowerCase();

    portfolioItems.forEach(item => {

      const title = item.dataset.title.toLowerCase();

      if (title.includes(value)) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });
  });

  // =========================
  // PORTFOLIO MODALS
  // =========================
  const modalOverlay = document.getElementById("modalOverlay");
  const modalClose = document.getElementById("modalClose");
  const modalContent = document.getElementById("modalContent");

  const projectData = {
    modal1: {
      title: "Luxe Collective",
      client: "Luxury Fashion Brand",
      goals: "Create premium visual identity",
      result: "Stronger brand recognition"
    },
    modal2: {
      title: "Bloom Beauty",
      client: "Beauty Company",
      goals: "Premium product photography",
      result: "Higher engagement & sales"
    },
    modal3: {
      title: "Apex Fitness",
      client: "Fitness Brand",
      goals: "Commercial video production",
      result: "Improved social reach"
    },
    modal4: {
      title: "Nova Tech",
      client: "Technology Startup",
      goals: "Social media growth",
      result: "45K+ audience growth"
    },
    modal5: {
      title: "Verve Magazine",
      client: "Editorial Publication",
      goals: "Editorial design system",
      result: "Modern visual experience"
    },
    modal6: {
      title: "Roots Café",
      client: "Hospitality Brand",
      goals: "Content ecosystem",
      result: "Stronger storytelling"
    }
  };

  document.querySelectorAll(".portfolio-open").forEach(btn => {

    btn.addEventListener("click", () => {

      const modalId = btn.dataset.modal;

      const project = projectData[modalId];

      modalContent.innerHTML = `
        <h2 style="margin-bottom:20px">${project.title}</h2>

        <div class="modal-meta">
          <div class="modal-meta-item">
            <span class="modal-meta-label">Client</span>
            <span class="modal-meta-value">${project.client}</span>
          </div>
        </div>

        <div class="modal-section-title">Goals</div>
        <p class="modal-text">${project.goals}</p>

        <div class="modal-section-title">Results</div>
        <p class="modal-text">${project.result}</p>
      `;

      modalOverlay.classList.add("open");
    });
  });

  modalClose?.addEventListener("click", () => {
    modalOverlay.classList.remove("open");
  });

  modalOverlay?.addEventListener("click", e => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove("open");
    }
  });

  // =========================
  // CUSTOM CURSOR
  // =========================
  const cursor = document.getElementById("cursor");
  const follower = document.getElementById("cursorFollower");

  if (cursor && follower) {

    window.addEventListener("mousemove", e => {

      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";

      follower.style.left = e.clientX + "px";
      follower.style.top = e.clientY + "px";
    });

    document.querySelectorAll("a, button").forEach(el => {

      el.addEventListener("mouseenter", () => {
        cursor.classList.add("hover");
        follower.classList.add("hover");
      });

      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("hover");
        follower.classList.remove("hover");
      });
    });
  }

});