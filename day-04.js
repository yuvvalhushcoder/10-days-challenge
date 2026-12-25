// Day 4 - Functions
// Run: node day04.js

// Task 1: greet
function greet(name) {
  return "Hello, " + name + "!";
}
console.log(greet("Aman"));
console.log(greet("Riya"));

// Task 2: add and multiply
function add(a, b) {
  const sum = a + b;
  return sum;
}
function multiply(a, b) {
  const product = a * b;
  return product;
}
console.log(add(5, 3));
console.log(multiply(4, 6));

// Task 3: isEven (the comparison is already true or false)
function isEven(num) {
  return num % 2 === 0;
}
console.log(isEven(10));
console.log(isEven(7));

// Task 4: arrow functions (one line, so return is automatic)
const isEvenArrow = num => num % 2 === 0;
const square = num => num ** 2;
console.log(isEvenArrow(8));
console.log(square(9));

// Task 5: maxOfThree (keep track of the biggest seen so far)
function maxOfThree(a, b, c) {
  let biggest = a;
  if (b > biggest) biggest = b;
  if (c > biggest) biggest = c;
  return biggest;
}
console.log(maxOfThree(10, 45, 23));

// Task 6: default parameter (no height means it is a square)
const area = (width, height = width) => width * height;
console.log(area(5));
console.log(area(5, 3));

// Task 7: leap years
function isLeapYear(year) {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  return year % 4 === 0;
}
for (let y = 2000; y <= 2024; y++) {
  if (isLeapYear(y)) console.log(y);
}

// Task 8: factorial and sumOfDigits
function factorial(n) {
  let answer = 1;
  for (let i = n; i > 1; i--) {
    answer *= i;
  }
  return answer;
}
function sumOfDigits(number) {
  let total = 0;
  for (const digit of String(number)) {
    total += Number(digit);
  }
  return total;
}
console.log(factorial(5));
console.log(factorial(0));
console.log(sumOfDigits(4567));

// Task 9: scope puzzle
let x = 10;
function showX() {
  let x = 20; // separate x, only exists inside showX
  console.log(x);
}
showX();
console.log(x);
if (true) {
  let y = 5;
}
console.log(typeof y);
// typeof y is "undefined" because let is block scoped,
// so y does not exist outside the { } of the if.

// Bonus: calculator
function calculator(a, operator, b) {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? "Cannot divide by zero" : a / b;
    default:
      return "Unknown operator";
  }
}
console.log(calculator(10, "+", 5));
console.log(calculator(10, "-", 5));
console.log(calculator(10, "*", 5));
console.log(calculator(10, "/", 0));
console.log(calculator(10, "%", 3));
