import {
  getLocalStorage,
  updateCartCount,
  loadHeaderFooter,
} from "./utils.mjs";

loadHeaderFooter();

function renderCartContents() {
  const cartItems = getLocalStorage("so-cart");
  const productList = document.querySelector(".cart-list");
  const cartFooter = document.querySelector(".cart-footer");
  const checkoutLink = document.querySelector(".cart-checkout");
  const clearCartButton = document.querySelector(".clear-cart");
  const cartActions = document.querySelector(".cart-actions");

  if (cartItems && cartItems.length > 0) {
    productList.replaceChildren();

    cartItems.forEach((item, index) => {
      const cartItem = document.createElement("li");
      cartItem.classList.add("cart-card");
      cartItem.innerHTML = cartItemTemplate(item, index);

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.classList.add("button--danger", "remove-button");
      removeButton.textContent = "Remove";
      removeButton.addEventListener("click", () => {
        removeFromCart(index);
        updateCartCount();
      });

      cartItem.querySelector(".cart-card__actions").appendChild(removeButton);
      productList.appendChild(cartItem);
    });

    const total = cartItems.reduce(
      (sum, item) => sum + item.FinalPrice * item.Quantity,
      0
    );

    cartFooter.innerHTML = `<p class="cart-total"><span>Order total</span>$${total.toFixed(2)}</p>`;
    cartFooter.classList.remove("hide");
    checkoutLink.classList.remove("hide");
    clearCartButton.classList.remove("hide");
    cartActions.classList.remove("hide");
  } else {
    productList.innerHTML =
      `<li class="cart-empty"><strong>Your cart is empty.</strong><span>Looks like your next adventure is still waiting.</span><a class="button" href="../index.html">Browse Products</a></li>`;
    cartFooter.classList.add("hide");
    checkoutLink.classList.add("hide");
    clearCartButton.classList.add("hide");
    cartActions.classList.add("hide");
  }
}

function cartItemTemplate(item, index) {
  if (item.Quantity === undefined) {
    item.Quantity = 1;
  }

  const itemPrice = item.FinalPrice * item.Quantity;
  const productUrl = `../product-pages/index.html?product=${item.Id}`;
  const color = Array.isArray(item.Colors)
    ? item.Colors[0]?.ColorName
    : item.Colors?.ColorName;

  return `<a href="${productUrl}" class="cart-card__image" aria-label="View ${item.Name}">
    <img
      src="${item.Images.PrimaryMedium || item.Images.PrimarySmall}"
      alt="${item.Name}"
      loading="lazy"
    />
  </a>
  <div class="cart-card__details">
    <p class="cart-card__eyebrow">Adventure gear</p>
    <a href="${productUrl}" class="cart-card__title-link">
      <h3 class="card__name">${item.Name}</h3>
    </a>
    <p class="cart-card__color"><span>Color</span>${color || "Not specified"}</p>
    <p class="cart-card__unit-price">$${Number(item.FinalPrice).toFixed(2)} each</p>
  </div>
  <div class="cart-card__actions">
    <p class="cart-card__price"><span>Item total</span>$${itemPrice.toFixed(2)}</p>
    <div class="quantity-controls" aria-label="Quantity controls">
      <button type="button" class="button--icon decrease-quantity" data-index="${index}" aria-label="Decrease quantity">−</button>
      <p class="cart-card__quantity"><span class="sr-only">Quantity:</span>${item.Quantity}</p>
      <button type="button" class="button--icon increase-quantity" data-index="${index}" aria-label="Increase quantity">+</button>
    </div>
  </div>`;
}

function removeFromCart(index) {
  const cartItems = getLocalStorage("so-cart");
  if (cartItems && cartItems.length > index) {
    cartItems.splice(index, 1);
    localStorage.setItem("so-cart", JSON.stringify(cartItems));
    renderCartContents();
  }
}

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("decrease-quantity")) {
    decreaseQuantity(event.target.dataset.index);
  } else if (event.target.classList.contains("increase-quantity")) {
    increaseQuantity(event.target.dataset.index);
  }
});

function decreaseQuantity(index) {
  const cartItems = getLocalStorage("so-cart");
  if (cartItems && cartItems.length > index && cartItems[index].Quantity > 1) {
    cartItems[index].Quantity--;
    updateCartAndRender(cartItems);
  }
}

function increaseQuantity(index) {
  const cartItems = getLocalStorage("so-cart");
  if (cartItems && cartItems.length > index) {
    if (cartItems[index].Quantity === undefined) {
      cartItems[index].Quantity = 1;
    }
    cartItems[index].Quantity++;
    updateCartAndRender(cartItems);
  }
}

function updateCartAndRender(cartItems) {
  localStorage.setItem("so-cart", JSON.stringify(cartItems));
  renderCartContents();
  updateCartCount();
}

document.querySelector(".clear-cart").addEventListener("click", () => {
  const confirmed = window.confirm(
    "Clear every item from your cart? This cannot be undone."
  );

  if (confirmed) {
    localStorage.setItem("so-cart", "[]");
    renderCartContents();
    updateCartCount();
  }
});

renderCartContents();
