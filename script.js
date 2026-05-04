(() => {
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector("#nav-links");
  const year = document.querySelector("#year");

  // Footer year
  if (year) year.textContent = String(new Date().getFullYear());

  // Sticky header visual state
  const setScrolled = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  setScrolled();
  window.addEventListener("scroll", setScrolled, { passive: true });

  // Mobile menu
  const setMenuOpen = (open) => {
    if (!toggle || !links) return;
    toggle.setAttribute("aria-expanded", String(open));
    links.classList.toggle("is-open", open);
  };

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });
  }

  // Close menu on outside click (mobile)
  document.addEventListener("click", (e) => {
    if (!toggle || !links || !nav) return;
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    if (!isOpen) return;
    if (nav.contains(e.target)) return;
    setMenuOpen(false);
  });

  // Smooth scrolling + close menu when navigating
  const navAnchors = document.querySelectorAll('a[href^="#"]');
  navAnchors.forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      setMenuOpen(false);
      target.scrollIntoView({ behavior: "smooth", block: "start" });

      // Keep URL in sync without jump
      history.pushState(null, "", href);
    });
  });

  // Booking form submission alert
  const bookingForm =
    document.querySelector("#booking-form") ||
    document.querySelector('form[data-form="booking"]');

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      window.alert(
        "Thank you! Your luxury appointment request has been received. Our team will contact you shortly."
      );
      bookingForm.reset();
    });
  }

  // Escape key closes mobile menu
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    setMenuOpen(false);
  });

  // Scroll reveal (IntersectionObserver)
  const revealEls = Array.from(document.querySelectorAll(".reveal-up"));
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    ?.matches;

  if (!reduceMotion && revealEls.length) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-revealed"));
  }
})();

