import express from 'express';
import {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent,
  getMyPerformance
} from '../controllers/studentController.js';
// import { protect } from '../middleware/authMiddleware.js'; // enable if you use JWT auth

const router = express.Router();

router.post('/', /*protect,*/ createStudent);
router.get('/', getStudents);
router.put('/:id', /*protect,*/ updateStudent);
router.delete('/:id', /*protect,*/ deleteStudent);
router.get('/me', /*protect,*/ getMyPerformance);

export default router;
