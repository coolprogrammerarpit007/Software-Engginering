// alert("Hello, World!, welcome to Zero-to-One JavaScript!");

// let name = prompt("What is your name?");
// alert(
//   "Hello, " +
//     name +
//     "! We are learning Javascript fundamentals so we can move to backend development with Node.js and Express.js!",
// );
// console.log(
//   "Hello, " +
//     name +
//     "! We are learning Javascript fundamentals so we can move to backend development with Node.js and Express.js!",
// );

// let number1;
// let number2 = null;

// console.log(number1);
// console.log(number2);

// let name = prompt("What is your name?");
// const birthYear = Number(prompt("What year were you born? "));
// const currentYear = new Date().getFullYear();
// console.log(`${name}is ${currentYear - birthYear} years old!`);

// conditional statements in JavaScript

// let personAge = Number(prompt("What is your age?"));

// if (personAge < 18) {
//   alert("You are a minor!");
// } else {
//   alert("You are not a minor!");
// }

// console.log(typeof NaN); // Number

// falsy values in JavaScript
// NaN,0,'',null,undefined,false. everything else is truthy

// const role = "editor";

// switch (role) {
//   case "admin":
//     console.log("You are an admin!");
//     break;
//   case "editor":
//     console.log("You are an editor!");
//     break;
//   default:
//     console.log("You are a guest!");
// }

// let personAge = 25;
// const isAdult = personAge > 18 ? true : false;
// console.log(isAdult);

//  functions in Javascript

// function greet(name) {
//   console.log(`Hello, ${name}! Nice to Meet you...`);
// }

// greet("Arpit Mishra");

// //  Adding two numbers

// const addNumbers = function (num1, num2) {
//   return num1 + num2;
// };

// let result = addNumbers(5, 10);
// console.log(`The sum of two numbers is: ${result}`);

// let multiplyTwoNumbers = (num1, num2) => num1 * num2;
// let product = multiplyTwoNumbers(5, 10);
// console.log(`The product of two numbers is: ${product}`);

// // Higher order functions in JavaScript are functions that can take other functions as arguments or return functions as their result. They allow for more abstract and flexible programming patterns, enabling developers to create reusable and composable code.

// // Example of a higher-order function that takes a callback function as an argument

// function userInput(name, callback) {
//   console.log(`Processing user input for ${name}...`);
//   callback(name);
// }

// function greet(name) {
//   console.log(`Hello, ${name}! Nice to meet you...`);
// }

// userInput("Rajesh Sharma", greet);

// function createMultiplier(multiplier) {
//   return function (num) {
//     return num ** multiplier;
//   };
// }

// let double = createMultiplier(2);
// let triple = createMultiplier(3);

// console.log(double(5));
// console.log(double(7));
// console.log(double(8));

const addition = (a, b) => a + b;
const subtraction = (a, b) => a - b;
const multiplication = (a, b) => a * b;
const division = (a, b) => a / b;

const calculator = function (num1, num2, callback) {
  return callback(num1, num2);
};

let result1 = calculator(10, 5, addition);
let result2 = calculator(10, 5, subtraction);
let result3 = calculator(10, 5, multiplication);
let result4 = calculator(10, 5, division);

console.log(`The sum of two numbers is: ${result1}`);
console.log(`The difference of two numbers is: ${result2}`);
console.log(`The product of two numbers is: ${result3}`);
console.log(`The quotient of two numbers is: ${result4}`);
