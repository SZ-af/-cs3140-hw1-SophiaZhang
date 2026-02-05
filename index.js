// Homework 1: JavaScript Fundamentals
// Name: Sophia Zhang
// Date: 2/5/2026

// ============ PART 1: ARRAY FUNCTIONS ============
const numbers = [10, 5, 8, 12, 3, 7, 15, 2, 9, 6];

function sum(arr) {
  // TODO: Return the sum of all numbers
  // Hint: Use a for loop or arr.reduce()
}

function average(arr) {
  // TODO: Return the average
  // Hint: Use your sum function!
}

function min(arr) {
  // TODO: Return the smallest number
  // Hint: Use Math.min(...arr)
}

function max(arr) {
  // TODO: Return the largest number
}

// ============ PART 2: STRING FUNCTIONS ============
function capitalize(str) {
  // TODO: Return string with first letter capitalized
  // "hello" -> "Hello"
}

function reverse(str) {
  // TODO: Return the string reversed
  // "hello" -> "olleh"
  // Hint: str.split("").reverse().join("")
}

function countVowels(str) {
  // TODO: Return count of vowels (a, e, i, o, u)
  // "hello" -> 2
}

// ============ PART 3: OBJECT ============
const student = {
  name: "Your Name",
  age: 20,
  grades: [85, 92, 78, 90, 88],
  
  getAverage: function() {
    // TODO: Return average of this.grades
  },
  
  isHonorRoll: function() {
    // TODO: Return true if average > 85
  }
};