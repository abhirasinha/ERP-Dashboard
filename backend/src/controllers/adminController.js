import User from '../models/User.js';
import Student from '../models/Student.js';
import Faculty from '../models/Faculty.js';
import Course from '../models/Course.js';
import Batch from '../models/Batch.js';
import Enrolment from '../models/Enrolment.js';
import Fee from '../models/Fee.js';
import Attendance from '../models/Attendance.js';
import { generateStudentId, generateTeacherId } from '../utils/generateId.js';

export const dashboard = async (req, res, next) => {
  try {
    const [totalStudents, totalFaculty, totalCourses, totalBatches, fees] =
      await Promise.all([
        Student.countDocuments(),
        Faculty.countDocuments(),
        Course.countDocuments({ status: 'active' }),
        Batch.countDocuments({ status: 'active' }),
        Fee.find({ status: 'successful' }),
      ]);

    const totalCollection = fees.reduce((s, f) => s + (f.paidAmount || 0), 0);
    const pendingFees = await Fee.countDocuments({ status: 'pending' });

    // Today's attendance
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayAttendance = await Attendance.countDocuments({
      date: { $gte: today },
      status: 'present',
    });

    res.json({
      totalStudents,
      totalFaculty,
      totalCourses,
      totalBatches,
      totalCollection,
      pendingFees,
      todayAttendance,
    });
  } catch (err) {
    next(err);
  }
};

export const listUsers = async (req, res, next) => {
  try {
    const { role, q } = req.query;
    const filter = {};
    if (role) filter.role = role;
    if (q) {
      filter.$or = [
        { name: new RegExp(q, 'i') },
        { email: new RegExp(q, 'i') },
      ];
    }
    const users = await User.find(filter).sort({ createdAt: -1 });
    res.json({ users });
  } catch (err) {
    next(err);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role, phone } = req.body;
    const user = await User.create({ name, email, password, role, phone });
    if (role === 'student') {
      await Student.create({ user: user._id, studentId: generateStudentId() });
    } else if (role === 'faculty') {
      await Faculty.create({ user: user._id, teacherId: generateTeacherId() });
    }
    res.status(201).json({ user });
  } catch (err) {
    next(err);
  }
};

export const toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Not found' });
    user.status = user.status === 'active' ? 'suspended' : 'active';
    await user.save();
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

export const approveAdmission = async (req, res, next) => {
  try {
    const { studentId, courseId, batchId, validUntil, totalFee } = req.body;
    const enrolment = await Enrolment.create({
      student: studentId,
      course: courseId,
      batch: batchId,
      validUntil,
      totalFee,
    });
    await Batch.findByIdAndUpdate(batchId, { $addToSet: { students: studentId } });
    await Student.findByIdAndUpdate(studentId, { $push: { enrolments: enrolment._id } });
    res.status(201).json({ enrolment });
  } catch (err) {
    next(err);
  }
};