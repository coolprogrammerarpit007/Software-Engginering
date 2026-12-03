`use strict`;

// Array and Object datastructures are fundamental to JavaScript programming. They allow developers to store and manipulate collections of data efficiently. In this module, we will explore advanced techniques for working with arrays and objects, including methods for iteration, transformation, and filtering.

let friends = ["Arpit", "Rajesh", "Suresh", "Ramesh", "Mahesh"];

friends.forEach((friend, index) => {
  console.log(`Friend ${index + 1}: ${friend}`);
});

console.log(friends.length);

// array methods

// friends.push("Rohit"); // adds a new element to the end of the array
// console.log(friends);
// friends.pop(); // removes the last element from the array
// console.log(friends);
// friends.shift(); // removes the first element from the array
// console.log(friends);
// friends.unshift("Rohit"); // adds a new element to the beginning of the array
// console.log(friends);
// friends.splice(2, 1); // removes the element at index 2
// console.log(friends);
// friends.splice(2, 0, "Rohit");
// console.log(friends);
//

//  objects in javascript
// let person = {
//   name: "Arpit Mishra",
//   age: 27,
//   city: "Jaipur",
//   State: "Rajasthan",
//   isAdult: function () {
//     return this.age >= 18 ? true : false;
//   },
//   hobbies: ["Reading", "Coding", "Debating", "Blogging"],
// };

// person.hobbies.forEach((hobby) => console.log(`Hobby: ${hobby}`));
// console.log(person.age);
// console.log(person.isAdult());

// Iteration in Javascript

let numbers = [1, 2, 3, 4, 5];

// for loop

for (let i = 0; i < numbers.length; i++) {
  console.log(`Number at index ${i}: ${numbers[i]}`);
}

// while loop

let i = 0;

while (i < numbers.length) {
  console.log(`Number at index ${i}: ${numbers[i]}`);
  i++;
}

// backward looping

let index = 50;

while (index > 0) {
  console.log(`Index: ${index}`);
  index--;
}
