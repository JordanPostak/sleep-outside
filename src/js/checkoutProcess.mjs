import { getLocalStorage } from "./utils.mjs";

const checkoutProcess = {
  key: "",
  outputSelector: "",
  list: [],
  itemTotal: 0,
  shipping: 0,
  tax: 0,
  orderTotal: 0,

  init(key, outputSelector) {
    this.key = key;
    this.outputSelector = outputSelector;
    this.list = getLocalStorage(key) || [];
    this.calculateItemSummary();
  },

  calculateItemSummary() {
    const quantity = this.list.reduce(
      (total, item) => total + (item.Quantity || 1),
      0
    );

    this.itemTotal = this.list.reduce((total, item) => {
      const price = Number(item.FinalPrice ?? item.ListPrice ?? 0);
      return total + price * (item.Quantity || 1);
    }, 0);

    const subtotal = this.outputSelector.querySelector("#subtotal");
    subtotal.children[0].textContent = `(${quantity})`;
    subtotal.children[1].textContent = `$${this.itemTotal.toFixed(2)}`;
    this.calculateOrderTotal();
  },

  calculateOrderTotal() {
    const quantity = this.list.reduce(
      (total, item) => total + (item.Quantity || 1),
      0
    );

    this.shipping = quantity > 0 ? 10 + (quantity - 1) * 2 : 0;
    this.tax = this.itemTotal * 0.06;
    this.orderTotal = this.itemTotal + this.shipping + this.tax;
    this.displayOrderTotals();
  },

  displayOrderTotals() {
    this.outputSelector.querySelector("#shipping .price").textContent =
      `$${this.shipping.toFixed(2)}`;
    this.outputSelector.querySelector("#tax .price").textContent =
      `$${this.tax.toFixed(2)}`;
    this.outputSelector.querySelector("#orderTotal .price").textContent =
      `$${this.orderTotal.toFixed(2)}`;
  },
};

export default checkoutProcess;
