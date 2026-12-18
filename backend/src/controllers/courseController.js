import Course from '../models/Course.js';
import Batch from '../models/Batch.js';
import Subject from '../models/Subject.js';

export const listCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ status: 'active' }).populate('subjects');
    res.json({ courses });
  } catch (err) {
    next(err);
  }
};

export const createCourse = async (req, res, next) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json({ course });
  } catch (err) {
    next(err);
  }
};

export const updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ course });
  } catch (err) {
    next(err);
  }
};

export const archiveCourse = async (req, res, next) => {
  try {
    await Course.findByIdAndUpdate(req.params.id, { status: 'archived' });
    res.json({ message: 'Archived' });
  } catch (err) {
    next(err);
  }
};

export const listBatches = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.course) filter.course = req.query.course;
    const batches = await Batch.find(filter)
      .populate('course', 'name code')
      .populate({ path: 'teachers', populate: { path: 'user', select: 'name' } });
    res.json({ batches });
  } catch (err) {
    next(err);
  }
};

export const createBatch = async (req, res, next) => {
  try {
    const batch = await Batch.create(req.body);
    res.status(201).json({ batch });
  } catch (err) {
    next(err);
  }
};

export const assignTeacher = async (req, res, next) => {
  try {
    const { batchId, teacherId } = req.body;
    await Batch.findByIdAndUpdate(batchId, { $addToSet: { teachers: teacherId } });
    res.json({ message: 'Teacher assigned' });
  } catch (err) {
    next(err);
  }
};

export const createSubject = async (req, res, next) => {
  try {
    const subject = await Subject.create(req.body);
    await Course.findByIdAndUpdate(req.body.course, {
      $push: { subjects: subject._id },
    });
    res.status(201).json({ subject });
  } catch (err) {
    next(err);
  }
};