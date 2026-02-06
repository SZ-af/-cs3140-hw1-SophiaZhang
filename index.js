// Homework 1: JavaScript Fundamentals
// Name: Sophia Zhang
// Date: 2/5/2026

// ============ PART 1: ARRAY FUNCTIONS ============
const numbers = [10, 5, 8, 12, 3, 7, 15, 2, 9, 6];

function sum(arr) {
    let total = 0;
    for (const n of arr) {
        total += n;
    }
    return total;
}

function average(arr) {
  return sum(arr) / arr.length;
}

function min(arr) {
  if (arr.length == 0) {
    return null;
  }
  let minValue = Math.min(...arr);
  return minValue;
}

function max(arr) {
  let max = arr[0];
  for (const n of arr) {
    if (n > max) max= n;
  }
  return max;
}

// ============ PART 2: STRING FUNCTIONS ============
function capitalize(str) {
  if (str.length == 0) {
    return "nothing to capitalize";
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverse(str) {
  return str.split("").reverse().join("");
}

function countVowels(str) {
  const vowels = "aeiou";
  let count = 0;
  for (const char of str.toLowerCase()) {
    if(vowels.includes(char)) {
        count++;
    }
  }
  return count;
}

// ============ PART 3: OBJECT ============
const student = {
  name: "Your Name",
  age: 20,
  grades: [85, 92, 78, 90, 88],
  
  getAverage: function() {
    let sum = 0;
    for (const grade of this.grades) {
        sum += grade;
    }
    return sum/this.grades.length;
  },
  
  isHonorRoll: function() {
    return this.getAverage() > 85;
  }
};

// ============ TEST YOUR CODE ============
console.log("=== Part 1: Arrays ===");
console.log("Numbers:", numbers);
console.log("Sum:", sum(numbers));
console.log("Average:", average(numbers));
console.log("Min:", min(numbers));
console.log("Max:", max(numbers));

console.log("\n=== Part 2: Strings ===");
console.log("capitalize('hello'):", capitalize("hello"));
console.log("reverse('hello'):", reverse("hello"));
console.log("countVowels('hello'):", countVowels("hello"));

console.log("\n=== Part 3: Object ===");
console.log("Student:", student.name);
console.log("Grades:", student.grades);
console.log("Average:", student.getAverage());
console.log("Honor Roll:", student.isHonorRoll());