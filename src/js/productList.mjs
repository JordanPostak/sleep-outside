import { getProductsByCategory } from "./externalServices.mjs";
import { renderList } from "./utils.mjs";
//This file defines a function productList that is responsible for rendering a list of products. It imports the getProductsByCategory function from an external service, defines a product card template, and exports the productList function.

function searchList(container) {
  const elements = Array.from(container.querySelectorAll(".product-card")).map(
    (product) => ({
      element: product,
      brand: product.querySelector(".card__brand").textContent.toLowerCase(),
      name: product.querySelector(".card__name").textContent.toLowerCase(),
    })
  );
  const searchBar = document.querySelector(".search-products input");

  searchBar.addEventListener("input", (event) => {
    const search = event.target.value.toLowerCase();
    elements.forEach((product) => {
      const matches =
        product.brand.includes(search) || product.name.includes(search);
      product.element.classList.toggle("hide", !matches);
    });
  });
}

export default async function productList(selector, category, limit = 4) {
  const data = await getProductsByCategory(category);
  const path = window.location.pathname;
  const isMainPage = path === "/index.html" || path === "/";
  const availableProducts = data.filter(
    (product) => product.Images?.PrimarySmall
  );
  const items = isMainPage
    ? availableProducts.slice(0, limit)
    : availableProducts;

  renderList(productCardTemplate, selector, items);
  searchList(selector);
  return data;
}

function productCardTemplate(product) {
    const suggestedRetailPrice = product.SuggestedRetailPrice || 0;
    const listPrice = product.ListPrice || 0;
    
    // Calculate the discount percentage
    const discountPercentage = ((suggestedRetailPrice - listPrice) / suggestedRetailPrice) * 100;

    return `<li class="product-card">
            <a href="/product-pages/index.html?product=${product.Id}">
            <img
                src="${product.Images.PrimaryMedium}"
                srcset="${product.Images.PrimarySmall} 300w,
                        ${product.Images.PrimaryMedium} 500w,
                        ${product.Images.PrimaryLarge} 501w"
                sizes="(max-width: 600px) 100vw, 25vw"
                loading="lazy"
                decoding="async"
                alt="Image of ${product.Name}"
            />
            <h3 class="card__brand">${product.Brand.Name}</h3>
            <h2 class="card__name">${product.NameWithoutBrand}</h2>
            <p class="product-card__price">
            $${listPrice.toFixed(2)}  
            <span class="discount-percentage">
            (${discountPercentage.toFixed(0)}% off)</span>
        </p></a>
        </li>`;
}
export { productList, productCardTemplate };
