import Student from '../models/Student.js';

// Create new student
export const createStudent = async (req, res) => {
  try {
    const { name, subjects, totalMarks, percentage, grade } = req.body;

    if (!name || !subjects || !totalMarks || !percentage || !grade) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const student = await Student.create({
      name,
      subjects,
      totalMarks,
      percentage,
      grade,
      createdBy: req.user?.id // optional if you have authentication
    });

    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update student
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete student
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get my performance (if using auth)
export const getMyPerformance = async (req, res) => {
  try {
    const student = await Student.findOne({ _id: req.user.id });

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
