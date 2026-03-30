(function (global) {
  const cartModule =
    typeof require === "function"
      ? require("./cart")
      : global.CartModule;

  const { validateCartItems, calculateSubtotal } = cartModule;

  function roundToTwo(value) {
    return Number(value.toFixed(2));
  }

  function applyPromoCode(subtotal, promoCode) {
    if (!promoCode) {
      return 0;
    }

    if (promoCode === "SAVE10") {
      return roundToTwo(subtotal * 0.1);
    }

    if (promoCode === "SAVE20" && subtotal >= 1000) {
      return roundToTwo(subtotal * 0.2);
    }

    return 0;
  }

  function calculateDelivery(amountAfterDiscount, city) {
    if (amountAfterDiscount >= 1500) {
      return 0;
    }

    if (city === "Riga") {
      return 5;
    }

    if (city === "Latvia") {
      return 10;
    }

    throw new Error("Delivery is available only for Riga or Latvia");
  }

  function createOrder(items, promoCode, city) {
    validateCartItems(items);

    const subtotal = calculateSubtotal(items);
    const discount = applyPromoCode(subtotal, promoCode);
    const amountAfterDiscount = roundToTwo(subtotal - discount);
    const delivery = calculateDelivery(amountAfterDiscount, city);
    const total = roundToTwo(amountAfterDiscount + delivery);

    return {
      subtotal,
      discount,
      delivery,
      total,
    };
  }

  const OrderModule = {
    applyPromoCode,
    calculateDelivery,
    createOrder,
  };

  if (typeof window !== "undefined") {
    window.OrderModule = OrderModule;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = OrderModule;
  }
})(typeof window !== "undefined" ? window : globalThis);