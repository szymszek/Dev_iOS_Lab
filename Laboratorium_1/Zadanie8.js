const grades = [3.0, 4.5, 5.0, 2.5, 4.5];

const PASS_THRESHOLD = 3.0;

function calculateResult(grades) {
  const sum = grades.reduce((acc, grade) => acc + grade, 0);
  const average = sum / grades.length;
  const status = average >= PASS_THRESHOLD ? "zaliczone" : "niezaliczone";

  let classification;
  if (average == 5) {
    classification = "Bardzo dobry";} 
   else if (average >= 4.5) {
    classification = "dobry +";
  } else if (average >= 4.0) {
    classification = "dobry";
  } else if (average >= 3.5) {
    classification = "dostateczny +";
  } else if (average >= 3.0) {
    classification = "dostateczny";
    
  } else {
    classification = "niedostateczny";
  }

  const maxGrade = Math.max(...grades);

  return {
    average: average.toFixed(2),
    status,
    classification,
    maxGrade
  };
}

const result = calculateResult(grades);

console.log("=== WYNIK STUDENTA ===");
console.log("Średnia:", result.average);
console.log("Status:", result.status);
console.log("Ocena końcowa:", result.classification);
console.log("Najwyższa ocena:", result.maxGrade);