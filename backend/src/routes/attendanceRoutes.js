import { Router } from 'express';
import {
  checkIn,
  checkOut,
  todayStatus,
  myAttendance,
  correctAttendance,
} from '../controllers/attendanceController.js';
import { authenticate, authorize } from '../middleware/authMiddleware.js';

const router = Router();
router.use(authenticate);
router.post('/check-in', authorize('student', 'faculty'), checkIn);
router.post('/check-out', authorize('student', 'faculty'), checkOut);
router.get('/today', authorize('student', 'faculty'), todayStatus);
router.get('/me', authorize('student', 'faculty'), myAttendance);
router.patch('/:id', authorize('admin'), correctAttendance);

export default router;