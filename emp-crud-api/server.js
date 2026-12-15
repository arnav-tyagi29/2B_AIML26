const express = require("express");

const app = express();

app.use(express.json());

let employees = [
  { id: 1, name: "Arnav", salary: 50000 },
  { id: 2, name: "Aryan", salary: 90000 },
  { id: 3, name: "Yash", salary: 100000 },
];

app.get("/employees", (req, res) => {
  res.json(employees);
});

app.post("/employees", (req, res) => {
  let newEmployee = {
    id: employees.length + 1,
    name: req.body.name,
    salary: req.body.salary,
  };

  employees.push(newEmployee);

  res.status(201).json({
    message: "Added successfully",
    employee: newEmployee,
  });
});

app.put("/employees/:id", (req, res) => {
  const id = parseInt(req.params.id);

  let employee = employees.find((e) => e.id === id);

  employee.salary = req.body.salary;

  res.status(201).json({
    message: "Salary updated successfully!",
    employee: employee,
  });
});

app.delete("/employees/:id", (req, res) => {
  const id = parseInt(req.params.id);

  employees = employees.filter((e) => e.id !== id);

  res.status(201).json({
    message: "Deleted successfully!",
    employees: employees,
  });
});

app.listen(3000, () => {
  console.log("Server listening on port 3000");
});
