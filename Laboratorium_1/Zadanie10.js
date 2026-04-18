const activities = [
  { type: "bieg", minutes: 35, calories: 320, intensity: "medium" },
  { type: "rower", minutes: 50, calories: 410, intensity: "high" },
  { type: "spacer", minutes: 20, calories: 90, intensity: "low" },
  { type: "siłownia", minutes: 60, calories: 450, intensity: "high" }
];


const totalMinutes = activities.reduce((acc, activity) => acc + activity.minutes, 0);
const totalCalories = activities.reduce((acc, activity) => acc + activity.calories, 0);
const longActivities = activities.filter(activity => activity.minutes > 30);
const longActivityNames = longActivities.map(activity => activity.type).join(", ");
const maxCalorieActivity = activities.reduce((max, current) => {
  return current.calories > max.calories ? current : max;
});

const highIntensityCount = activities.filter(activity => activity.intensity === "high").length;

const report = `
RAPORT TYGODNIOWY Z TRENINGÓW 
-------------------------------------
Łączny czas wszystkich aktywności: ${totalMinutes} minut
Łącznie spalono: ${totalCalories} kcal
Dłuższe treningi (powyżej 30 min): ${longActivityNames}

 DODATKOWE STATYSTYKI:
Najbardziej kaloryczny trening to ${maxCalorieActivity.type}, który spalił aż ${maxCalorieActivity.calories} kcal!
Liczba treningów o wysokiej intensywności: ${highIntensityCount}`;

console.log(report);