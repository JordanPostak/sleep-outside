const productModal = document.getElementById("product-modal");
const closeButton = productModal.querySelector(".close-modal");
let lastFocusedElement;

function openProductSummary(trigger) {
  lastFocusedElement = trigger;
  productModal.hidden = false;
  document.body.classList.add("modal-open");
  closeButton.focus();
}

function closeProductSummary() {
  productModal.hidden = true;
  document.body.classList.remove("modal-open");
  lastFocusedElement?.focus();
}

document.addEventListener("click", (event) => {
  const summaryButton = event.target.closest("#quickViewBtn");

  if (summaryButton) openProductSummary(summaryButton);
  if (event.target === productModal) closeProductSummary();
});

closeButton.addEventListener("click", closeProductSummary);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !productModal.hidden) closeProductSummary();
});
