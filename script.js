/* ======================================================
   Dar Al Madina – Premium JavaScript
   Apple-like UX / Smooth / Clean
   ====================================================== */

document.documentElement.classList.remove("no-js");

/* ======================================================
   HELPERS
   ====================================================== */
const qs  = (s, o = document) => o.querySelector(s);
const qsa = (s, o = document) => [...o.querySelectorAll(s)];

/* ======================================================
   YEAR (FOOTER)
   ====================================================== */
const yearEl = qs("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ======================================================
   MOBILE MENU
   ====================================================== */
const navToggle = qs(".nav-toggle");
const mobileMenu = qs("#mobileMenu");

if (navToggle && mobileMenu) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", !expanded);
    mobileMenu.hidden = expanded;
    document.body.style.overflow = expanded ? "" : "hidden";
  });

  qsa("a", mobileMenu).forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.hidden = true;
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}

/* ======================================================
   SMOOTH REVEAL ON SCROLL (APPLE-LIKE)
   ====================================================== */
const revealEls = qsa(
  ".section, .card, .room-card, .shot, .info-card, .quote"
);

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

/* ======================================================
   GALLERY LIGHTBOX
   ====================================================== */
const lightbox = qs(".lightbox");
const lightboxImg = qs(".lightbox__img");
const openLightboxBtn = qs("[data-open-lightbox]");
const closeBtns = qsa("[data-close-lightbox]");
const shots = qsa(".gallery img");

let currentIndex = 0;

function openLightbox(index) {
  if (!lightbox) return;
  currentIndex = index;
  lightboxImg.src = shots[index].src;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function showNext(dir = 1) {
  currentIndex = (currentIndex + dir + shots.length) % shots.length;
  lightboxImg.src = shots[currentIndex].src;
}

shots.forEach((img, i) => {
  img.addEventListener("click", () => openLightbox(i));
});

if (openLightboxBtn) {
  openLightboxBtn.addEventListener("click", () => openLightbox(0));
}

closeBtns.forEach(btn => btn.addEventListener("click", closeLightbox));
qs("[data-next]")?.addEventListener("click", () => showNext(1));
qs("[data-prev]")?.addEventListener("click", () => showNext(-1));

document.addEventListener("keydown", e => {
  if (lightbox?.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") showNext(1);
  if (e.key === "ArrowLeft") showNext(-1);
});

/* ======================================================
   LANGUAGE SYSTEM (AR / EN / FR)
   ====================================================== */
const translations = {
  ar: {
    "nav.rooms": "الغرف والأسعار",
    "nav.restaurant": "المطعم",
    "nav.gallery": "المعرض",
    "nav.location": "الموقع",
    "nav.reviews": "المراجعات",
    "nav.contact": "تواصل",
    "cta.whatsapp": "واتساب للحجز",
    "cta.call": "اتصال",
    "hero.badge": "موقع رسمي • حجز مباشر",
    "hero.lead": "فندق عائلي في قلب تنغير • غرف مريحة • مطبخ مغربي",
    "contact.whatsappCta": "ابدأ الحجز على واتساب"
  },
  en: {
    "nav.rooms": "Rooms & Rates",
    "nav.restaurant": "Restaurant",
    "nav.gallery": "Gallery",
    "nav.location": "Location",
    "nav.reviews": "Reviews",
    "nav.contact": "Contact",
    "cta.whatsapp": "Book via WhatsApp",
    "cta.call": "Call",
    "hero.badge": "Official website • Direct booking",
    "hero.lead": "Family-friendly hotel in Tinghir • Comfortable rooms • Moroccan cuisine",
    "contact.whatsappCta": "Start booking on WhatsApp"
  },
  fr: {
    "nav.rooms": "Chambres & Tarifs",
    "nav.restaurant": "Restaurant",
    "nav.gallery": "Galerie",
    "nav.location": "Localisation",
    "nav.reviews": "Avis",
    "nav.contact": "Contact",
    "cta.whatsapp": "Réserver via WhatsApp",
    "cta.call": "Appeler",
    "hero.badge": "Site officiel • Réservation directe",
    "hero.lead": "Hôtel familial à Tinghir • Chambres confortables • Cuisine marocaine",
    "contact.whatsappCta": "Commencer la réservation"
  }
};

function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  qsa("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang]?.[key]) {
      el.textContent = translations[lang][key];
    }
  });

  qsa(".lang__btn").forEach(btn =>
    btn.classList.toggle("is-active", btn.dataset.lang === lang)
  );

  localStorage.setItem("lang", lang);
}

const savedLang = localStorage.getItem("lang") || "ar";
setLanguage(savedLang);

qsa(".lang__btn").forEach(btn => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

/* ======================================================
   CONTACT FORM → WHATSAPP
   ====================================================== */
const form = qs("#contactForm");

if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();

    const name = qs("#name").value.trim();
    const email = qs("#email").value.trim();
    const msg = qs("#message").value.trim();

    if (!name || !email || !msg) {
      qs(".form__status").textContent = "❌ المرجو ملء جميع الخانات.";
      return;
    }

    const text = encodeURIComponent(
      `Hello Dar Al Madina,%0A%0AName: ${name}%0AEmail: ${email}%0AMessage: ${msg}`
    );

    window.open(
      `https://wa.me/212524832033?text=${text}`,
      "_blank"
    );

    qs(".form__status").textContent = "✅ تم تحويلك إلى واتساب.";
    form.reset();
  });
}
