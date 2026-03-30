function roundToTwo(value) {
  return Number(value.toFixed(2));
}

function validateCartItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Cart must contain at least one item");
  }

  items.forEach((item) => {
    if (!item.name || typeof item.name !== "string") {
      throw new Error("Item name is required");
    }

    if (typeof item.price !== "number" || item.price <= 0) {
      throw new Error("Item price must be a number greater than 0");
    }

    if (
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 10
    ) {
      throw new Error("Item quantity must be an integer between 1 and 10");
    }
  });

  return true;
}

function calculateSubtotal(items) {
  const subtotal = items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  return roundToTwo(subtotal);
}

const CartModule = {
  validateCartItems,
  calculateSubtotal,
};

if (typeof window !== "undefined") {
  window.CartModule = CartModule;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = CartModule;
}




