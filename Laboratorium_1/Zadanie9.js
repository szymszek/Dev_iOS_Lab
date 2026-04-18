const cart = [
  { name: "Chleb", price: 4.5, quantity: 2 },
  { name: "Ser", price: 9.9, quantity: 1 },
  { name: "Sok", price: 6.2, quantity: 3 }
];

const discountThreshold = 30;
const discountPercent = 10;

const cartWithTotals = cart.map(item => ({
  ...item,
  total: item.price * item.quantity
}));

const totalSum = cartWithTotals.reduce((sum, item) => sum + item.total, 0);

const descriptions = cart.map(item => `${item.quantity} × ${item.name}`);

const finalPrice = totalSum > discountThreshold
  ? totalSum * (1 - discountPercent / 100)
  : totalSum;

const VAT = 0.23;

function calculateVAT(amount) {
  return amount * VAT;
}

const vatAmount = calculateVAT(finalPrice);

console.log("=== KOSZYK ===");

console.log("\nProdukty:");
descriptions.forEach(desc => console.log("- " + desc));

console.log("\nSuma przed rabatem:", totalSum.toFixed(2), "zł");

if (totalSum > discountThreshold) {
  console.log(`Rabat ${discountPercent}% został naliczony`);
} else {
  console.log("Brak rabatu");
}

console.log("Cena po rabacie:", finalPrice.toFixed(2), "zł");
console.log("VAT (23%):", vatAmount.toFixed(2), "zł");
console.log("Do zapłaty:", (finalPrice + vatAmount).toFixed(2), "zł");