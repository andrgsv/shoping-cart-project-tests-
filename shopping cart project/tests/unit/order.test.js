const { applyPromoCode } = require("../../src/order");

describe("Order module", () => {
  test("should apply SAVE10 promo code correctly", () => {
    expect(applyPromoCode(1000, "SAVE10")).toBe(100);
  });

  test("should apply SAVE20 promo code when subtotal is exactly 1000", () => {
    expect(applyPromoCode(1000, "SAVE20")).toBe(200);
  });

  test("should return 0 for unknown promo code", () => {
    expect(applyPromoCode(1000, "HELLO")).toBe(0);
  });
});
