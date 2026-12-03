const root = document.documentElement;

// TOC scrollspy: highlight the heading currently in view.
const tocLinks = document.querySelectorAll("#TableOfContents a");
if (tocLinks.length) {
  const byId = new Map();
  tocLinks.forEach((a) => {
    const id = decodeURIComponent((a.hash || "").slice(1));
    if (id) byId.set(id, a);
  });
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const active = byId.get(e.target.id);
        if (!active) return;
        tocLinks.forEach((a) => a.classList.remove("active"));
        active.classList.add("active");
      });
    },
    { rootMargin: "0px 0px -75% 0px", threshold: 0 },
  );
  document.querySelectorAll(".prose h2, .prose h3").forEach((h) => {
    if (h.id) spy.observe(h);
  });
}

// Hero fills the viewport below the top chrome (banner + sticky header).
const hero = document.querySelector(".hero");
if (hero) {
  const setChrome = () =>
    root.style.setProperty("--chrome", hero.offsetTop + "px");
  setChrome();
  addEventListener("resize", setChrome);
}

// Mobile nav
const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

// Randomize bento card sizes/fills per load; server-side classes are the no-JS fallback.
(() => {
  const grids = document.querySelectorAll(".blog-bento");
  if (!grids.length) return;
  const reset = [
    "bc-1x1",
    "bc-2x1",
    "bc-1x2",
    "bc-2x2",
    "fill-accent",
    "fill-lime",
    "fill-pink",
  ];
  const shapes = ["bc-1x1", "bc-1x1", "bc-2x1", "bc-2x1", "bc-1x2", "bc-2x2"];
  const fills = ["fill-accent", "fill-lime", "fill-pink"];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  grids.forEach((grid) => {
    Array.from(grid.children).forEach((cell, i) => {
      cell.classList.remove(...reset);
      cell.classList.add(i === 0 ? "bc-2x1" : pick(shapes));
      if (Math.random() < 0.45) cell.classList.add(pick(fills));
    });
  });
})();

// Reading progress bar on article pages.
(() => {
  const bar = document.getElementById("read-bar");
  const post = document.querySelector(".post-content");
  if (!bar || !post) return;
  const update = () => {
    const total = post.offsetHeight - innerHeight;
    const scrolled = Math.min(
      Math.max(-post.getBoundingClientRect().top, 0),
      Math.max(total, 0),
    );
    bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + "%";
  };
  update();
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
})();

// Hero isometric: randomize each block's colors on load, with 3D shading
// (top = base, left = darker, right = light) for depth.
(() => {
  const svg = document.querySelector(".hero-iso svg");
  if (!svg) return;
  // [top, left (shaded), right (light)]
  const ways = [
    ["#7C4DFF", "#5a32d6", "#B9A2FF"],
    ["#FF3EA5", "#cc2a81", "#FF9BCB"],
    ["#B6FF00", "#8ecc00", "#E4FF8A"],
    ["#00E5FF", "#00b3c9", "#9BF4FF"],
    ["#FF9500", "#cc7600", "#FFC27A"],
    ["#FFF000", "#d4c400", "#FFF88A"],
  ];
  const pick = () => ways[Math.floor(Math.random() * ways.length)];
  svg.querySelectorAll(".iso-block").forEach((b) => {
    const w = pick();
    const set = (sel, c) => {
      const el = b.querySelector(sel);
      if (el) el.setAttribute("fill", c);
    };
    set(".f-top", w[0]);
    set(".f-left", w[1]);
    set(".f-right", "#FFFFFF");
  });
  svg.querySelectorAll(".iso-accent").forEach((a) => {
    const c = pick()[0];
    a.setAttribute(a.getAttribute("fill") === "none" ? "stroke" : "fill", c);
  });
})();

// Thumbnail slideshows: crossfade through slides, auto-advance, dot nav.
document.querySelectorAll("[data-slideshow]").forEach((ss) => {
  const slides = [...ss.querySelectorAll(".ss-stage img")];
  if (slides.length < 2) return;
  const dots = [...ss.querySelectorAll(".ss-dot")];
  let i = 0,
    timer;
  const show = (n) => {
    slides[i].classList.remove("is-active");
    dots[i]?.classList.remove("is-active");
    i = (n + slides.length) % slides.length;
    slides[i].classList.add("is-active");
    dots[i]?.classList.add("is-active");
  };
  const play = () => {
    clearInterval(timer);
    timer = setInterval(() => show(i + 1), 5000);
  };
  dots.forEach((d, n) =>
    d.addEventListener("click", () => {
      show(n);
      play();
    }),
  );
  play();
});
