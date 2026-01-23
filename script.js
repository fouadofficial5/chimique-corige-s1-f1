/* =========================================================
   Dar Al Madina – Luxury JavaScript
   Clean • Mobile-first • Smooth UX
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =====================================================
     1) YEAR AUTO UPDATE (FOOTER)
  ===================================================== */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  /* =====================================================
     2) MOBILE NAV TOGGLE
  ===================================================== */
  const navToggle = document.querySelector(".nav__toggle");
  const navMenu   = document.querySelector(".nav__menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", !expanded);
      navMenu.classList.toggle("is-open");
    });

    // Close menu on link click (mobile UX)
    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }


  /* =====================================================
     3) SMOOTH SCROLL OFFSET (HEADER FIX)
  ===================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (!target) return;

      e.preventDefault();
      const headerOffset = 90;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    });
  });


  /* =====================================================
     4) SCROLL REVEAL (LUXURY ANIMATION)
  ===================================================== */
  const revealItems = document.querySelectorAll(
    ".section, .card, .room, .gallery__item, .quote"
  );

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach(item => {
    item.classList.add("reveal");
    revealObserver.observe(item);
  });


  /* =====================================================
     5) LANGUAGE SWITCH (AR / EN / FR)
  ===================================================== */

  const translations = {
    ar: {
      nav_rooms: "الغرف والأسعار",
      nav_restaurant: "المطعم",
      nav_gallery: "المعرض",
      nav_location: "الموقع",
      nav_reviews: "المراجعات",
      nav_contact: "اتصل بنا",
      hero_title: "Hôtel Restaurant Dar Al Madina",
      hero_sub: "إقامة مريحة + مطبخ مغربي",
      hero_book_whatsapp: "احجز الآن عبر واتساب",
      final_title: "جاهز للحجز في تنغير؟",
      final_whatsapp: "حجز عبر واتساب"
    },
    en: {
      nav_rooms: "Rooms & Rates",
      nav_restaurant: "Restaurant",
      nav_gallery: "Gallery",
      nav_location: "Location",
      nav_reviews: "Reviews",
      nav_contact: "Contact",
      hero_title: "Hotel Restaurant Dar Al Madina",
      hero_sub: "Comfortable stay & Moroccan cuisine",
      hero_book_whatsapp: "Book via WhatsApp",
      final_title: "Ready to book in Tinghir?",
      final_whatsapp: "WhatsApp Booking"
    },
    fr: {
      nav_rooms: "Chambres & Tarifs",
      nav_restaurant: "Restaurant",
      nav_gallery: "Galerie",
      nav_location: "Localisation",
      nav_reviews: "Avis",
      nav_contact: "Contact",
      hero_title: "Hôtel Restaurant Dar Al Madina",
      hero_sub: "Séjour confortable & cuisine marocaine",
      hero_book_whatsapp: "Réserver via WhatsApp",
      final_title: "Prêt à réserver à Tinghir ?",
      final_whatsapp: "Réservation WhatsApp"
    }
  };

  const langButtons = document.querySelectorAll(".lang__btn");
  const translatable = document.querySelectorAll("[data-i18n]");

  function setLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    translatable.forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    langButtons.forEach(btn =>
      btn.classList.toggle("is-active", btn.dataset.lang === lang)
    );

    localStorage.setItem("siteLang", lang);
  }

  const savedLang = localStorage.getItem("siteLang") || "ar";
  setLanguage(savedLang);

  langButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.lang);
    });
  });


  /* =====================================================
     6) CONTACT FORM (UX ONLY – SAFE)
  ===================================================== */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();

      const name = contactForm.querySelector("#fullName").value.trim();
      const message = contactForm.querySelector("#message").value.trim();

      if (!name || !message) {
        alert("المرجو ملء الاسم والرسالة");
        return;
      }

      alert("شكراً لك! سيتم التواصل معك قريباً.\n(يفضل واتساب للحجز السريع)");
      contactForm.reset();
    });
  }


  /* =====================================================
     7) PERFORMANCE: LAZY LOAD BACKUP
  ===================================================== */
  const lazyImages = document.querySelectorAll("img[loading='lazy']");
  if ("IntersectionObserver" in window) {
    const imgObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
        }
      });
    });
    lazyImages.forEach(img => imgObserver.observe(img));
  }

});
