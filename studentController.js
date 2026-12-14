let students = [
  { id: 1, name: "Arun", department: "CSE" },
  { id: 2, name: "Priya", department: "IT" }
];

function getStudents(req, res) {
  res.json(students);
}

function getStudentById(req, res) {
  const student = students.find(item => item.id === Number(req.params.id));
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.json(student);
}

function addStudent(req, res) {
  const { name, department } = req.body;
  if (!name || !department) {
    return res.status(400).json({ message: "Name and department are required" });
  }

  const newStudent = {
    id: students.length ? Math.max(...students.map(item => item.id)) + 1 : 1,
    name,
    department
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
}

function updateStudent(req, res) {
  const student = students.find(item => item.id === Number(req.params.id));
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, department } = req.body;
  if (name) student.name = name;
  if (department) student.department = department;

  res.json(student);
}

function deleteStudent(req, res) {
  const index = students.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deletedStudent = students.splice(index, 1)[0];
  res.json({ message: "Student deleted successfully", student: deletedStudent });
}

module.exports = {
  getStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent
};
