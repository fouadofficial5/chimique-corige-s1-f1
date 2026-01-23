/* =========================================================
   Dar Al Madina — Luxury JavaScript (Final)
   Mobile-first • Clean UX • Premium feel
   Works with: index.html + style.css (new version)
   ========================================================= */

(function () {
  "use strict";

  // ------------------------
  // Helpers
  // ------------------------
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  function formatDateHuman(iso) {
    // iso: YYYY-MM-DD
    if (!iso) return "";
    const [y, m, d] = iso.split("-");
    if (!y || !m || !d) return iso;
    return `${d}/${m}/${y}`;
  }

  function safeText(str) {
    return String(str || "").trim().replace(/\s+/g, " ");
  }

  function waLink(phoneDigits, text) {
    const base = `https://wa.me/${phoneDigits}`;
    return `${base}?text=${encodeURIComponent(text)}`;
  }

  // ------------------------
  // Boot
  // ------------------------
  document.addEventListener("DOMContentLoaded", () => {
    // 1) Footer year
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());

    // 2) Smooth scroll with header offset
    smoothScrollWithOffset();

    // 3) Scroll reveal (premium)
    initReveal();

    // 4) Mobile nav (premium)
    initMobileNav();

    // 5) Quick Booking -> WhatsApp builder
    initQuickBooking();
  });

  // ------------------------
  // Smooth Scroll (offset for sticky header)
  // ------------------------
  function smoothScrollWithOffset() {
    const header = $(".hdr");
    const headerOffset = () => (header ? Math.round(header.getBoundingClientRect().height) + 14 : 90);

    $$('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (!href || href === "#") return;
        const target = $(href);
        if (!target) return;

        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset();
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
  }

  // ------------------------
  // Reveal (IntersectionObserver)
  // ------------------------
  function initReveal() {
    const items = $$(".sec, .card, .room, .gal__it, .hero__card, .final__inner");
    if (!items.length) return;

    // Add base class (no need to edit HTML)
    items.forEach((el) => el.classList.add("reveal"));

    // If browser doesn't support observer, show immediately
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );

    items.forEach((el) => obs.observe(el));
  }

  // ------------------------
  // Mobile Nav (clean UX)
  // ------------------------
  function initMobileNav() {
    const toggle = $(".nav__toggle");
    const panel  = $("#navPanel");
    if (!toggle || !panel) return;

    // Create overlay (for premium UX)
    const overlay = document.createElement("div");
    overlay.className = "navOverlay";
    document.body.appendChild(overlay);

    const open = () => {
      toggle.setAttribute("aria-expanded", "true");
      panel.classList.add("is-open");
      overlay.classList.add("is-on");
      document.body.classList.add("nav-lock");
    };

    const close = () => {
      toggle.setAttribute("aria-expanded", "false");
      panel.classList.remove("is-open");
      overlay.classList.remove("is-on");
      document.body.classList.remove("nav-lock");
    };

    const isOpen = () => panel.classList.contains("is-open");

    toggle.addEventListener("click", () => {
      isOpen() ? close() : open();
    });

    // Close on click outside panel
    overlay.addEventListener("click", close);

    // Close on ESC
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) close();
    });

    // Close when user clicks any nav link on mobile
    $$(".nav__link", panel).forEach((link) => {
      link.addEventListener("click", () => {
        if (window.matchMedia("(max-width: 900px)").matches) close();
      });
    });

    // If resizing to desktop, ensure it's clean
    window.addEventListener("resize", () => {
      if (!window.matchMedia("(max-width: 900px)").matches) {
        close();
      }
    });
  }

  // ------------------------
  // Quick Booking (WhatsApp builder)
  // ------------------------
  function initQuickBooking() {
    const inDate  = $("#inDate");
    const outDate = $("#outDate");
    const guests  = $("#guests");
    const room    = $("#roomType");
    const btn     = $("#qbWhatsApp");

    if (!btn) return;

    const PHONE = "212524832033"; // digits only (WhatsApp)
    const HOTEL_NAME = "Dar Al Madina (Tinghir)";

    function syncMinDates() {
      // Set min date as today for check-in
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      const todayISO = `${yyyy}-${mm}-${dd}`;

      if (inDate && !inDate.min) inDate.min = todayISO;
      if (outDate && !outDate.min) outDate.min = todayISO;
    }

    function validateDates() {
      if (!inDate || !outDate) return true;
      if (!inDate.value || !outDate.value) return true;

      const a = new Date(inDate.value);
      const b = new Date(outDate.value);

      // If checkout <= checkin, auto-fix (next day)
      if (b <= a) {
        const next = new Date(a);
        next.setDate(next.getDate() + 1);
        const yyyy = next.getFullYear();
        const mm = String(next.getMonth() + 1).padStart(2, "0");
        const dd = String(next.getDate()).padStart(2, "0");
        outDate.value = `${yyyy}-${mm}-${dd}`;
      }
      return true;
    }

    function buildMessage() {
      const ci = inDate ? inDate.value : "";
      const co = outDate ? outDate.value : "";
      const g  = guests ? guests.value : "";
      const r  = room ? room.value : "";

      const parts = [
        `Hello ${HOTEL_NAME},`,
        `I would like to book a room.`,
      ];

      if (ci) parts.push(`Check-in: ${formatDateHuman(ci)}`);
      if (co) parts.push(`Check-out: ${formatDateHuman(co)}`);
      if (g)  parts.push(`Guests: ${safeText(g)}`);
      if (r)  parts.push(`Room: ${safeText(r)}`);

      parts.push(`Please confirm availability and your best rate. Thank you!`);

      return parts.join("\n");
    }

    function updateWhatsAppLink() {
      validateDates();
      const msg = buildMessage();
      btn.setAttribute("href", waLink(PHONE, msg));
    }

    // Init
    syncMinDates();
    updateWhatsAppLink();

    // Bind changes
    [inDate, outDate, guests, room].forEach((el) => {
      if (!el) return;
      el.addEventListener("change", updateWhatsAppLink);
      el.addEventListener("input", updateWhatsAppLink);
    });

    // Soft “press” effect on button click
    btn.addEventListener("click", () => {
      btn.classList.add("is-pressed");
      setTimeout(() => btn.classList.remove("is-pressed"), 220);
    });
  }

})();
