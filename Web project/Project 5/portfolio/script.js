const helloButton = document.querySelector("#hello-button");
const helloMessage = document.querySelector("#hello-message");
const currentYear = document.querySelector("#current-year");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

helloButton.addEventListener("click", () => {
  helloMessage.textContent = "Hello! Thanks for visiting — hope your day is going well.";
});

currentYear.textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
  }
});
