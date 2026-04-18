const shoppingList = [
  { name: "chleb", quantity: 2, urgent: true },
  { name: "mleko", quantity: 1, urgent: false },
  { name: "jajka", quantity: 10, urgent: true },
  { name: "makaron", quantity: 3, urgent: false }
];

const textList = shoppingList.map(item => `${item.name} (${item.quantity}) - ${item.urgent ? "ważne" : "zwykłe"}`
);

console.log("Lista zakupów:");
textList.forEach(item => console.log("- " + item));

const urgentItems = shoppingList.filter(item => item.urgent);

console.log("\nProdukty ważne:");
urgentItems.forEach(item => console.log("- " + item.name));

const upperCaseNames = shoppingList.map(item => item.name.toUpperCase());

console.log("\nNazwy produktów (duże litery):");
console.log(upperCaseNames);

console.log("\nLiczba ważnych produktów:", urgentItems.length);

function getTotalQuantity(list) {
  return list.reduce((sum, item) => sum + item.quantity, 0);
}

const totalUrgentQuantity = getTotalQuantity(urgentItems);

console.log("Łączna ilość ważnych produktów:", totalUrgentQuantity);