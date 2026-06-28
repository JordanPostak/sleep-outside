// wrapper for querySelector...returns matching element
export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}
// or a more concise version if you are into that sort of thing:
// export const qs = (selector, parent = document) => parent.querySelector(selector);

// retrieve data from localstorage
export function getLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}
// save data to local storage
export function setLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

const demoOrdersKey = "so-demo-orders";

export function saveDemoOrder(items, total) {
  const orders = getLocalStorage(demoOrdersKey) || [];
  const order = {
    id: Date.now(),
    createdAt: new Date().toISOString(),
    total: Number(total),
    items: items.map((item) => ({
      name: item.Name,
      quantity: item.Quantity || 1,
    })),
  };

  setLocalStorage(demoOrdersKey, [order, ...orders].slice(0, 5));
  window.dispatchEvent(new CustomEvent("demo-orders-updated"));
  return order;
}

function initializeRecentOrders() {
  const wrapper = document.querySelector(".recent-orders");
  if (!wrapper) return;

  const trigger = wrapper.querySelector(".recent-orders__trigger");
  const panel = wrapper.querySelector(".recent-orders__panel");
  const closeButton = wrapper.querySelector(".recent-orders__close");
  const clearButton = wrapper.querySelector(".recent-orders__clear");
  const list = wrapper.querySelector(".recent-orders__list");
  const count = wrapper.querySelector(".recent-orders__count");

  const closePanel = () => {
    panel.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
  };

  const renderOrders = () => {
    const orders = getLocalStorage(demoOrdersKey) || [];
    list.replaceChildren();
    count.hidden = orders.length === 0;
    count.textContent = orders.length;
    clearButton.hidden = orders.length === 0;

    if (orders.length === 0) {
      const emptyMessage = document.createElement("p");
      emptyMessage.classList.add("recent-orders__empty");
      emptyMessage.textContent =
        "No demo orders yet. Complete the demo checkout to see one here.";
      list.appendChild(emptyMessage);
      return;
    }

    orders.forEach((order) => {
      const card = document.createElement("article");
      const heading = document.createElement("div");
      const date = document.createElement("time");
      const price = document.createElement("strong");
      const itemsText = document.createElement("p");

      card.classList.add("recent-order-card");
      heading.classList.add("recent-order-card__heading");
      date.dateTime = order.createdAt;
      date.textContent = new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(order.createdAt));
      price.textContent = `$${Number(order.total).toFixed(2)}`;
      itemsText.textContent = order.items
        .map((item) => `${item.quantity}× ${item.name}`)
        .join(", ");

      heading.append(date, price);
      card.append(heading, itemsText);
      list.appendChild(card);
    });
  };

  trigger.addEventListener("click", () => {
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    trigger.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) renderOrders();
  });

  closeButton.addEventListener("click", closePanel);
  clearButton.addEventListener("click", () => {
    localStorage.removeItem(demoOrdersKey);
    renderOrders();
  });

  document.addEventListener("click", (event) => {
    if (!wrapper.contains(event.target)) closePanel();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePanel();
  });
  window.addEventListener("demo-orders-updated", renderOrders);

  renderOrders();
}
// set a listener for both touchend and click
export function setClick(selector, callback) {
  qs(selector).addEventListener("touchend", (event) => {
    event.preventDefault();
    callback();
  });
  qs(selector).addEventListener("click", callback);
}

export function getParam(param = "product"){
  const url = new URL(window.location.href);
  const parameter = url.searchParams.get(param);
  return parameter;
}

export function renderList(templateFn, parentElement, list, position = "afterbegin", clear = true) {
  if (clear) {
    // Convert HTMLCollection to array
    Array.from(parentElement.children).forEach((child) => {
      child.remove();
    });
  }
  const htmlStrings = list.map((item) => templateFn(item));
  parentElement.insertAdjacentHTML(position, htmlStrings.join(""));
}

export async function renderWithTemplate(templateFn, parentElement, data, callback, position = "afterbegin", clear = true) {
  if (clear) {
    parentElement.innerHTML = "";
  }
  const html = await templateFn(data);
  parentElement.insertAdjacentHTML(position, html);
  if (callback) {
    callback(data);
  }
}

function loadTemplate(path) {
  return async function () {
    const res = await fetch(path);
    if (res.ok) {
      const html = await res.text();
      return html;
    }
  };
}

export async function loadHeaderFooter() {
  const headerTemplateFn = loadTemplate("/partials/header.html");
  const footerTemplateFn = loadTemplate("/partials/footer.html");
  const header = document.querySelector("header");
  const footer = document.querySelector("footer");
  await renderWithTemplate(headerTemplateFn, header);
  await renderWithTemplate(footerTemplateFn, footer);
  initializeRecentOrders();
}


export function updateCartCount() {
  const selectInterval = setInterval(() => {
    const cartCountElement = document.querySelector(".cart-count");
    // Retrieve cart data from local storage
    const cartItems = getLocalStorage("so-cart");
    if (cartCountElement) {
      if (cartItems && cartItems.length > 0) {
        // Calculate the total quantity of items in the cart
        let totalQuantity = 0;
        cartItems.forEach((item) => {
          totalQuantity += item.Quantity;
        });

        // Update the cart count element with the total quantity
        cartCountElement.style.display = "inline-block";
        cartCountElement.textContent = totalQuantity;
      } else {
        // Hide the cart count element when the cart is empty
        cartCountElement.style.display = "none";
      }
      clearInterval(selectInterval);
    }
  }, 25);
}

export function alertMessage(message, scroll = true){
  const alert = document.createElement("div");
  alert.classList.add("alert");

  alert.innerHTML = `<p>${message}</p><span>X</span>`;

  alert.addEventListener("click", function(e){
    if(e.target.tagName === "SPAN"){
      main.removeChild(this);
    }
  });

  const main = document.querySelector("main");
  main.prepend(alert);
  if(scroll){
    window.scrollTo(0,0);
  }
}
