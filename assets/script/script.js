const body = document.body;
const burger = document.querySelector(".top-bar__burger");
const burgerIcon = document.querySelector(".top-bar__burger-icon");
const menuPanel = document.querySelector(".menu-panel");
const menuLinks = document.querySelectorAll(".menu-panel__link");

function openMenu() {
  menuPanel.classList.add("menu-panel--open");
  body.classList.add("page--menu-open");
  burgerIcon.src = "./assets/images/icon-close.svg";
}

function closeMenu() {
  menuPanel.classList.remove("menu-panel--open");
  body.classList.remove("page--menu-open");
  burgerIcon.src = "./assets/images/icon-hamburger.svg";
}

burger.addEventListener("click", () => {
  if (menuPanel.classList.contains("menu-panel--open")) {
    closeMenu();
  } else {
    openMenu();
  }
});

menuLinks.forEach((menuLink) => {
  menuLink.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024) {
    closeMenu();
  }
});
