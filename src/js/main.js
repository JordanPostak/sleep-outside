import productList from "./productList.mjs";
import { loadHeaderFooter } from "./utils.mjs";
import { loadAlerts } from "./alertModule.js";
import "./welcomeBanner.js";

const container = document.querySelector(".product-list");

loadAlerts();
loadHeaderFooter();
productList(container, "tents");

const newsletterForm = document.querySelector(".newsletter-signup form");
const newsletterStatus = document.querySelector(".newsletter-status");

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const submitButton = newsletterForm.querySelector("button[type='submit']");

  if (!newsletterForm.checkValidity()) {
    newsletterForm.reportValidity();
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Demo Complete!";
  newsletterStatus.textContent = "Demo complete—your email was not saved or sent.";
  newsletterForm.reset();

  window.setTimeout(() => {
    submitButton.disabled = false;
    submitButton.textContent = "Try Demo Signup";
  }, 1800);
});
