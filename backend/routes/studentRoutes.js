import express from 'express';
import { protect, canViewStudents, isTeacher } from '../middleware/authMiddleware.js';
import { createStudent, getStudents, updateStudent, deleteStudent } from '../controllers/studentController.js';

const router = express.Router();

router.post('/', protect, isTeacher, createStudent);      // only teacher
router.get('/', protect, canViewStudents, getStudents);  // teacher or student
router.put('/:id', protect, isTeacher, updateStudent);    // only teacher
router.delete('/:id', protect, isTeacher, deleteStudent); // only teacher

export default router;
