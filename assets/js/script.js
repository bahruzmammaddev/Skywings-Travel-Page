const menuButton = document.getElementById("menu-duymesi");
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
const bookingModal = document.getElementById("rezervasiya");
const bookingForm = document.getElementById("rezervasiya-formu");
const modalStatus = document.getElementById("modal-status");
const setModalState = (isOpen) => {
  bookingModal?.classList.toggle("open", isOpen);
  bookingModal?.setAttribute("aria-hidden", String(!isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
};
document.querySelectorAll("[data-open-booking]").forEach((element) => {
  element.addEventListener("click", (event) => {
    event.preventDefault();
    setModalState(true);
  });
});
document.querySelectorAll("[data-close-booking]").forEach((element) => {
  element.addEventListener("click", () => setModalState(false));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setModalState(false);
});
bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(bookingForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const destination = String(formData.get("destination") || "").trim();
  const namePattern = /^[\p{L} .'-]{2,60}$/u;
  const destinationPattern = /^[\p{L}0-9 .,'-]{2,80}$/u;

  if (!namePattern.test(name)) {
    bookingForm.elements.name.setCustomValidity("Ad yalnız hərflərdən və boşluqlardan ibarət olmalıdır.");
  } else {
    bookingForm.elements.name.setCustomValidity("");
  }
  if (!destinationPattern.test(destination)) {
    bookingForm.elements.destination.setCustomValidity("Gedəcəyiniz yeri düzgün daxil edin.");
  } else {
    bookingForm.elements.destination.setCustomValidity("");
  }
  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    return;
  }
  modalStatus.textContent = "Sorğunuz qəbul edildi. Tezliklə sizinlə əlaqə saxlayacağıq.";
  bookingForm.reset();
});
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
