const user = {
  firstName: "Jan",
  lastName: "Kowalski",
  city: "Katowice",
  age: 21,
  fieldOfStudy: "informatyka",
  hair_color: "Blond"
};

console.log(user.firstName + ' ' + user.lastName); 

console.log(`${user.firstName} studiuje ${user.fieldOfStudy}, a jego miejscem urodzenia jest ${user.city} + .`);

if(user.age >= 18){
    console.log(user.firstName + ' jest pełnoletni ma dokładnie: ' + user.age + ' lat');
}
    else{
        console.log(user.firstName + 'Jest niepełnoletni! Poszukaj jego rodziców!');
    }

console.log(user.firstName + ' ma ' + user.hair_color + ' włosy');