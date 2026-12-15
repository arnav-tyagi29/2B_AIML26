const express = require("express");

const app = express();

app.use(express.json());

let students = [
  { id: 1, name: "Arnav", course: "CSE", semester: "2" },
  { id: 2, name: "Aryan", course: "AIML", semester: "3" },
  { id: 3, name: "Manav", course: "DS", semester: "4" },
];

app.get("/students", (req, res) => {
  res.json(students);
});

app.post("/students", (req, res) => {
  let newStudent = {
    id: students.length + 1,
    name: req.body.name,
    course: req.body.course,
    semester: req.body.semester,
  };
  students.push(newStudent);

  res.status(201).json({
    message: "Added successfully!",
    students: students,
  });
});

app.put("/students/:id", (req, res) => {
  let id = parseInt(req.params.id);

  let student = students.find((s) => s.id === id);

  student.name = req.body.name;
  student.course = req.body.course;
  student.semester = req.body.semester;

  res.status(201).json({
    message: "Updated successfully!",
    student: student,
  });
});

app.delete("/students/:id", (req, res) => {
  let id = parseInt(req.params.id);

  students = students.filter((s) => s.id !== id);

  res.status(201).json({
    message: "Deleted successfully!",
    students: students,
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
