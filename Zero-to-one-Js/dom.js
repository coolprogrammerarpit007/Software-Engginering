// DOM in JavaScript is a library that provides a set of functions and utilities for manipulating the Document Object Model (DOM) in JavaScript. It allows developers to create, modify, and interact with HTML elements and their attributes, styles, and events.

`use strict`;

// console.log(document.title);

const heading = document.getElementsByTagName("h1");
// console.log(heading[0].innerText);

heading[0].innerText = "Document Object Model";
