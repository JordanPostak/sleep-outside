import {
  loadHeaderFooter,
  saveDemoOrder,
  setLocalStorage,
  updateCartCount,
} from "./utils.mjs";
import checkoutProcess from "./checkoutProcess.mjs";

loadHeaderFooter();

const form = document.querySelector("#checkout-form");
const demoDialog = document.querySelector("#demo-checkout-dialog");
const closeDialogButtons = demoDialog.querySelectorAll(
  ".demo-dialog__close, .demo-dialog__done"
);

checkoutProcess.init("so-cart", document.querySelector("#order-summary"));

form
  .querySelector("#zip")
  .addEventListener(
    "blur",
    checkoutProcess.calculateOrderTotal.bind(checkoutProcess)
  );

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const submitButton = form.querySelector("button[type='submit']");
  const status = document.querySelector("#checkout-status");

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Simulating Checkout…";
  status.textContent = "Running the checkout demonstration…";

  window.setTimeout(() => {
    submitButton.disabled = false;
    submitButton.textContent = "Run Demo Checkout";
    status.textContent =
      "Demo complete—a local summary was added to Recent Orders and the cart was cleared.";
    saveDemoOrder(checkoutProcess.list, checkoutProcess.orderTotal);
    setLocalStorage("so-cart", []);
    updateCartCount();
    demoDialog.showModal();
  }, 900);
});

closeDialogButtons.forEach((button) => {
  button.addEventListener("click", () => demoDialog.close());
});

demoDialog.addEventListener("click", (event) => {
  if (event.target === demoDialog) {
    demoDialog.close();
  }
});
