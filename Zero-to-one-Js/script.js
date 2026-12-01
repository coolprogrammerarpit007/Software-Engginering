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

let name = prompt("What is your name?");
const birthYear = Number(prompt("What year were you born? "));
const currentYear = new Date().getFullYear();
console.log(`${name}is ${currentYear - birthYear} years old!`);
