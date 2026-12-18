import { Router } from 'express';
import { authenticate, authorize } from '../middleware/authMiddleware.js';
import {
  dashboard,
  listUsers,
  createUser,
  toggleUserStatus,
  approveAdmission,
} from '../controllers/adminController.js';
import { adminAttendance } from '../controllers/attendanceController.js';
import * as courseCtrl from '../controllers/courseController.js';
import Leave from '../models/Leave.js';
import Salary from '../models/Salary.js';
import Fee from '../models/Fee.js';

const router = Router();
router.use(authenticate, authorize('admin'));

router.get('/dashboard', dashboard);
router.get('/users', listUsers);
router.post('/users', createUser);
router.patch('/users/:id/toggle', toggleUserStatus);
router.post('/admissions/approve', approveAdmission);

// Courses
router.get('/courses', courseCtrl.listCourses);
router.post('/courses', courseCtrl.createCourse);
router.patch('/courses/:id', courseCtrl.updateCourse);
router.delete('/courses/:id', courseCtrl.archiveCourse);

// Batches
router.get('/batches', courseCtrl.listBatches);
router.post('/batches', courseCtrl.createBatch);
router.post('/batches/assign-teacher', courseCtrl.assignTeacher);

// Subjects
router.post('/subjects', courseCtrl.createSubject);

router.get('/attendance', adminAttendance);

router.get('/fees', async (req, res, next) => {
  try {
    const fees = await Fee.find()
      .populate('student', 'studentId user')
      .populate('enrolment', 'course batch')
      .sort({ dueDate: 1 });
    res.json({ fees });
  } catch (err) {
    next(err);
  }
});

router.post('/fees', async (req, res, next) => {
  try {
    const fee = await Fee.create(req.body);
    res.status(201).json({ fee });
  } catch (err) {
    next(err);
  }
});

// Leave management
router.get('/leaves', async (req, res, next) => {
  try {
    const leaves = await Leave.find()
      .populate({ path: 'teacher', populate: { path: 'user', select: 'name email' } })
      .sort({ createdAt: -1 });
    res.json({ leaves });
  } catch (e) { next(e); }
});

router.patch('/leaves/:id', async (req, res, next) => {
  try {
    const { status, reviewComment } = req.body;
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status, reviewComment, reviewedBy: req.user._id, reviewedAt: new Date() },
      { new: true }
    );
    res.json({ leave });
  } catch (e) { next(e); }
});

// Salary
router.get('/salaries', async (req, res, next) => {
  try {
    const salaries = await Salary.find()
      .populate({ path: 'teacher', populate: { path: 'user', select: 'name' } })
      .sort({ year: -1, month: -1 });
    res.json({ salaries });
  } catch (e) { next(e); }
});

router.post('/salaries', async (req, res, next) => {
  try {
    const salary = await Salary.create(req.body);
    res.status(201).json({ salary });
  } catch (e) { next(e); }
});

export default router;