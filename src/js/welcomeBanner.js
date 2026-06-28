const modal = document.getElementById("myModal");
const closeButton = modal.querySelector(".close");
const registerButton = document.getElementById("registerButton");
const emailInput = document.getElementById("email");
const sessionKey = "sleepOutsideWelcomeShown";

function closeModal() {
  modal.hidden = true;
}

function showModalOncePerSession() {
  if (sessionStorage.getItem(sessionKey)) return;

  sessionStorage.setItem(sessionKey, "true");
  modal.hidden = false;
  closeButton.focus();
}

closeButton.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

registerButton.addEventListener("click", () => {
  closeModal();
  emailInput.scrollIntoView({ behavior: "smooth", block: "center" });
  emailInput.focus({ preventScroll: true });
});

showModalOncePerSession();
