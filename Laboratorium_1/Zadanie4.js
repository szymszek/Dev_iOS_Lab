const hasLaptop = true;
const hasCharger = false;
const hasNotebook = true;
const dayType = "laboratorium";

let isReady;

if (hasLaptop && hasCharger && hasNotebook) {
  isReady = true;
  console.log("Student jest w pełni przygotowany na zajęcia.");
} else {
  isReady = false;
  console.log("Student NIE jest w pełni przygotowany.");
}

const shortMessage = isReady ? "Gotowy" : "Niegotowy";
console.log("Status:", shortMessage);

!hasCharger && console.log("Brak ładowarki!");
!hasLaptop && console.log("Brak laptopa!");
!hasNotebook && console.log("Brak zeszytu!");

if (dayType === "laboratorium") {
  console.log("Dziś masz laboratoria – weź laptop to wystarczy.");
} else {
  console.log("Dziś masz wykład – zeszyt wystarczy ale laptop niezaszkodzi ;) .");
}

const batteryLevel = 48;

function checkBattery(level) {
  if (level < 50) {
    return "Podładuj baterię będzie słabo";
  }
  return "Bateria OK";
}

console.log(checkBattery(batteryLevel));