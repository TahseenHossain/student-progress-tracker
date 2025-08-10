import {
  addStudent,
  calculateAverage,
  getAllAverage,
  getTopPerformers,
  getSummary,
  updateScore,
  printAllStudents,
} from "./functions.js";

console.log("=== Student Progress Tracker Demo ===");
console.log("Add new student to list:");
addStudent("Emma", [78, 82, 85]);
addStudent("Anna", [78, 82]);

console.log("Get one student's average by ID:");
console.log(calculateAverage(24));
console.log(calculateAverage(45));
console.log(calculateAverage(15));
console.log(calculateAverage());

console.log("Get All student's average");
console.log(getAllAverage());

console.log("Students with 80+ average");
console.log(getTopPerformers());

console.log("Class Summary:");
console.log(getSummary());

console.log("Update Score:");
console.log(updateScore());
updateScore(24, 1, 91);

console.log("All Students:");
printAllStudents();
