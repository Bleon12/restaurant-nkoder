const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (!navbar) {
    return;
  }
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

const landingIntro = document.getElementById("landingIntro");
const skipIntro = document.getElementById("skipIntro");

const closeIntro = () => {
  if (!landingIntro || landingIntro.dataset.closed === "true") {
    return;
  }
  landingIntro.dataset.closed = "true";
  landingIntro.style.animation = "none";
  landingIntro.style.transition = "opacity 0.45s ease";
  landingIntro.style.opacity = "0";
  landingIntro.style.pointerEvents = "none";
  setTimeout(() => landingIntro.remove(), 480);
};

if (skipIntro) {
  skipIntro.addEventListener("click", closeIntro);
}

if (landingIntro) {
  setTimeout(closeIntro, 4400);
}

const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
if (burger && navLinks) {
  burger.addEventListener("click", (event) => {
    event.stopPropagation();
    burger.classList.toggle("active");
    navLinks.classList.toggle("active");
    burger.setAttribute("aria-expanded", navLinks.classList.contains("active") ? "true" : "false");
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) {
      return;
    }
    if (!navLinks.contains(target) && !burger.contains(target)) {
      burger.classList.remove("active");
      navLinks.classList.remove("active");
      burger.setAttribute("aria-expanded", "false");
    }
  });
}
