/* ============================================================
   RR LEGACY GROUP - STATIC INTERACTION LAYER
   ============================================================ */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const yearNode = document.getElementById("year");
if (yearNode) yearNode.textContent = new Date().getFullYear();

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-menu a");

if (menuToggle && mobileMenu) {
  const setMenuState = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  };

  menuToggle.addEventListener("click", () => {
    setMenuState(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1060) setMenuState(false);
  });
}

const revealGroups = document.querySelectorAll("[data-reveal], [data-stagger]");

if (reduceMotion) {
  revealGroups.forEach((node) => node.classList.add("is-visible"));
} else if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -64px 0px",
    }
  );

  revealGroups.forEach((node) => revealObserver.observe(node));
} else {
  revealGroups.forEach((node) => node.classList.add("is-visible"));
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    const offset = (header ? header.offsetHeight : 0) + 14;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  });
});

const navLinks = document.querySelectorAll(".desktop-nav a");
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
      });
    },
    {
      threshold: [0.22, 0.4, 0.62],
      rootMargin: "-18% 0px -56% 0px",
    }
  );

  sections.forEach((section) => navObserver.observe(section));
}

if (header) {
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 28);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

const canvas = document.querySelector(".ambient-canvas");
const heroBg = document.querySelector(".hero-bg");
const heroConsole = document.querySelector(".hero-console");

if (canvas) {
  const context = canvas.getContext("2d", { alpha: true });
  const pointer = { x: 0.5, y: 0.35, active: false };
  let width = 0;
  let height = 0;
  let points = [];
  let frameId = 0;

  const makePoints = () => {
    const count = Math.min(96, Math.max(42, Math.round(width / 18)));
    points = Array.from({ length: count }, (_, index) => {
      const lane = index % 4;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (0.16 + lane * 0.025),
        vy: (Math.random() - 0.5) * (0.12 + lane * 0.018),
        tone: lane,
      };
    });
  };

  const resizeCanvas = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    makePoints();
  };

  const lineColor = (tone, alpha) => {
    if (tone === 1) return `rgba(140, 108, 255, ${alpha})`;
    if (tone === 2) return `rgba(216, 180, 95, ${alpha})`;
    if (tone === 3) return `rgba(93, 240, 164, ${alpha})`;
    return `rgba(63, 217, 255, ${alpha})`;
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);

    const horizon = context.createLinearGradient(0, height * 0.18, width, height * 0.92);
    horizon.addColorStop(0, "rgba(63, 217, 255, 0.04)");
    horizon.addColorStop(0.45, "rgba(140, 108, 255, 0.035)");
    horizon.addColorStop(1, "rgba(93, 240, 164, 0.035)");
    context.fillStyle = horizon;
    context.fillRect(0, 0, width, height);

    points.forEach((point, index) => {
      if (!reduceMotion) {
        point.x += point.vx;
        point.y += point.vy;
      }

      if (point.x < -20) point.x = width + 20;
      if (point.x > width + 20) point.x = -20;
      if (point.y < -20) point.y = height + 20;
      if (point.y > height + 20) point.y = -20;

      for (let otherIndex = index + 1; otherIndex < points.length; otherIndex += 1) {
        const other = points[otherIndex];
        const dx = point.x - other.x;
        const dy = point.y - other.y;
        const distance = Math.hypot(dx, dy);

        if (distance < 142) {
          const alpha = (1 - distance / 142) * 0.18;
          context.strokeStyle = lineColor(point.tone, alpha);
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }

      const pointerDistance = Math.hypot(point.x - pointer.x * width, point.y - pointer.y * height);
      const pointAlpha = pointer.active && pointerDistance < 230 ? 0.72 : 0.38;
      context.fillStyle = lineColor(point.tone, pointAlpha);
      context.fillRect(point.x - 1.2, point.y - 1.2, 2.4, 2.4);
    });

    if (pointer.active) {
      const glow = context.createRadialGradient(
        pointer.x * width,
        pointer.y * height,
        0,
        pointer.x * width,
        pointer.y * height,
        280
      );
      glow.addColorStop(0, "rgba(63, 217, 255, 0.12)");
      glow.addColorStop(0.38, "rgba(140, 108, 255, 0.06)");
      glow.addColorStop(1, "rgba(63, 217, 255, 0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);
    }

    if (!reduceMotion) frameId = requestAnimationFrame(draw);
  };

  resizeCanvas();
  draw();

  if (!reduceMotion) {
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener(
      "pointermove",
      (event) => {
        pointer.x = event.clientX / window.innerWidth;
        pointer.y = event.clientY / window.innerHeight;
        pointer.active = true;
      },
      { passive: true }
    );
    window.addEventListener("pointerleave", () => {
      pointer.active = false;
    });
  }

  window.addEventListener("beforeunload", () => {
    if (frameId) cancelAnimationFrame(frameId);
  });
}

if (!reduceMotion && heroBg && heroConsole) {
  window.addEventListener(
    "pointermove",
    (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 12;
      const y = (event.clientY / window.innerHeight - 0.5) * 10;
      heroBg.style.transform = `scale(1.04) translate(${x * -0.35}px, ${y * -0.35}px)`;
      heroConsole.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
    },
    { passive: true }
  );
}
