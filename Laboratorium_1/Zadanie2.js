const expenses = [18.5, 42, 9.99, 27, 61.3, 15, 33.5];

const sum = expenses.reduce((acc, current) => acc + current, 0);

const average = sum / expenses.length;

const max = Math.max(...expenses);

const count = expenses.length;

console.log(
    "Podsumowanie wydatków" + 
    "\nSuma wydatków: "+ sum.toFixed(2) + "zł" +
    "\nŚredni wydatek: " + average.toFixed(2) +"zł"+
    "\nNajwiększy wydate: " + max.toFixed(2) + "zł"+
    "\nŁącznie wykonano " + count + " transakcji"
);