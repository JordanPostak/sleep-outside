import { getParam, loadHeaderFooter } from "./utils.mjs";
import { productDetails } from "./productDetails.mjs";
import { getProductsByCategory, findProductById } from "./externalServices.mjs";

loadHeaderFooter();

const productId = getParam("product");

async function getCategoryAndProductName() {
  try {
    // Fetch the selected product once, then use its category for the count.
    const product = await findProductById(productId);

    // Extract the category and product name
    const category = product.Category;
    const productName = product.NameWithoutBrand;

    // Render the product immediately while the category count loads separately.
    productDetails(productId, product);

    // Update the breadcrumb links with the product information we already have.
    document.getElementById("categoryBreadcrumb").textContent = category;
    document.getElementById("productBreadcrumb").textContent = productName;

    // Get the element by its ID
    const categoryBreadcrumb = document.getElementById("categoryBreadcrumb");

    // Update the href attribute
    categoryBreadcrumb.href = `/product-list/?category=${category}`;

    const categoryProducts = await getProductsByCategory(category);
    categoryBreadcrumb.textContent =
      `${category} (${categoryProducts.length} items)`;
  } catch (error) {
    console.error(error);
  }
}

getCategoryAndProductName();
