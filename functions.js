import { students } from "./data.js";

let updatedStudents = students;

function generateNewId() {
  const newId = students.reduce(
    (max, student) => (student.id > max ? student.id : max),
    0
  );
  return newId + 1;
}

//Add new student
export function addStudent(name = null, scores = null) {
  if (name === null || scores === null) {
    console.log("Error: We need both Name and Scores of 3 test");
    return;
  }

  if (!Array.isArray(scores) || scores.length !== 3) {
    console.log("Error: We need Scores of 3 test");
    return;
  }

  for (const score of scores) {
    if (typeof score !== "number") {
      console.log("Error: Test Scores have to be number");
    }
  }

  const newId = generateNewId();
  const newStudent = { id: newId, name, scores };
  updatedStudents = [...students, newStudent];

  console.log(`${name} is the new student with ID ${newId}`);
  return updatedStudents;
}

//Average by Id
export function calculateAverage(studentId = null) {
  if (studentId === null) {
    console.log("We need a student ID");
    return;
  }

  const studentInfo = updatedStudents.find(
    (student) => student.id === studentId
  );
  if (!studentInfo) {
    console.log(`No student with ID ${studentId} found.`);
    return;
  }

  const { name, scores } = studentInfo;
  const total = scores.reduce((sum, score) => sum + score, 0);
  const average = Math.round(total / 3);
  console.log(`${name} has average score of ${average}`);
  return;
}

//All updatedStudents average
export function getAllAverage() {
  updatedStudents.forEach((student) => {
    const { name, scores } = student;
    const total = scores.reduce((sum, score) => sum + score, 0);
    const average = Math.round(total / 3);
    console.log(`${name} has average score of ${average}`);
  });
}

//Top Performer
export function getTopPerformers() {
  updatedStudents.forEach((student) => {
    const { name, scores } = student;
    const total = scores.reduce((sum, score) => sum + score, 0);
    const average = Math.round(total / 3);
    if (average > 80) {
      console.log(
        `${name} is a top performer with average score of ${average}`
      );
    }
  });
}

//Student Summery
export function getSummary() {
  let max = 0;
  let min = 100;
  let maxName = "";
  let minName = "";
  let overallTotal = 0;
  const studentCount = updatedStudents.length;
  console.log(`Total updatedStudents: ${studentCount}`);

  for (const student of updatedStudents) {
    const total = student.scores[0] + student.scores[1] + student.scores[2];
    const average = Math.round(total / 3);
    overallTotal += total;

    if (average > max) {
      max = average;
      maxName = student.name;
    }

    if (average < min) {
      min = average;
      minName = student.name;
    }
  }

  const overallAverage = overallTotal / (studentCount * 3);

  console.log(`
    Class Summary:
    Total Students: ${studentCount}
    Overall Average: ${Math.round(overallAverage)}
    Highest Average: ${Math.round(max)} (${maxName})
    Lowest Average: ${Math.round(min)} (${minName})
`);
}

export function updateScore(
  studentId = null,
  scoreIndex = null,
  newScore = null
) {
  if (studentId === null || scoreIndex === null || newScore === null) {
    console.log("We Need ID, test no and new score to update");
    return;
  }

  const studentInfo = updatedStudents.find(
    (student) => student.id === studentId
  );

  if (!studentInfo) {
    console.log(`No student with ID ${studentId} found.`);
    return;
  }

  if (scoreIndex < 0 || scoreIndex > 2) {
    console.log(`Invalid score index.`);
    return;
  }

  updatedStudents.map((student) => {
    if (student.id === studentId) {
      student.scores[scoreIndex] = newScore;
      console.log(
        `id:${student.id}, name: ${student.name}, scored: ${student.scores}`
      );
    }
  });
}

export function printAllStudents() {
  for (const student of updatedStudents) {
    const { id, name, scores } = student;
    console.log(`${name} (ID: ${id}) - Scores: [${scores}]`);
  }
}
