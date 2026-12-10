const prompt = require("prompt-sync")();

// Exercise 1
console.log("This is my first program");
console.log("Welcome! Your monthly salary is 500000");

// Example 2: Check if a number is positive, negative or zero
const name = prompt("Enter your name: ");
console.log(`Hello, ${name}`);

const number = Number(prompt("Enter a number: "));

if (number > 0) {
    console.log("The number is positive");
}
else if (number === 0) {
    console.log("The number is zero");
}
else {
    console.log("The number is negative");
}

// Portfolio Exercise: Arithmetic Operations
const num1 = Number(prompt("Enter the first number: "));
const num2 = Number(prompt("Enter the second number: "));

console.log("Addition: " + (num1 + num2));
console.log("Subtraction: " + (num1 - num2));
console.log("Multiplication: " + (num1 * num2));

if (num2 === 0) {
    console.log("Cannot divide by zero");
}
else {
    console.log("Division: " + (num1 / num2));
}