const products = [
  { id: 1, name: "Phone", price: 700 },
  { id: 2, name: "Case", price: 150 },
  { id: 3, name: "Charger", price: 80 },
  { id: 4, name: "Headphones", price: 220 },
  { id: 5, name: "Power Bank", price: 120 }
];

if (typeof window !== "undefined") {
  window.products = products;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = products;
}