const tasks = ["zajęcia", "zakupy", "trening", "praca", "znajomi"];

function createDayPlan(name, tasks = []) {
  if (tasks.length === 0) {
    return `${name}, Dzisiaj odpoczywasz!`;
  }

  const numberedTasks = tasks.map((task, index) => `${index + 1}. ${task}`);

  const countInfo = `Masz ${tasks.length} zadania na dziś.`;

  return `Cześć ${name}!\n${countInfo}\nTwój dzien wygląda następująco: \n${numberedTasks.join("\n")}`;
}

const plan1 = createDayPlan("Szymon", tasks);
const plan2 = createDayPlan("Weronika"); 

console.log(plan1);
console.log("\n---\n");
console.log(plan2);