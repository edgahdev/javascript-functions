// ------------------- STRING MANIPULATION FUNCTIONS -------------------

// 1. Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log("Reverse String:", reverseString("hello")); // "olleh"

// 2. Count Characters
function countCharacters(str) {
  return str.length;
}
console.log("Count Characters:", countCharacters("hello")); // 5

// 3. Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
console.log("Capitalize Words:", capitalizeWords("hello world from javascript")); 
// "Hello World From Javascript"


// ------------------- ARRAY FUNCTIONS -------------------

// 4. Find Maximum and Minimum
function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}
console.log("Max:", findMax([10, 20, 5, 100, 3])); // 100
console.log("Min:", findMin([10, 20, 5, 100, 3])); // 3

// 5. Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log("Sum:", sumArray([1, 2, 3, 4, 5])); // 15

// 6. Filter Array (Example: filter even numbers)
function filterArray(arr, condition) {
  return arr.filter(condition);
}
console.log("Filter Evens:", filterArray([1, 2, 3, 4, 5, 6], num => num % 2 === 0));
// [2, 4, 6]


// ------------------- MATHEMATICAL FUNCTIONS -------------------

// 7. Factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}
console.log("Factorial 5:", factorial(5)); // 120

// 8. Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log("Is Prime 7:", isPrime(7));  // true
console.log("Is Prime 10:", isPrime(10)); // false

// 9. Fibonacci Sequence
function fibonacci(n) {
  let seq = [0, 1];
  for (let i = 2; i < n; i++) {
    seq.push(seq[i - 1] + seq[i - 2]);
  }
  return seq.slice(0, n);
}
console.log("Fibonacci 10 terms:", fibonacci(10)); 
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
