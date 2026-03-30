const { validateCartItems, calculateSubtotal } = require("../../src/cart");

describe("Cart module", () => {
  test("should throw an error if cart is empty", () => {
    expect(() => validateCartItems([])).toThrow(
      "Cart must contain at least one item"
    );
  });

  test("should throw an error if item price is 0", () => {
    const items = [
      { name: "Phone", price: 0, quantity: 1 }
    ];

    expect(() => validateCartItems(items)).toThrow(
      "Item price must be a number greater than 0"
    );
  });

  test("should throw an error if item price is negative", () => {
    const items = [
      { name: "Phone", price: -100, quantity: 1 }
    ];

    expect(() => validateCartItems(items)).toThrow(
      "Item price must be a number greater than 0"
    );
  });

  test("should validate item with quantity 1", () => {
    const items = [
      { name: "Phone", price: 700, quantity: 1 }
    ];

    expect(validateCartItems(items)).toBe(true);
  });

  test("should validate item with quantity 10", () => {
    const items = [
      { name: "Phone", price: 700, quantity: 10 }
    ];

    expect(validateCartItems(items)).toBe(true);
  });

  test("should throw an error if item quantity is 11", () => {
    const items = [
      { name: "Phone", price: 700, quantity: 11 }
    ];

    expect(() => validateCartItems(items)).toThrow(
      "Item quantity must be an integer between 1 and 10"
    );
  });

  test("should calculate subtotal for several items correctly", () => {
    const items = [
      { name: "Phone", price: 100, quantity: 2 },
      { name: "Case", price: 50, quantity: 3 }
    ];

    expect(calculateSubtotal(items)).toBe(350);
  });
});


