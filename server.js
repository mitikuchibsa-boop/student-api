const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let students = [
  {
    id: 1,
    name: "Abdi Ebba",
    email: "abdi.ebba@astu.edu.et",
    course: "Frontend React",
  },
  {
    id: 2,
    name: "Hanna Bekele",
    email: "hanna.bekele@astu.edu.et",
    course: "Backend Node.js",
  },
];
let nextId = 3;

app.get("/", (req, res) => {
  res.status(200).json({ message: "Student Management API is running" });
});

app.get("/students", (req, res) => {
  res.status(200).json(students);
});

app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((item) => item.id === id);

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }

  res.status(200).json(student);
});

app.post("/students", (req, res) => {
  const { name, email, course } = req.body || {};

  if (!name || !email || !course) {
    return res.status(400).json({
      error: "name, email, and course are required",
    });
  }

  const newStudent = {
    id: nextId++,
    name: String(name).trim(),
    email: String(email).trim(),
    course: String(course).trim(),
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((item) => item.id === id);

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }

  const { name, email, course } = req.body || {};
  if (!name && !email && !course) {
    return res.status(400).json({
      error: "Provide at least one field to update: name, email, or course",
    });
  }

  if (name !== undefined) student.name = String(name).trim();
  if (email !== undefined) student.email = String(email).trim();
  if (course !== undefined) student.course = String(course).trim();

  res.status(200).json(student);
});

app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Student not found" });
  }

  const [deleted] = students.splice(index, 1);
  res.status(200).json({ message: "Student deleted", student: deleted });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
