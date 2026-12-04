// UTOPIA Club — interakcje strony

// 1. Zmiana tła paska nawigacji po przewinięciu
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

// 2. Menu mobilne (hamburger)
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});
// zamykanie menu po kliknięciu w link
navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navMenu.classList.remove("open"));
});

// 3. Animacja pojawiania się kart przy przewijaniu
const cards = document.querySelectorAll(".event-card, .rule-card, .about-text");
cards.forEach(card => card.classList.add("reveal"));

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
cards.forEach(card => observer.observe(card));