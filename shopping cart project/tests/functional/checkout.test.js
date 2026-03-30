const { createOrder } = require("../../src/order");

describe("Checkout functional tests", () => {
  test("should create order successfully with valid items, promo code and delivery", () => {
    const items = [
      { name: "Phone", price: 700, quantity: 1 },
      { name: "Case", price: 150, quantity: 2 }
    ];

    const result = createOrder(items, "SAVE10", "Latvia");

    expect(result).toEqual({
      subtotal: 1000,
      discount: 100,
      delivery: 10,
      total: 910
    });
  });

  test("should throw an error when creating order with invalid quantity", () => {
    const items = [
      { name: "Phone", price: 700, quantity: 11 }
    ];

    expect(() => createOrder(items, "SAVE10", "Latvia")).toThrow(
      "Item quantity must be an integer between 1 and 10"
    );
  });
});

