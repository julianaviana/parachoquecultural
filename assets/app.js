/* =========================================================
   PARA-CHOQUE CULTURAL — Interações
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Header: sólido após scroll ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("solid", window.scrollY > 40);
    const waf = document.querySelector(".wa-float");
    if (waf) waf.classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  const toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      document.body.classList.toggle("menu-open");
    });
    document.querySelectorAll(".mobile-nav a").forEach((a) =>
      a.addEventListener("click", () => document.body.classList.remove("menu-open"))
    );
  }

  /* ---------- Reveal no scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Parallax leve no hero ---------- */
  const heroMedia = document.querySelector(".hero__media .ph");
  if (heroMedia && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          heroMedia.style.transform = "translateY(" + y * 0.18 + "px)";
        }
      },
      { passive: true }
    );
  }

  /* ---------- Accordions (dias + FAQ) ---------- */
  function bindAccordion(headSel, itemSel, bodySel) {
    document.querySelectorAll(headSel).forEach((head) => {
      head.addEventListener("click", () => {
        const item = head.closest(itemSel);
        const body = item.querySelector(bodySel);
        const isOpen = item.classList.contains("open");
        if (isOpen) {
          item.classList.remove("open");
          body.style.maxHeight = "0px";
        } else {
          item.classList.add("open");
          body.style.maxHeight = body.scrollHeight + "px";
        }
      });
    });
  }
  bindAccordion(".day__head", ".day", ".day__body");
  bindAccordion(".qa__q", ".qa", ".qa__a");

  /* Reajustar accordion aberto em resize */
  window.addEventListener("resize", () => {
    document.querySelectorAll(".day.open .day__body, .qa.open .qa__a").forEach((b) => {
      b.style.maxHeight = b.scrollHeight + "px";
    });
  });

  /* ---------- Filtros (página roteiros) ---------- */
  const chips = document.querySelectorAll("[data-filter]");
  const items = document.querySelectorAll("[data-region]");
  const countEl = document.querySelector(".filters__count");
  function applyFilter(val) {
    let shown = 0;
    items.forEach((it) => {
      const match = val === "all" || it.dataset.region === val;
      it.style.display = match ? "" : "none";
      if (match) shown++;
    });
    if (countEl) countEl.textContent = shown + (shown === 1 ? " jornada" : " jornadas");
  }
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      applyFilter(chip.dataset.filter);
    });
  });

  /* ---------- Subnav: scrollspy + ativo ---------- */
  const subnavLinks = document.querySelectorAll(".subnav a[href^='#']");
  if (subnavLinks.length) {
    const sections = [...subnavLinks]
      .map((l) => document.querySelector(l.getAttribute("href")))
      .filter(Boolean);
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = "#" + e.target.id;
            subnavLinks.forEach((l) =>
              l.classList.toggle("active", l.getAttribute("href") === id)
            );
          }
        });
      },
      { threshold: 0.4, rootMargin: "-20% 0px -55% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Nav ativo por página ---------- */
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a[data-page]").forEach((a) => {
    if (a.dataset.page === path) a.classList.add("active");
  });

  /* ---------- Filmstrip: arrastar para rolar ---------- */
  document.querySelectorAll(".filmstrip").forEach((strip) => {
    let down = false, startX = 0, startScroll = 0, moved = 0;
    strip.addEventListener("pointerdown", (e) => {
      down = true; moved = 0; startX = e.clientX; startScroll = strip.scrollLeft;
      strip.classList.add("dragging");
    });
    window.addEventListener("pointerup", () => { down = false; strip.classList.remove("dragging"); });
    strip.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved += Math.abs(dx);
      strip.scrollLeft = startScroll - dx;
    });
    strip.addEventListener("click", (e) => { if (moved > 6) e.preventDefault(); }, true);
  });
})();
