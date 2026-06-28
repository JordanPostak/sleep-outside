//This is responsible for handling the product list page. It imports functions and data from other files, loads a list of products, and updates the page based on user interactions.

import productList from "../js/productList.mjs";
import { loadHeaderFooter, getParam } from "../js/utils.mjs";
import { loadAlerts } from "../js/alertModule.js";

const container = document.querySelector(".product-list");

let category = getParam("category");

loadAlerts();
loadHeaderFooter();

function sortProductCards(sortBy) {
  const cards = Array.from(container.querySelectorAll(".product-card"));

  cards.sort((firstCard, secondCard) => {
    const firstName = firstCard.querySelector(".card__name").textContent;
    const secondName = secondCard.querySelector(".card__name").textContent;
    const firstPrice = Number.parseFloat(
      firstCard.querySelector(".product-card__price").textContent.match(/[\d.]+/)[0]
    );
    const secondPrice = Number.parseFloat(
      secondCard.querySelector(".product-card__price").textContent.match(/[\d.]+/)[0]
    );

    switch (sortBy) {
      case "name-desc":
        return secondName.localeCompare(firstName);
      case "price-asc":
        return firstPrice - secondPrice;
      case "price-desc":
        return secondPrice - firstPrice;
      default:
        return firstName.localeCompare(secondName);
    }
  });

  container.replaceChildren(...cards);
}

productList(container, category)
  .then((data) => {
    let prettyCategory = category[0].toUpperCase() + category.slice(1);

    // Update the breadcrumb links with the correct category and product names.
    document.getElementById("categoryBreadcrumb").textContent =
      prettyCategory + ` (${data.length} items)`;
    document.querySelector("title").textContent += prettyCategory;
    document.querySelector(
      ".products h2"
    ).textContent += `: ${prettyCategory} (${data.length} items)`;

    const sorter = document.getElementById("sorter");
    sortProductCards(sorter.value);
    sorter.addEventListener("change", (event) => {
      sortProductCards(event.target.value);
    });
  })
  .catch((error) => {
    console.error(error);
    // Handle errors here
  });
