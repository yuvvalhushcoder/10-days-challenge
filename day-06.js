// --> TASK-01 (6 min) - Object basics
// Create this object:
// 1. Print the name, the JS marks and the course (use bracket notation for the course)
// 2. Add a city ("Pune"), change age to 21, delete course
// 3. Print the whole object
const student = {
name: "Riya",
age: 20,
course: "CS",
marks: { html: 80, css: 75, js: 90 },
};
console.log(student.name);
console.log(student.marks.js);
console.log(student["course"]);

student.city = "Pune";
student.age = 21;
delete student.course;

console.log(student);

// --> TASK-02 (5 min) - Loop over marks
// marks = { html: 80, css: 75, js: 90 } . Use for...in to print every subject with its
// marks, then print the total and the average (2 decimals).
const marks = { html: 80, css: 75, js: 90 };
let total =0;
for (let subject in marks) {
    console.log(`${subject}: ${marks[subject]}`);
    total += marks[subject];
    }
console.log(`Total: ${total}`);
console.log(`Average: ${total / Object.keys(marks).length}`);

// --> TASK-03 (3 min) - Method
// Create an object with name , age and a method introduce() that returns Hi, I am Riya and I am 21 years old. using this .
const person = {
    name: "Riya",
    age: 21,
    introduce: function() {
        return `Hi, I am ${this.name} and I am ${this.age} years old.`;
    }
};
console.log(person.introduce());

// --> TASK-04 (8 min) - Array of objects
// 1. Print an array of the names of products that are in stock ( filter then map )
// 2. Print the total price of all products ( reduce )
// 3. Find and print the product named "Book" ( find )
const products = [
   { name: "Pen", price: 10, inStock: true },
   { name: "Book", price: 250, inStock: false },
   { name: "Bag", price: 800, inStock: true },
];
let prducts = products.filter(product => product.inStock).map(product => product.name);
console.log(prducts);

let totalPrice = products.reduce((total, product) => total + product.price, 0);
console.log(`Total Price: ${totalPrice}`);

let bookProduct = products.find(product => product.name === "Book");
console.log(bookProduct);

// --> TASK-05 (4 min) - String methods
// Take text = " Hello JavaScript " and print:
// 1. the trimmed text
// 2. the trimmed text in uppercase
// 3. the length of the trimmed text
// 4. the trimmed text with JavaScript replaced by World
// 5. does it include "Script" ?
// 6. the first 5 letters ( slice )
let text = " Hello JavaScript ";
console.log(text.trim());
console.log(text.trim().toUpperCase());
console.log(text.trim().length);
console.log(text.trim().replace("JavaScript", "World"));
console.log(text.includes("Script"));
console.log(text.trim().slice(0, 5));

// --> TASK-06 (4 min) - Word count and reverse
// 1. Count the words in "I love learning JavaScript" (hint: split(" ") )
// 2. Reverse the word "hello" in two ways: (a) split + reverse + join , (b) a loop going backwards
let word = "I love learning JavaScript";
console.log(word.split(" ").length);

let reversed1 = "hello".split("").reverse().join("");
console.log(reversed1);

let reversed2 = "";
for (let i = "hello".length - 1; i >= 0; i--) {
    reversed2 += "hello"[i];
}
console.log(reversed2);

// --> TASK-07 (4 min) - Palindrome
// Write isPalindrome(text) that returns true if the text reads the same backwards. It should ignore upper/lower case.

function isPalindrome(text) {
    const cleanedText = text.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    const reversedText = cleanedText.split("").reverse().join("");
    return cleanedText === reversedText;
}
console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
console.log(isPalindrome("Madam"));

// --> TASK-08 (5 min) - Capitalize every word
// "learning js is fun" -> "Learning Js Is Fun" Hint: split(" ") , then map each word (first letter uppercase + slice(1) ), then join(" ") .
let sentence = "learning js is fun";
let capital = sentence.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
console.log(capital);

// BONUS - Count each character
// Count how many times each letter appears in "banana" using an object.
// Hint: counts[ch] = (counts[ch] || 0) + 1 . Why does || 0 work? (Think Day 2: falsy values.)
let counts = {};
let str = "banana";
for (let ch of str) {
    counts[ch] = (counts[ch] || 0) + 1;
}
console.log(counts);
