/* ==========================================================
   ACC Institute, Butwal: site scripts
   ========================================================== */

/* ---------- SETTINGS: edit these two lines ---------- */
const SITE = {
  // Paste your real Facebook page link here, e.g. "https://www.facebook.com/youraccpage"
  facebookUrl: "",
  // Optional: a free form service endpoint (e.g. https://formspree.io/f/xxxx) so enquiries reach your email.
  // Leave empty and the form will ask visitors to call you instead.
  formEndpoint: ""
};
/* ---------------------------------------------------- */

(function () {
  "use strict";

  // Year in footer
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Facebook link
  if (SITE.facebookUrl) {
    document.querySelectorAll(".js-fb-link").forEach(a => (a.href = SITE.facebookUrl));
  }

  /* ---------- Image placeholders ----------
     Any <img> whose file is missing is replaced by a labelled placeholder,
     so the layout always looks complete. To use a real photo, just save it
     in /images with the same file name (e.g. images/hero.jpg). */
  function placeholder(label, w, h) {
    w = w || 800; h = h || 600;
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#e6eefa"/><stop offset="1" stop-color="#cfdcf0"/></linearGradient></defs>
        <rect width="100%" height="100%" fill="url(#g)"/>
        <g fill="none" stroke="#8aa3c7" stroke-width="${Math.max(2, w / 300)}" transform="translate(${w / 2 - 40} ${h / 2 - 58})">
          <rect x="0" y="0" width="80" height="60" rx="8"/><circle cx="24" cy="22" r="8"/>
          <path d="M6 54 L30 32 L46 46 L58 36 L74 54"/></g>
        <text x="50%" y="${h / 2 + 34}" text-anchor="middle" font-family="Arial, sans-serif"
          font-size="${Math.max(14, Math.round(w / 40))}" fill="#4d6a93">${label}</text>
        <text x="50%" y="${h / 2 + 34 + Math.max(18, Math.round(w / 28))}" text-anchor="middle" font-family="Arial, sans-serif"
          font-size="${Math.max(11, Math.round(w / 50))}" fill="#7d93b3">Placeholder · add your photo</text>
      </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function fallback(img) {
    if (img.dataset.fallback === "badge") {
      img.remove(); // logo missing: keep the ACC badge
      return;
    }
    if (img.classList.contains("is-placeholder")) return;
    img.classList.add("is-placeholder");
    const w = parseInt(img.getAttribute("width"), 10) || 800;
    const h = parseInt(img.getAttribute("height"), 10) || 800;
    img.src = placeholder(img.dataset.label || "Photo", w, h);
  }

  document.querySelectorAll("img").forEach(img => {
    if (img.closest(".lightbox")) return;
    img.addEventListener("error", () => fallback(img));
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src") && img.loading !== "lazy") fallback(img);
  });

  // ---------- Header shadow on scroll ----------
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Mobile menu ----------
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  const closeMenu = () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

  // ---------- Active nav link ----------
  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const sections = links.map(l => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const navObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => navObs.observe(s));

    // ---------- Reveal on scroll ----------
    const revObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("visible"); revObs.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => revObs.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
  }

  // ---------- Hero slideshow ----------
  const slides = [...document.querySelectorAll(".slide")];
  const dotsWrap = document.querySelector(".slide-dots");
  let cur = 0, timer;
  const show = i => {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === cur));
    dotsWrap.querySelectorAll("button").forEach((d, k) => {
      d.classList.toggle("on", k === cur); d.setAttribute("aria-selected", String(k === cur));
    });
  };
  slides.forEach((s, k) => {
    const d = document.createElement("button");
    d.setAttribute("role", "tab"); d.setAttribute("aria-label", "Slide " + (k + 1));
    d.addEventListener("click", () => { show(k); restart(); });
    dotsWrap.appendChild(d);
  });
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const restart = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => show(cur + 1), 4500); };
  if (slides.length) { show(0); restart(); }

  // ---------- Gallery slideshow + filter ----------
  const items = [...document.querySelectorAll(".g-item")];
  const stage = document.querySelector(".g-stage");
  const mainBtn = stage.querySelector(".g-main");
  const mainImg = mainBtn.querySelector("img");
  const countEl = stage.querySelector(".g-count");
  const playBtn = stage.querySelector(".g-play");
  const visible = () => items.filter(it => !it.classList.contains("hide"));
  let gIdx = 0, gTimer = null, gPlaying = !reduce, gHover = false;

  const gShow = i => {
    const list = visible();
    if (!list.length) return;
    gIdx = (i + list.length) % list.length;
    const el = list[gIdx], thumb = el.querySelector("img");
    mainImg.classList.remove("in");
    mainImg.src = el.dataset.full || thumb.src;
    mainImg.alt = thumb.alt;
    void mainImg.offsetWidth; mainImg.classList.add("in");
    countEl.textContent = (gIdx + 1) + " / " + list.length;
    items.forEach(it => it.classList.toggle("current", it === el));
    // keep the current thumbnail in view inside the strip (without scrolling the page)
    const strip = el.parentElement;
    strip.scrollTo({ left: el.offsetLeft - strip.clientWidth / 2 + el.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
    // preload the next poster
    const nx = list[(gIdx + 1) % list.length];
    if (nx) { const pre = new Image(); pre.src = nx.dataset.full; }
  };
  const gTick = () => { clearInterval(gTimer); if (gPlaying && !gHover) gTimer = setInterval(() => gShow(gIdx + 1), 4000); };
  const gSetPlay = on => {
    gPlaying = on;
    playBtn.textContent = on ? "❚❚" : "▶";
    playBtn.setAttribute("aria-label", on ? "Pause slideshow" : "Play slideshow");
    gTick();
  };

  stage.querySelector(".g-prev").addEventListener("click", () => { gShow(gIdx - 1); gTick(); });
  stage.querySelector(".g-next").addEventListener("click", () => { gShow(gIdx + 1); gTick(); });
  playBtn.addEventListener("click", () => gSetPlay(!gPlaying));
  mainBtn.addEventListener("click", () => { gSetPlay(false); open(visible(), gIdx); });
  items.forEach(it => it.addEventListener("click", () => { gShow(visible().indexOf(it)); gTick(); }));
  [stage, document.querySelector(".g-thumbs")].forEach(el => {
    el.addEventListener("mouseenter", () => { gHover = true; gTick(); });
    el.addEventListener("mouseleave", () => { gHover = false; gTick(); });
  });
  // swipe on phones
  let sx = null;
  stage.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) { gShow(gIdx + (dx < 0 ? 1 : -1)); gTick(); }
  });
  // only run while the gallery is on screen
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(en => { gHover = !en[0].isIntersecting; gTick(); }).observe(stage);
  }

  document.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === btn));
      const f = btn.dataset.filter;
      items.forEach(it => it.classList.toggle("hide", f !== "all" && it.dataset.cat !== f));
      gShow(0); gTick();
    });
  });
  gShow(0); gSetPlay(gPlaying);

  // ---------- Lightbox (any .zoom element) ----------
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img");
  let group = [], idx = 0;
  const open = (list, i) => {
    group = list; idx = (i + list.length) % list.length;
    const el = group[idx], img = el.querySelector("img");
    lbImg.src = el.dataset.full || img.src; lbImg.alt = img.alt;
    lb.querySelectorAll(".lb-nav").forEach(b => (b.hidden = group.length < 2));
    lb.hidden = false; document.body.style.overflow = "hidden";
  };
  document.querySelectorAll(".zoom:not(.g-item)").forEach(el => {
    el.addEventListener("click", () => open([el], 0));
  });
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; lbImg.src = ""; };
  lb.querySelector(".lb-prev").addEventListener("click", e => { e.stopPropagation(); open(group, idx - 1); });
  lb.querySelector(".lb-next").addEventListener("click", e => { e.stopPropagation(); open(group, idx + 1); });
  lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-close")) closeLb(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft" && group.length > 1) open(group, idx - 1);
    if (e.key === "ArrowRight" && group.length > 1) open(group, idx + 1);
  });

  // ---------- Enquiry form ----------
  const form = document.getElementById("enquiry-form");
  const status = form.querySelector(".form-status");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach(f => {
      const bad = !f.value.trim();
      f.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    const phone = form.phone.value.replace(/[^\d+]/g, "");
    if (phone && phone.length < 7) { form.phone.classList.add("invalid"); ok = false; }
    if (!ok) {
      status.className = "form-status err";
      status.textContent = "Please fill in your name, phone number and course.";
      return;
    }

    if (!SITE.formEndpoint) {
      status.className = "form-status ok";
      status.innerHTML = `Thank you, ${escapeHtml(form.name.value.trim())}! For a quick answer about <strong>${escapeHtml(form.interest.value)}</strong>, please call us on <a href="tel:+97771533263">071-533263</a> or <a href="tel:+9779857071726">9857071726</a>.`;
      return;
    }

    status.className = "form-status";
    status.textContent = "Sending…";
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form)
      });
      if (!res.ok) throw new Error();
      form.reset();
      status.className = "form-status ok";
      status.textContent = "Thank you! We received your enquiry and will contact you soon.";
    } catch (_) {
      status.className = "form-status err";
      status.innerHTML = 'Sorry, it could not be sent. Please call us on <a href="tel:+97771533263">071-533263</a>.';
    }
  });
  form.querySelectorAll("input, select").forEach(f =>
    f.addEventListener("input", () => f.classList.remove("invalid")));

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
})();
