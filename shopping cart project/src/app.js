(function (global) {
  const productList = global.products || [];
  const orderModule = global.OrderModule || {};

  const { createOrder } = orderModule;

  let cart = [];

  function formatCurrency(value) {
    return `$${value.toFixed(2)}`;
  }

  function showMessage(text, type = "info") {
    const messageElement = document.getElementById("message");
    messageElement.textContent = text;
    messageElement.className = `message ${type}`;
    messageElement.classList.remove("hidden");
  }

  function hideMessage() {
    const messageElement = document.getElementById("message");
    messageElement.classList.add("hidden");
    messageElement.textContent = "";
  }

  function renderProducts() {
    const catalogList = document.getElementById("catalog-list");

    catalogList.innerHTML = productList
      .map(
        (product) => `
          <div class="product-card">
            <h3>${product.name}</h3>
            <p class="product-price">${formatCurrency(product.price)}</p>
            <div class="product-controls">
              <input
                id="quantity-${product.id}"
                type="number"
                min="1"
                max="10"
                value="1"
              />
              <button data-product-id="${product.id}">Add to cart</button>
            </div>
          </div>
        `
      )
      .join("");

    catalogList.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        const productId = Number(button.dataset.productId);
        addToCart(productId);
      });
    });
  }

  function addToCart(productId) {
    hideMessage();

    const quantityInput = document.getElementById(`quantity-${productId}`);
    const quantity = Number(quantityInput.value);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      showMessage("Quantity must be an integer between 1 and 10", "error");
      return;
    }

    const product = productList.find((item) => item.id === productId);

    if (!product) {
      showMessage("Product not found", "error");
      return;
    }

    const existingItem = cart.find((item) => item.id === productId);

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;

      if (newQuantity > 10) {
        showMessage("Total quantity of one item cannot be more than 10", "error");
        return;
      }

      existingItem.quantity = newQuantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
      });
    }

    quantityInput.value = 1;
    renderCart();
    showMessage(`${product.name} added to cart`, "success");
  }

  function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    renderCart();
    showMessage("Item removed from cart", "info");
  }

  function renderCart() {
    const cartList = document.getElementById("cart-list");

    if (cart.length === 0) {
      cartList.innerHTML = `<div class="cart-empty">Your cart is empty</div>`;
      return;
    }

    cartList.innerHTML = cart
      .map(
        (item) => `
          <div class="cart-item">
            <div>
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-meta">
                ${formatCurrency(item.price)} × ${item.quantity}
              </div>
            </div>
            <div>${formatCurrency(item.price * item.quantity)}</div>
            <div>Qty: ${item.quantity}</div>
            <button class="remove-btn" data-remove-id="${item.id}">Remove</button>
          </div>
        `
      )
      .join("");

    cartList.querySelectorAll(".remove-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const productId = Number(button.dataset.removeId);
        removeFromCart(productId);
      });
    });
  }

  function renderOrderResult(order) {
    const resultElement = document.getElementById("result");

    resultElement.innerHTML = `
      <div class="result-row">
        <span>Subtotal</span>
        <span>${formatCurrency(order.subtotal)}</span>
      </div>
      <div class="result-row">
        <span>Discount</span>
        <span>${formatCurrency(order.discount)}</span>
      </div>
      <div class="result-row">
        <span>Delivery</span>
        <span>${formatCurrency(order.delivery)}</span>
      </div>
      <div class="result-row">
        <span>Total</span>
        <span>${formatCurrency(order.total)}</span>
      </div>
    `;

    resultElement.classList.remove("hidden");
  }

  function handleCheckout() {
    hideMessage();

    try {
      const promoCode = document.getElementById("promo-code").value.trim().toUpperCase();
      const city = document.getElementById("city").value;

      const order = createOrder(cart, promoCode, city);
      renderOrderResult(order);
      showMessage("Order created successfully", "success");
    } catch (error) {
      showMessage(error.message, "error");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    renderCart();

    const checkoutButton = document.getElementById("checkout-btn");
    checkoutButton.addEventListener("click", handleCheckout);
  });

  global.ShoppingCartApp = {
    getCart() {
      return cart;
    },
  };
})(typeof window !== "undefined" ? window : globalThis);