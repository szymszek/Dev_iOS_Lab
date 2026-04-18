const tripCosts = [
  { label: "nocleg", amount: 420, paidBy: "Anna", category: "zakwaterowanie" },
  { label: "paliwo", amount: 260, paidBy: "Piotr", category: "transport" },
  { label: "jedzenie", amount: 180, paidBy: "Anna", category: "wyżywienie" },
  { label: "bilety", amount: 140, paidBy: "Ola", category: "rozrywka" },
  { label: "zakupy", amount: 100, paidBy: "Marek", category: "inne" } 
];

const formatPLN = (amount) => `${amount.toFixed(2)} PLN`;
const totalCost = tripCosts.reduce((acc, cost) => acc + cost.amount, 0);

const expensesPerPerson = tripCosts.reduce((acc, curr) => {
  if (!acc[curr.paidBy]) {
    acc[curr.paidBy] = 0; 
  }
  acc[curr.paidBy] += curr.amount; 
  return acc;
}, {});

const highestPayer = Object.keys(expensesPerPerson).reduce((maxPerson, currentPerson) => {
  return expensesPerPerson[currentPerson] > expensesPerPerson[maxPerson] 
    ? currentPerson 
    : maxPerson;
});

const peopleCount = Object.keys(expensesPerPerson).length;
const costPerPerson = totalCost / peopleCount;

const settlements = Object.entries(expensesPerPerson).map(([person, paid]) => {
  const balance = paid - costPerPerson;
  return { person, paid, balance };
});

let report = `RAPORT Z WYJAZDU \n`;
report += `------------------------\n`;
report += `Całkowity koszt wyjazdu: ${formatPLN(totalCost)}\n`;
report += `Koszt na osobę (przy ${peopleCount} osobach): ${formatPLN(costPerPerson)}\n\n`;

report += `WYDATKI POSZCZEGÓLNYCH OSÓB:\n`;
for (const [person, amount] of Object.entries(expensesPerPerson)) {
  report += `- ${person} zapłacił(a) łącznie: ${formatPLN(amount)}\n`;
}

report += `\nNajwięcej zapłacił(a): ${highestPayer} (${formatPLN(expensesPerPerson[highestPayer])})\n\n`;

report += `ROZLICZENIE (równy podział kosztów):\n`;
settlements.forEach(({ person, balance }) => {
  if (balance > 0) {
    report += `${person} powinien/powinna otrzymać: ${formatPLN(balance)}\n`;
  } else if (balance < 0) {
    report += `${person} musi oddać: ${formatPLN(Math.abs(balance))}\n`;
  } else {
    report += `${person} jest rozliczony/a na zero.\n`;
  }
});

console.log(report);