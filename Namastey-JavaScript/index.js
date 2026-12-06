// Hoisting in JavaScript is a behavior in which variable and function declarations are moved to the top of their containing scope during the compilation phase. This means that you can use variables and functions before they are declared in the code.

// console.log(x);
// getName();

// var x = 25;

// function getName() {
//   console.log("Namaste JavaScript! I am learning JavaScript.");
// }

// How functions are executed in JavaScript?

// var x = 25;
// a();
// b();
// console.log(x);

// function a() {
//   var x = 10;
//   console.log(x);
// }

// function b() {
//   var x = 15;
//   console.log(x);
// }

// Scope Chain in JavaScript refers to the hierarchy of scopes that determines how variables and functions are accessed in different parts of the code. When a variable or function is referenced, JavaScript looks for it in the current scope, and if it is not found, it moves up to the next outer scope until it reaches the global scope.

// function a() {
//   var x = 100;

//   function c() {
//     console.log(x);
//   }

//   c();
// }

// a();

// let vs Const vs Var in JavaScript

// let x = 10; // Block-scoped variable, can be reassigned
// const y = 20; // Block-scoped constant, cannot be reassigned
// var z = 30; // Function-scoped variable, can be reassigned

// block is a section of code enclosed in curly braces {}. It can be used to group statements together, and it creates a new scope for variables declared with let and const. Variables declared with var are function-scoped, so they are not limited to the block in which they are defined.

// var c = 100;
// function x() {
//   var c = 200;
//   console.log(c); // Output: 200 due to hoisting, the second declaration of c overwrites the first one.
// }

// x();
// console.log(c); // Output: 100, the global variable c is not affected by the local variable c inside the function x.

// var num1 = 10;

// {
//   var num1 = 150;
//   console.log(num1); // Output: 150, the value of num1 is updated to 150 within the block scope.
// }

// console.log(num1); // Output: 150, the value of num1 is still 150 outside the block scope because var is function-scoped, not block-scoped.

// closure in JavaScript is a feature that allows a function to access variables from its outer (enclosing) function even after the outer function has finished executing. Closures are created whenever a function is defined inside another function, allowing the inner function to "remember" the environment in which it was created.
