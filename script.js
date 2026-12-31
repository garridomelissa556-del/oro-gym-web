// El menú usa enlaces nativos para conservar el historial y el foco del navegador.
function showPlans(type) {
  if (type !== "estudiante" && type !== "adulto") return;

  const categories = ["estudiante", "adulto"];
  const panels = categories.map(name => document.getElementById("planes-" + name));
  const buttons = document.querySelectorAll(".toggle-btn");
  if (panels.some(panel => !panel) || buttons.length !== panels.length) return;

  categories.forEach((name, index) => {
    const active = name === type;
    panels[index].classList.toggle("plan-hidden", !active);
    const button = buttons[index];
    button.classList.toggle("active", active);
    button.setAttribute("aria-controls", panels[index].id);
    button.setAttribute("aria-pressed", String(active));
  });
}

showPlans("estudiante");

// Los elementos deben seguir siendo legibles sin animación ni IntersectionObserver.
const cards = document.querySelectorAll(".fade-in");
const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
if (reduceMotion || !window.IntersectionObserver) {
  cards.forEach(card => card.classList.add("visible"));
} else {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.1 });
  cards.forEach(card => observer.observe(card));
}
