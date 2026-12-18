import { Router } from 'express';
import { authenticate, authorize } from '../middleware/authMiddleware.js';
import * as ctrl from '../controllers/studentController.js';
import MockTest from '../models/MockTest.js';

const router = Router();
router.use(authenticate, authorize('student'));

router.get('/dashboard', ctrl.dashboard);
router.get('/courses', ctrl.myCourses);
router.get('/schedules', ctrl.mySchedules);
router.get('/schedule', ctrl.mySchedules);
router.get('/materials', ctrl.myMaterials);
router.get('/assignments', ctrl.myAssignments);
router.post('/assignments/:id/submit', ctrl.submitAssignment);
router.get('/tests', ctrl.myTests);
router.get('/tests/:id', async (req, res, next) => {
  try {
    const test = await MockTest.findById(req.params.id).select('-attempts');
    if (!test) return res.status(404).json({ message: 'Test not found' });
    res.json({ test });
  } catch (err) {
    next(err);
  }
});
router.post('/tests/:id/submit', ctrl.submitTest);
router.get('/fees', ctrl.myFees);
router.get('/doubts', ctrl.myDoubts);
router.post('/doubts', ctrl.askDoubt);
router.post('/tickets', ctrl.createTicket);
router.get('/tickets', ctrl.myTickets);

export default router;