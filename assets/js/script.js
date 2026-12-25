const menuButton = document.getElementById("menu-duymesi");
const themeButton = document.getElementById("tema-duymesi");
const savedTheme = localStorage.getItem("skywings-theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
const updateThemeButton = () => {
  if (!themeButton) return;
  const dark = document.documentElement.dataset.theme === "dark" ||
    (!document.documentElement.dataset.theme && window.matchMedia("(prefers-color-scheme: dark)").matches);
  themeButton.innerHTML = `<i class="ri-${dark ? "sun" : "moon"}-line" aria-hidden="true"></i><span>${dark ? "Light mode" : "Dark mode"}</span>`;
};
themeButton?.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  document.documentElement.dataset.theme = isDark ? "light" : "dark";
  localStorage.setItem("skywings-theme", document.documentElement.dataset.theme);
  updateThemeButton();
});
updateThemeButton();
const navigationLinks = document.getElementById("naviqasiya-keçidleri");
const menuButtonIcon = menuButton?.querySelector("i");
if (menuButton && navigationLinks && menuButtonIcon) {
  menuButton.addEventListener("click", () => {
    navigationLinks.classList.toggle("open");
    const isOpen = navigationLinks.classList.contains("open");
    menuButtonIcon.className = isOpen ? "ri-close-line" : "ri-menu-line";
  });
  navigationLinks.addEventListener("click", () => {
    navigationLinks.classList.remove("open");
    menuButtonIcon.className = "ri-menu-line";
  });
}
const nav = document.querySelector("nav");
const backToTop = document.getElementById("back-to-top");
window.addEventListener("scroll", () => {
  if (nav && window.scrollY > 250) {
    nav.classList.add("nav-scroll");
  } else {
    nav?.classList.remove("nav-scroll");
  }
  backToTop?.classList.toggle("show", window.scrollY > 250);
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const scrollRevealSettings = {
  origin: "bottom",
  distance: "50px",
  duration: 1000,
};
const reveal = window.ScrollReveal?.();
if (reveal) reveal.reveal(".basliq-sekli img", {
  ...scrollRevealSettings,
  origin: "right",
});
if (!reveal) {
  // ScrollReveal is an enhancement; the page remains usable without the CDN.
} else {
ScrollReveal().reveal(".basliq-mezmunu p", {
  ...scrollRevealSettings,
  delay: 500,
});
ScrollReveal().reveal(".basliq-mezmunu h1", {
  ...scrollRevealSettings,
  delay: 1000,
});
ScrollReveal().reveal(".basliq-duymeleri", {
  ...scrollRevealSettings,
  delay: 1500,
});
ScrollReveal().reveal(".destinasiya-karti", {
  ...scrollRevealSettings,
  interval: 500,
});
ScrollReveal().reveal(".teqdimat-sekli img", {
  ...scrollRevealSettings,
  origin: "left",
});
ScrollReveal().reveal(".teqdimat-mezmunu h4", {
  ...scrollRevealSettings,
  delay: 500,
});
ScrollReveal().reveal(".teqdimat-mezmunu p", {
  ...scrollRevealSettings,
  delay: 1000,
});
ScrollReveal().reveal(".teqdimat-duymesi", {
  ...scrollRevealSettings,
  delay: 1500,
});
ScrollReveal().reveal(".statistika-karti", {
  ...scrollRevealSettings,
  interval: 500,
});
ScrollReveal().reveal(".kesisf-karti", {
  ...scrollRevealSettings,
  interval: 500,
});
}
const swiper = window.Swiper ? new Swiper(".swiper", {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
}) : null;
