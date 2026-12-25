const bookingModal = document.getElementById("rezervasiya");
const bookingForm = document.getElementById("rezervasiya-formu");
const modalStatus = document.getElementById("modal-status");

const setModalState = (isOpen) => {
  bookingModal?.classList.toggle("open", isOpen);
  bookingModal?.setAttribute("aria-hidden", String(!isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
  if (isOpen) bookingForm?.elements.name.focus();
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
  const destination = String(formData.get("destination") || "").trim();
  const namePattern = /^[\p{L} .'-]{2,60}$/u;
  const destinationPattern = /^[\p{L}0-9 .,'-]{2,80}$/u;

  bookingForm.elements.name.setCustomValidity(
    namePattern.test(name) ? "" : "Adı düzgün daxil edin."
  );
  bookingForm.elements.destination.setCustomValidity(
    destinationPattern.test(destination)
      ? ""
      : "Gedəcəyiniz yeri düzgün daxil edin."
  );

  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    return;
  }

  modalStatus.textContent = "Sorğunuz qəbul edildi. Tezliklə sizinlə əlaqə saxlayacağıq.";
  bookingForm.reset();
});
