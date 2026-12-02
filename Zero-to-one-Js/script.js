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

let personAge = 25;
const isAdult = personAge > 18 ? true : false;
console.log(isAdult);
