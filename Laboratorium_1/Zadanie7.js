const repairs = [
  { id: 1, client: "Anna", device: "laptop", status: "nowe" },
  { id: 2, client: "Piotr", device: "telefon", status: "w trakcie" },
  { id: 3, client: "Ola", device: "tablet", status: "zakończone" }
];

const repairToUpdate = repairs.find(r => r.id === 1);

console.log("Znalezione zgłoszenie:");
console.log(repairToUpdate);

const updatedRepairs = repairs.map(r => {
  if (r.id === 1) {
    return {
      ...r,
      status: "w trakcie"
    };
  }
  return r;
});

const inProgressCount = updatedRepairs.filter(r => r.status === "w trakcie").length;

console.log("\nOryginalna tablica:");
console.log(repairs);

console.log("\nZaktualizowana tablica:");
console.log(updatedRepairs);

console.log("\nLiczba zgłoszeń w trakcie:", inProgressCount);

function updateWithHistory(list, id, newStatus) {
  return list.map(r => {
    if (r.id === id) {
      return {
        ...r,
        status: newStatus,
        history: [...(r.history || []), r.status]
      };
    }
    return r;
  });
}

const repairsWithHistory = updateWithHistory(repairs, 2, "zakończone");

console.log("\nZ aktualizacją i historią:");
console.log(repairsWithHistory);