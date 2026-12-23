const name = "Yuvval Bhasin";
const city = "Delhi";
let age = 18;
console.log(name);
console.log(city);
console.log(age);

console.log(`Hi, I am ${name}. I am ${age} years old and I live in ${city}.`);

let width = 8;
let height = 5;
console.log("Area:", width * height);
console.log("Perimeter:", 2 * (width + height));

let c = 37;
let f = c * 9 / 5 + 32;
console.log(`${c}°C = ${f}°F`);

let str = "hello";
let num1 = 42;
let isHappy = true;
let nothing;
let empty = null;
console.log(typeof str);
console.log(typeof num1);
console.log(typeof isHappy);
console.log(typeof nothing);
console.log(typeof empty);

console.log("5" + 2);
console.log("5" - 2);
console.log("5" * "2");
console.log(Number("abc"));
console.log(true + 1);

let a = 10;
let b = 20;
let temp = a;
a = b;
b = temp;
console.log(`a = ${a}, b = ${b}`);

let num = 4567;
console.log("Last digit:", num % 10);
console.log("Without last digit:", Math.floor(num / 10));
console.log("Remainder of 7 / 2:", 7 % 2);
console.log("Remainder of 10 / 2:", 10 % 2);

let bill = 1250;
let friends = 4;
console.log("Each pays:", (bill / friends).toFixed(2));
