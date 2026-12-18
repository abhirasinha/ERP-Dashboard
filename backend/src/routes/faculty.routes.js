import { Router } from 'express';
import { authenticate, authorize } from '../middleware/authMiddleware.js';
import * as ctrl from '../controllers/faculty.controller.js';
import { facultyAttendance } from '../controllers/attendanceController.js';
import Faculty from '../models/Faculty.js';
import ClassSchedule from '../models/ClassSchedule.js';
import StudyMaterial from '../models/StudyMaterial.js';
import MockTest from '../models/MockTest.js';
import Doubt from '../models/Doubt.js';
import Assignment from '../models/Assignment.js';

const router = Router();
router.use(authenticate, authorize('faculty'));

router.get('/dashboard', ctrl.dashboard);
router.get('/batches', ctrl.myBatches);
router.get('/attendance', facultyAttendance);
router.get('/batches/:batchId/students', ctrl.batchStudents);
router.get('/schedule', async (req, res, next) => {
  try {
    const faculty = await Faculty.findOne({ user: req.user._id });
    const range = req.query.range || '15days';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + (range === 'tomorrow' ? 1 : 0));
    let start = today;
    let end = new Date(today);
    if (range === 'today') {
      end.setDate(end.getDate() + 1);
    } else if (range === 'tomorrow') {
      start = tomorrow;
      end = new Date(tomorrow);
      end.setDate(end.getDate() + 1);
    } else {
      end.setDate(end.getDate() + 15);
    }
    const classes = await ClassSchedule.find({
      teacher: faculty._id,
      date: { $gte: start, $lt: end },
    }).populate('course batch subject').sort({ date: 1, startTime: 1 });
    res.json({ classes });
  } catch (err) {
    next(err);
  }
});
router.post('/classes', ctrl.createClass);
router.get('/classes', ctrl.listClasses);
router.patch('/classes/:id', ctrl.updateClass);
router.patch('/subjects/:subjectId/chapters/:chapterId/topics/:topicId', ctrl.markTopicComplete);
router.get('/materials', async (req, res, next) => {
  try {
    const materials = await StudyMaterial.find().sort({ createdAt: -1 });
    res.json({ materials });
  } catch (err) {
    next(err);
  }
});
router.post('/materials', async (req, res, next) => {
  try {
    const material = await StudyMaterial.create({ ...req.body, uploadedBy: req.user._id });
    res.status(201).json({ material });
  } catch (err) {
    next(err);
  }
});
router.delete('/materials/:id', async (req, res, next) => {
  try {
    await StudyMaterial.findByIdAndDelete(req.params.id);
    res.json({ message: 'Material deleted' });
  } catch (err) {
    next(err);
  }
});
router.get('/assignments', async (req, res, next) => {
  try {
    const assignments = await Assignment.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json({ assignments });
  } catch (err) {
    next(err);
  }
});
router.post('/assignments', ctrl.createAssignment);
router.patch('/assignments/:id/submissions/:submissionId', ctrl.evaluateSubmission);
router.get('/tests', async (req, res, next) => {
  try {
    const tests = await MockTest.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json({ tests });
  } catch (err) {
    next(err);
  }
});
router.post('/tests', async (req, res, next) => {
  try {
    const test = await MockTest.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ test });
  } catch (err) {
    next(err);
  }
});
router.patch('/tests/:id/publish', async (req, res, next) => {
  try {
    const test = await MockTest.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user._id },
      { published: req.body.published !== false },
      { new: true }
    );
    if (!test) return res.status(404).json({ message: 'Test not found' });
    res.json({ test });
  } catch (err) {
    next(err);
  }
});
router.get('/doubts', async (req, res, next) => {
  try {
    const doubts = await Doubt.find().sort({ createdAt: -1 });
    res.json({ doubts });
  } catch (err) {
    next(err);
  }
});
router.post('/leaves', ctrl.requestLeave);
router.get('/leaves', ctrl.myLeaves);
router.get('/salary', ctrl.mySalary);
router.patch('/doubts/:id', ctrl.answerDoubt);

export default router;