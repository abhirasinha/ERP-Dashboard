import Enrolment from '../models/Enrolment.js';
import Batch from '../models/Batch.js';
import ClassSchedule from '../models/ClassSchedule.js';
import StudyMaterial from '../models/StudyMaterial.js';
import Assignment from '../models/Assignment.js';
import MockTest from '../models/MockTest.js';
import Fee from '../models/Fee.js';
import Doubt from '../models/Doubt.js';
import Helpdesk from '../models/Helpdesk.js';
import Attendance from '../models/Attendance.js';
import Student from '../models/Student.js';
import { generateTicketNumber } from '../utils/generateId.js';

export const dashboard = async (req, res, next) => {
  try {
    const student = await Student.findOne({ user: req.user._id }).populate({
      path: 'enrolments',
      populate: [{ path: 'course' }, { path: 'batch' }],
    });

    if (!student) return res.json({});

    const activeEnrolments = student.enrolments.filter((e) => e.status === 'active');
    const batchIds = activeEnrolments.map((e) => e.batch._id);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [upcomingClasses, attendanceCount, pendingFees] = await Promise.all([
      ClassSchedule.find({
        batch: { $in: batchIds },
        date: { $gte: today, $lt: tomorrow },
      }),
      Attendance.countDocuments({ user: req.user._id, status: 'present' }),
      Fee.countDocuments({ student: student._id, status: 'pending' }),
    ]);

    res.json({
      student,
      activeCourses: activeEnrolments.length,
      upcomingClasses: upcomingClasses.length,
      attendanceCount,
      pendingFees,
    });
  } catch (err) {
    next(err);
  }
};

export const myCourses = async (req, res, next) => {
  try {
    const student = await Student.findOne({ user: req.user._id }).populate({
      path: 'enrolments',
      populate: ['course', 'batch'],
    });
    res.json({ enrolments: student?.enrolments || [] });
  } catch (err) {
    next(err);
  }
};

export const mySchedules = async (req, res, next) => {
  try {
    const student = await Student.findOne({ user: req.user._id }).populate('enrolments');
    const batchIds = (student?.enrolments || []).map((e) => e.batch);
    const schedules = await ClassSchedule.find({ batch: { $in: batchIds } })
      .populate('batch', 'name')
      .populate('course', 'name')
      .populate({ path: 'teacher', populate: { path: 'user', select: 'name' } })
      .sort({ date: 1 });
    res.json({ schedules });
  } catch (err) {
    next(err);
  }
};

export const myMaterials = async (req, res, next) => {
  try {
    const student = await Student.findOne({ user: req.user._id }).populate('enrolments');
    const batchIds = (student?.enrolments || []).map((e) => e.batch);
    const materials = await StudyMaterial.find({
      $or: [{ batch: { $in: batchIds } }, { batch: null }],
      publishAt: { $lte: new Date() },
    });
    res.json({ materials });
  } catch (err) {
    next(err);
  }
};

export const myAssignments = async (req, res, next) => {
  try {
    const student = await Student.findOne({ user: req.user._id }).populate('enrolments');
    const batchIds = (student?.enrolments || []).map((e) => e.batch);
    const assignments = await Assignment.find({ batch: { $in: batchIds } });
    res.json({ assignments });
  } catch (err) {
    next(err);
  }
};

export const submitAssignment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { fileUrl } = req.body;
    const assignment = await Assignment.findById(id);
    if (!assignment) return res.status(404).json({ message: 'Not found' });

    const now = new Date();
    const isLate = now > assignment.deadline;

    assignment.submissions.push({
      student: req.user._id,
      fileUrl,
      status: isLate ? 'late' : 'submitted',
    });
    await assignment.save();
    res.json({ message: 'Submitted', assignment });
  } catch (err) {
    next(err);
  }
};

export const myTests = async (req, res, next) => {
  try {
    const student = await Student.findOne({ user: req.user._id }).populate('enrolments');
    const courseIds = (student?.enrolments || []).map((e) => e.course);
    const tests = await MockTest.find({
      course: { $in: courseIds },
      published: true,
    });
    res.json({ tests });
  } catch (err) {
    next(err);
  }
};

export const submitTest = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { answers, timeTaken } = req.body;
    const test = await MockTest.findById(id);
    if (!test) return res.status(404).json({ message: 'Not found' });

    let score = 0;
    let total = 0;
    const evaluated = test.questions.map((q, idx) => {
      total += q.marks;
      const selected = answers[idx];
      const correct = selected === q.correctOption;
      if (correct) score += q.marks;
      else if (test.negativeMarking) score -= q.negativeMarks || 0;
      return { questionId: q._id, selectedOption: selected, correct };
    });

    const attempt = {
      student: req.user._id,
      answers: evaluated,
      score,
      total,
      percentage: total ? Math.round((score / total) * 100) : 0,
      timeTaken,
    };
    test.attempts.push(attempt);
    await test.save();
    res.json({ attempt, test: { title: test.title, totalMarks: test.totalMarks } });
  } catch (err) {
    next(err);
  }
};

export const myFees = async (req, res, next) => {
  try {
    const student = await Student.findOne({ user: req.user._id });
    const fees = await Fee.find({ student: student._id }).sort({ dueDate: -1 });
    res.json({ fees });
  } catch (err) {
    next(err);
  }
};

export const myDoubts = async (req, res, next) => {
  try {
    const doubts = await Doubt.find({ student: req.user._id }).sort({ createdAt: -1 });
    res.json({ doubts });
  } catch (err) {
    next(err);
  }
};

export const askDoubt = async (req, res, next) => {
  try {
    const doubt = await Doubt.create({ ...req.body, student: req.user._id });
    res.status(201).json({ doubt });
  } catch (err) {
    next(err);
  }
};

export const createTicket = async (req, res, next) => {
  try {
    const ticket = await Helpdesk.create({
      ...req.body,
      user: req.user._id,
      ticketNumber: generateTicketNumber(),
    });
    res.status(201).json({ ticket });
  } catch (err) {
    next(err);
  }
};

export const myTickets = async (req, res, next) => {
  try {
    const tickets = await Helpdesk.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ tickets });
  } catch (err) {
    next(err);
  }
};