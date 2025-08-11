import Student from '../models/Student.js';

export const createStudent = async (req, res) => {
  try {
    const student = await Student.create({ ...req.body, createdBy: req.user.id });
    res.json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getStudents = async (req, res) => {
  const students = await Student.find();
  res.json(students);
};

export const updateStudent = async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(student);
};

export const deleteStudent = async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Student deleted' });
};

export const getMyPerformance = async (req, res) => {
  const student = await Student.findOne({ _id: req.user.id });
  res.json(student);
};
