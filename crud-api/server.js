const express = require("express");

const app = express();

//Middleware
app.use(express.json());

//Temporary student data
let students = [
  { id: 1, name: "Amit", course: "CSE" },
  { id: 2, name: "Rahul", course: "AIML" },
  { id: 3, name: "Priya", course: "IT" },
];

//1. GET - Fetch all students
app.get("/students", (req, res) => {
  res.json(students);
});

//2. POST - Add a new student
app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    course: req.body.course,
  };
  students.push(newStudent);
  res.status(201).json({
    message: "Student added successfully",
    student: newStudent,
  });
});

//Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
