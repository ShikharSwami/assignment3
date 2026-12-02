let studentName = prompt("Enter student name:");
let subject1 = Number(prompt("Enter marks for Subject 1 (out of 100):"));
let subject2 = Number(prompt("Enter marks for Subject 2 (out of 100):"));
let subject3 = Number(prompt("Enter marks for Subject 3 (out of 100):"));


let totalMarks = subject1 + subject2 + subject3;
let percentage = totalMarks / 3;


let grade;
if (percentage >= 75) {
  grade = "A";
} else if (percentage >= 60) {
  grade = "B";
} else if (percentage >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}


console.log("Student Name:", studentName);
console.log("Total Marks:", totalMarks, "/ 300");
console.log("Percentage:", percentage.toFixed(2) + "%");
console.log("Grade:", grade);

if (percentage > 80 && subject1 > 60 && subject2 > 60 && subject3 > 60) {
  console.log("Eligible for scholarship");
} else {
  console.log("Not eligible for scholarship");
}


let evenSum = 0;
console.log("Even numbers from 1 to 20:");

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
    evenSum += i;
  }
}

console.log("Sum of even numbers from 1 to 20:", evenSum);