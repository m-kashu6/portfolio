/* =========================================================
   Code Stock — common.js
   1. ページ内リンクのスムーススクロール
   2. スクロールでフェードイン
   3. 一覧のカテゴリ絞り込み
   4. ページトップボタン
   ========================================================= */

(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. スムーススクロール ---------- */
  const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        const href = trigger.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        e.preventDefault();
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY,
          behavior: prefersReduced ? "auto" : "smooth",
        });
      });
    });
  };

  /* ---------- 2. フェードイン ---------- */
  const initFadeIn = () => {
    const targets = document.querySelectorAll(".js-fadein");
    if (!targets.length) return;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-active"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          window.setTimeout(() => el.classList.add("is-active"), i * 80);
          observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -15%", threshold: 0 }
    );

    targets.forEach((el) => observer.observe(el));
  };

  /* ---------- 3. カテゴリ絞り込み ---------- */
  const initFilter = () => {
    const buttons = document.querySelectorAll("[data-filter]");
    const items = document.querySelectorAll("[data-category]");
    const empty = document.querySelector("[data-empty]");
    if (!buttons.length || !items.length) return;

    const apply = (value) => {
      let shown = 0;
      items.forEach((item) => {
        const match = value === "all" || item.dataset.category === value;
        item.hidden = !match;
        if (match) shown += 1;
      });
      buttons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.filter === value));
      });
      if (empty) empty.hidden = shown > 0;
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => apply(btn.dataset.filter));
    });

    apply("all");
  };

  /* ---------- 4. ページトップ ---------- */
  const initToTop = () => {
    const btn = document.querySelector(".cs-totop");
    if (!btn) return;

    const update = () => {
      btn.classList.toggle("is-visible", window.scrollY > 400);
    };

    window.addEventListener("scroll", update, { passive: true });
    update();

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });
  };

  /* ---------- 5. シンタックスハイライト ---------- */
  const initPrism = () => {
    if (typeof window.Prism !== "undefined") window.Prism.highlightAll();
  };

  const init = () => {
    initSmoothScroll();
    initFadeIn();
    initFilter();
    initToTop();
    initPrism();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
