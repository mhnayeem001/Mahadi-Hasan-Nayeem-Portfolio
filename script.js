// Initialize Lucide icons
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIconOpen = document.getElementById("menu-icon-open");
  const menuIconClose = document.getElementById("menu-icon-close");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.toggle("hidden");
      menuIconOpen?.classList.toggle("hidden", !isHidden);
      menuIconClose?.classList.toggle("hidden", isHidden);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        menuIconOpen?.classList.remove("hidden");
        menuIconClose?.classList.add("hidden");
      });
    });
  }

  // Navbar shadow & active section highlight on scroll
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = Array.from(document.querySelectorAll("section[id]"));

  const handleScroll = () => {
    if (navbar) {
      if (window.scrollY > 12) {
        navbar.classList.add("bg-white/95", "border-slate-200/80", "shadow-sm");
        navbar.classList.remove("bg-white/70", "border-transparent");
      } else {
        navbar.classList.remove("bg-white/95", "border-slate-200/80", "shadow-sm");
        navbar.classList.add("bg-white/70", "border-transparent");
      }
    }

    const scrollPos = window.scrollY + 140;
    let currentId = "home";
    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        currentId = sec.id;
        break;
      }
    }
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Project Category Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter") || "All";
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        if (selected === "All" || cat === selected) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Lightbox Modal for Highlight Photos
  const lightbox = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxSubtitle = document.getElementById("lightbox-subtitle");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  const closeLightbox = () => {
    lightbox?.classList.add("hidden");
    lightbox?.classList.remove("flex");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".milestone-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.setAttribute("src", card.getAttribute("data-image") || "");
      lightboxImg.setAttribute("alt", card.getAttribute("data-title") || "");
      if (lightboxTitle) lightboxTitle.textContent = card.getAttribute("data-title") || "";
      if (lightboxSubtitle) lightboxSubtitle.textContent = card.getAttribute("data-subtitle") || "";
      if (lightboxCaption) lightboxCaption.textContent = card.getAttribute("data-caption") || "";
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");
      document.body.style.overflow = "hidden";
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Contact Form (Area of Focus selection + mailto submission + toast)
  let selectedFocus = "BI & Dashboards";
  const focusBtns = document.querySelectorAll(".focus-btn");
  focusBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedFocus = btn.getAttribute("data-focus") || "BI & Dashboards";
      focusBtns.forEach((b) => {
        b.classList.remove("bg-slate-900", "text-white", "border-slate-900");
        b.classList.add("bg-white", "text-slate-700", "border-slate-200");
      });
      btn.classList.remove("bg-white", "text-slate-700", "border-slate-200");
      btn.classList.add("bg-slate-900", "text-white", "border-slate-900");
    });
  });

  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name")?.value.trim() || "";
    const email = document.getElementById("contact-email")?.value.trim() || "";
    const timeline = document.getElementById("contact-timeline")?.value.trim() || "Flexible";
    const budget = document.getElementById("contact-budget")?.value.trim() || "To be discussed";
    const message = document.getElementById("contact-message")?.value.trim() || "";

    if (!name || !email || !message) {
      if (formFeedback) {
        formFeedback.textContent = "Please fill in your name, email, and project details.";
        formFeedback.className = "mt-3 text-sm font-medium text-red-600";
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry (${selectedFocus}) — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nArea of Focus: ${selectedFocus}\nTimeline: ${timeline}\nBudget: ${budget}\n\nProject Details:\n${message}`
    );

    window.location.href = `mailto:mhnayem01@gmail.com?subject=${subject}&body=${body}`;

    if (formFeedback) {
      formFeedback.textContent =
        "Your email client has been opened with your inquiry details. You can also email mhnayem01@gmail.com directly.";
      formFeedback.className = "mt-3 text-sm font-medium text-emerald-700";
    }
    contactForm.reset();
  });
});
