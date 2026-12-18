import Batch from '../models/Batch.js';
import ClassSchedule from '../models/ClassSchedule.js';
import Subject from '../models/Subject.js';
import Faculty from '../models/Faculty.js';
import Leave from '../models/Leave.js';
import Salary from '../models/Salary.js';
import Assignment from '../models/Assignment.js';
import Doubt from '../models/Doubt.js';
import Attendance from '../models/Attendance.js';

export const dashboard = async (req, res, next) => {
  try {
    const faculty = await Faculty.findOne({ user: req.user._id }).populate('batches');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [todayClasses, pendingAssignments, pendingDoubts] = await Promise.all([
      ClassSchedule.countDocuments({
        teacher: faculty._id,
        date: { $gte: today, $lt: tomorrow },
        status: 'scheduled',
      }),
      Assignment.countDocuments({ createdBy: req.user._id }),
      Doubt.countDocuments({ status: 'pending' }),
    ]);

    res.json({
      batches: faculty.batches.length,
      todayClasses,
      pendingAssignments,
      pendingDoubts,
    });
  } catch (err) {
    next(err);
  }
};

export const myBatches = async (req, res, next) => {
  try {
    const faculty = await Faculty.findOne({ user: req.user._id }).populate({
      path: 'batches',
      populate: { path: 'course', select: 'name code' },
    });
    res.json({ batches: faculty.batches });
  } catch (err) {
    next(err);
  }
};

export const batchStudents = async (req, res, next) => {
  try {
    const faculty = await Faculty.findOne({ user: req.user._id });
    const batch = await Batch.findById(req.params.batchId)
      .populate({ path: 'students', populate: { path: 'user', select: 'name email phone' } })
      .populate('course', 'name');
    if (!batch) return res.status(404).json({ message: 'Batch not found' });
    if (!faculty.batches.includes(batch._id)) {
      return res.status(403).json({ message: 'Not assigned to this batch' });
    }
    res.json({ batch });
  } catch (err) {
    next(err);
  }
};

export const createClass = async (req, res, next) => {
  try {
    const faculty = await Faculty.findOne({ user: req.user._id });
    const cls = await ClassSchedule.create({ ...req.body, teacher: faculty._id });
    res.status(201).json({ class: cls });
  } catch (err) {
    next(err);
  }
};

export const listClasses = async (req, res, next) => {
  try {
    const faculty = await Faculty.findOne({ user: req.user._id });
    const classes = await ClassSchedule.find({ teacher: faculty._id })
      .populate('batch', 'name')
      .populate('course', 'name')
      .sort({ date: -1 });
    res.json({ classes });
  } catch (err) {
    next(err);
  }
};

export const updateClass = async (req, res, next) => {
  try {
    const { status, date, reason } = req.body;
    const cls = await ClassSchedule.findById(req.params.id);
    if (!cls) return res.status(404).json({ message: 'Not found' });

    if (date && date !== cls.date?.toISOString()) {
      cls.rescheduleHistory.push({
        oldDate: cls.date,
        newDate: date,
        reason,
        changedBy: req.user._id,
        changedAt: new Date(),
      });
      cls.date = date;
      cls.status = 'rescheduled';
    }
    if (status) cls.status = status;
    await cls.save();
    res.json({ class: cls });
  } catch (err) {
    next(err);
  }
};

export const markTopicComplete = async (req, res, next) => {
  try {
    const { subjectId, chapterId, topicId } = req.params;
    const subject = await Subject.findById(subjectId);
    if (!subject) return res.status(404).json({ message: 'Subject not found' });
    const chapter = subject.chapters.id(chapterId);
    const topic = chapter?.topics.id(topicId);
    if (!topic) return res.status(404).json({ message: 'Topic not found' });

    topic.completed = !topic.completed;
    topic.completedAt = topic.completed ? new Date() : null;
    topic.completedBy = topic.completed ? req.user._id : null;
    await subject.save();

    res.json({ message: 'Updated', subject });
  } catch (err) {
    next(err);
  }
};

export const createAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.create({
      ...req.body,
      createdBy: req.user._id,
    });
    res.status(201).json({ assignment });
  } catch (err) {
    next(err);
  }
};

export const evaluateSubmission = async (req, res, next) => {
  try {
    const { id, submissionId } = req.params;
    const { marks, feedback } = req.body;
    const assignment = await Assignment.findById(id);
    const submission = assignment.submissions.id(submissionId);
    submission.marks = marks;
    submission.feedback = feedback;
    submission.status = 'evaluated';
    submission.evaluatedBy = req.user._id;
    submission.evaluatedAt = new Date();
    await assignment.save();
    res.json({ message: 'Evaluated', assignment });
  } catch (err) {
    next(err);
  }
};

export const requestLeave = async (req, res, next) => {
  try {
    const faculty = await Faculty.findOne({ user: req.user._id });
    const leave = await Leave.create({ ...req.body, teacher: faculty._id });
    res.status(201).json({ leave });
  } catch (err) {
    next(err);
  }
};

export const myLeaves = async (req, res, next) => {
  try {
    const faculty = await Faculty.findOne({ user: req.user._id });
    const leaves = await Leave.find({ teacher: faculty._id }).sort({ createdAt: -1 });
    res.json({ leaves });
  } catch (err) {
    next(err);
  }
};

export const mySalary = async (req, res, next) => {
  try {
    const faculty = await Faculty.findOne({ user: req.user._id });
    const salaries = await Salary.find({ teacher: faculty._id }).sort({ year: -1, month: -1 });
    res.json({ salaries });
  } catch (err) {
    next(err);
  }
};

export const answerDoubt = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { message, attachment } = req.body;
    const doubt = await Doubt.findById(id);
    if (!doubt) return res.status(404).json({ message: 'Not found' });
    doubt.replies.push({
      author: req.user._id,
      message,
      attachment,
    });
    doubt.status = 'answered';
    await doubt.save();
    res.json({ doubt });
  } catch (err) {
    next(err);
  }
};