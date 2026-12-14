const progress = document.querySelector(".scroll-progress");
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".site-menu");
const menuLinks = menu.querySelectorAll("a");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.transform = `scaleX(${amount})`;
};

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

const setMenuOpen = (open) => {
  menuToggle.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-hidden", String(!open));
  menu.inert = !open;
  document.body.classList.toggle("menu-open", open);
  menuToggle.querySelector(".menu-label").textContent = open ? "Close" : "Menu";
};

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});
menuLinks.forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 },
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  const glow = document.querySelector(".cursor-glow");
  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let currentX = pointerX;
  let currentY = pointerY;

  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    glow.classList.add("is-active");
  });
  window.addEventListener("pointerleave", () => glow.classList.remove("is-active"));

  const animateGlow = () => {
    currentX += (pointerX - currentX) * 0.12;
    currentY += (pointerY - currentY) * 0.12;
    glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    requestAnimationFrame(animateGlow);
  };
  animateGlow();
}

const clock = document.querySelector(".local-time");
const updateClock = () => {
  clock.textContent = `— ${new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Lagos",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date())}`;
};
updateClock();
window.setInterval(updateClock, 1000);

document.querySelector("#copyright-year").textContent = new Date().getFullYear();
