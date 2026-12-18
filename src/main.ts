import "./styles.css";
import { projects, type Project } from "./projects";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function link(label: string, href: string, className: string): HTMLAnchorElement {
  const a = el("a", className, label);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}

function renderProject(p: Project, index: number): HTMLElement {
  const card = el("article", "project reveal");
  card.style.setProperty("--hue", String(p.hue));
  card.style.setProperty("--i", String(index));

  const body = el("div", "project-body");
  body.append(
    el("p", "eyebrow", p.kicker),
    el("h3", "project-title", p.title),
    el("p", "project-summary", p.summary),
    el("p", "project-result", p.result),
  );

  const tags = el("div", "tags");
  p.tags.forEach((t) => tags.append(el("span", "tag", t)));

  const actions = el("div", "cta");
  actions.append(link("Live demo", p.demo, "btn primary"), link("Code", p.code, "btn ghost"));
  body.append(tags, actions);

  const art = el("div", "project-art");
  art.setAttribute("aria-hidden", "true");
  art.append(el("span", "orb"), el("span", "orb two"));

  card.append(body, art);
  return card;
}

function mountProjects(): void {
  const host = document.getElementById("project-list");
  if (!host) return;
  projects.forEach((p, i) => host.append(renderProject(p, i)));
}

function setupReveal(): void {
  const items = document.querySelectorAll<HTMLElement>(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((n) => n.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
  );
  items.forEach((n, i) => {
    n.style.transitionDelay = `${(i % 4) * 60}ms`;
    io.observe(n);
  });
}

function animateCount(node: HTMLElement): void {
  const to = Number(node.dataset.to ?? "0");
  const suffix = node.dataset.suffix ?? "";
  if (reduceMotion) {
    node.textContent = to.toLocaleString("en-IN") + suffix;
    return;
  }
  const duration = 1400;
  const start = performance.now();
  const tick = (now: number): void => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    node.textContent = Math.round(to * eased).toLocaleString("en-IN") + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function setupCounters(): void {
  const nums = document.querySelectorAll<HTMLElement>(".num");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animateCount(e.target as HTMLElement);
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.6 },
  );
  nums.forEach((n) => io.observe(n));
}

function setupScroll(): void {
  const nav = document.getElementById("nav");
  const bar = document.getElementById("progress");
  let ticking = false;

  const update = (): void => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    nav?.classList.toggle("solid", y > 24);
    if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    document.documentElement.style.setProperty("--hero-shift", String(Math.min(y, 800)));
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}

mountProjects();
setupReveal();
setupCounters();
setupScroll();
