import mongoose from 'mongoose';
import Attendance from '../models/Attendance.js';
import Batch from '../models/Batch.js';
import Enrolment from '../models/Enrolment.js';
import Faculty from '../models/Faculty.js';
import Student from '../models/Student.js';
import { isWithinGeofence } from '../utils/geo.js';
import { logAudit } from '../utils/audit.js';

const getDateRange = (query) => {
  const { date, period } = query;
  const selectedPeriod = period || (date ? 'daily' : null);
  if (!selectedPeriod) return { range: null };
  if (!['daily', 'weekly', 'monthly'].includes(selectedPeriod)) {
    return { error: 'Period must be daily, weekly, or monthly' };
  }

  const match = typeof date === 'string' && date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (date && !match) return { error: 'Date must use YYYY-MM-DD format' };

  const now = new Date();
  const year = match ? Number(match[1]) : now.getFullYear();
  const month = match ? Number(match[2]) : now.getMonth() + 1;
  const day = match ? Number(match[3]) : now.getDate();
  const anchor = new Date(year, month - 1, day);
  if (
    anchor.getFullYear() !== year ||
    anchor.getMonth() !== month - 1 ||
    anchor.getDate() !== day
  ) {
    return { error: 'Date is invalid' };
  }

  const start = new Date(anchor);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  if (selectedPeriod === 'weekly') {
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    end.setTime(start.getTime());
    end.setDate(end.getDate() + 7);
  } else if (selectedPeriod === 'monthly') {
    start.setDate(1);
    end.setFullYear(start.getFullYear(), start.getMonth() + 1, 1);
  } else {
    end.setDate(end.getDate() + 1);
  }

  return { range: { $gte: start, $lt: end } };
};

const getUserIdsForBatches = async (batchIds) => {
  if (!batchIds.length) return [];

  const batches = await Batch.find({ _id: { $in: batchIds } }).select('students').lean();
  const studentIds = new Set(
    batches.flatMap((batch) => (batch.students || []).map((studentId) => String(studentId)))
  );
  const enrolmentStudentIds = await Enrolment.distinct('student', {
    batch: { $in: batchIds },
  });
  enrolmentStudentIds.forEach((studentId) => studentIds.add(String(studentId)));

  return Student.distinct('user', {
    _id: { $in: [...studentIds] },
  });
};

const buildReportResponse = (records) => ({
  records,
  summary: {
    total: records.length,
    present: records.filter((record) => record.status === 'present').length,
    checkedOut: records.filter((record) => Boolean(record.checkOut?.time)).length,
  },
});

export const checkIn = async (req, res, next) => {
  try {
    const { lat, lng, accuracy } = req.body || {};
    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      Math.abs(lat) > 90 ||
      Math.abs(lng) > 180
    ) {
      return res.status(400).json({ message: 'A valid location is required to check in' });
    }

    const { within, distance, radius } = isWithinGeofence(lat, lng);
    if (!within) {
      return res.status(400).json({
        message: `You are ${distance}m from the institute; check-in is allowed within ${radius}m`,
        within,
        distance,
        radius,
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existing = await Attendance.findOne({
      user: req.user._id,
      date: { $gte: today },
    });
    if (
      existing?.checkIn?.time &&
      existing.checkIn.withinGeofence !== false &&
      existing.checkIn.valid !== false
    ) {
      return res.status(400).json({ message: 'Already checked in today' });
    }

    const record = existing || new Attendance({ user: req.user._id, date: today });
    record.type = req.user.role === 'faculty' ? 'faculty' : 'student';
    const checkedAt = new Date();
    record.checkIn = {
      time: checkedAt,
      lat,
      lng,
      accuracy,
      valid: within,
      withinGeofence: within,
      distance,
      checkedAt,
    };
    record.status = 'present';
    await record.save();

    await logAudit({
      req,
      action: 'CHECK_IN',
      entity: 'Attendance',
      entityId: record._id,
      after: { checkIn: record.checkIn, status: record.status },
    });

    res.json({
      message: 'Check-in successful',
      record,
      within,
      distance,
      radius,
    });
  } catch (err) {
    next(err);
  }
};

export const checkOut = async (req, res, next) => {
  try {
    const { lat, lng, accuracy } = req.body || {};
    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      Math.abs(lat) > 90 ||
      Math.abs(lng) > 180
    ) {
      return res.status(400).json({ message: 'A valid location is required to check out' });
    }

    const { within, distance, radius } = isWithinGeofence(lat, lng);
    if (!within) {
      return res.status(400).json({
        message: `You are ${distance}m from the institute; check-out is allowed within ${radius}m`,
        within,
        distance,
        radius,
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const record = await Attendance.findOne({
      user: req.user._id,
      date: { $gte: today },
    });
    if (!record) return res.status(404).json({ message: 'No check-in found' });
    if (
      !record.checkIn?.time ||
      record.checkIn.withinGeofence === false ||
      record.checkIn.valid === false
    ) {
      return res.status(400).json({ message: 'A valid campus check-in is required before check-out' });
    }
    if (record.checkOut?.time) {
      return res.status(400).json({ message: 'Already checked out today' });
    }

    const checkedAt = new Date();
    record.checkOut = {
      time: checkedAt,
      lat,
      lng,
      accuracy,
      valid: within,
      withinGeofence: within,
      distance,
      checkedAt,
    };
    if (record.checkIn?.time) {
      record.durationMinutes = Math.round(
        (record.checkOut.time - record.checkIn.time) / 60000
      );
    }
    await record.save();

    await logAudit({
      req,
      action: 'CHECK_OUT',
      entity: 'Attendance',
      entityId: record._id,
      after: { checkOut: record.checkOut, durationMinutes: record.durationMinutes },
    });

    res.json({ message: 'Check-out successful', record, within, distance, radius });
  } catch (err) {
    next(err);
  }
};

export const todayStatus = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const record = await Attendance.findOne({
      user: req.user._id,
      date: { $gte: today },
    });
    res.json({ record });
  } catch (err) {
    next(err);
  }
};

export const myAttendance = async (req, res, next) => {
  try {
    const { month, year } = req.query;
    const filter = { user: req.user._id };
    if (month && year) {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0, 23, 59, 59);
      filter.date = { $gte: start, $lte: end };
    }
    const records = await Attendance.find(filter).sort({ date: -1 });
    const total = records.length;
    const present = records.filter((r) => r.status === 'present').length;
    res.json({ records, percentage: total ? Math.round((present / total) * 100) : 0 });
  } catch (err) {
    next(err);
  }
};

export const adminAttendance = async (req, res, next) => {
  try {
    const dateResult = getDateRange(req.query);
    if (dateResult.error) return res.status(400).json({ message: dateResult.error });

    const selectedIds = {};
    for (const key of ['student', 'faculty', 'batch', 'course']) {
      const value = req.query[key];
      if (value === undefined || value === '') continue;
      if (typeof value !== 'string' || !mongoose.Types.ObjectId.isValid(value)) {
        return res.status(400).json({ message: `Invalid ${key} filter` });
      }
      selectedIds[key] = value;
    }

    const filter = { type: 'student' };
    if (dateResult.range) filter.date = dateResult.range;

    const hasBatchScope = Boolean(selectedIds.faculty || selectedIds.batch || selectedIds.course);
    let scopedUserIds = null;
    if (hasBatchScope) {
      const batchFilter = {};
      if (selectedIds.batch) batchFilter._id = selectedIds.batch;
      if (selectedIds.course) batchFilter.course = selectedIds.course;
      let batches = await Batch.find(batchFilter).select('_id').lean();

      if (selectedIds.faculty) {
        const faculty = await Faculty.findOne({ user: selectedIds.faculty })
          .select('_id batches')
          .lean();
        if (!faculty) {
          batches = [];
        } else {
          const assignedBatchIds = new Set([
            ...(faculty.batches || []).map((batchId) => String(batchId)),
            ...(await Batch.distinct('_id', { teachers: faculty._id })).map((batchId) =>
              String(batchId)
            ),
          ]);
          batches = batches.filter((batch) => assignedBatchIds.has(String(batch._id)));
        }
      }

      scopedUserIds = await getUserIdsForBatches(batches.map((batch) => batch._id));
      filter.user = { $in: scopedUserIds };
    }

    if (selectedIds.student) {
      const studentExists = await Student.exists({ user: selectedIds.student });
      if (!studentExists) {
        filter.user = { $in: [] };
      } else if (scopedUserIds) {
        filter.user.$in = scopedUserIds.filter(
          (userId) => String(userId) === selectedIds.student
        );
      } else {
        filter.user = selectedIds.student;
      }
    }

    const records = await Attendance.find(filter)
      .select('user date checkIn.time checkOut.time durationMinutes status')
      .populate('user', 'name email')
      .sort({ date: -1, 'checkIn.time': -1 })
      .lean();
    res.json(buildReportResponse(records));
  } catch (err) {
    next(err);
  }
};

export const facultyAttendance = async (req, res, next) => {
  try {
    const dateResult = getDateRange(req.query);
    if (dateResult.error) return res.status(400).json({ message: dateResult.error });

    const faculty = await Faculty.findOne({ user: req.user._id }).select('_id batches').lean();
    if (!faculty) return res.status(404).json({ message: 'Faculty profile not found' });

    const assignedBatchIds = [
      ...(faculty.batches || []),
      ...(await Batch.distinct('_id', { teachers: faculty._id })),
    ];
    const batchIds = [...new Map(assignedBatchIds.map((id) => [String(id), id])).values()];
    const userIds = await getUserIdsForBatches(batchIds);
    const filter = { type: 'student', user: { $in: userIds } };
    if (dateResult.range) filter.date = dateResult.range;

    const records = await Attendance.find(filter)
      .select('user date checkIn.time checkOut.time durationMinutes status')
      .populate('user', 'name email')
      .sort({ date: -1, 'checkIn.time': -1 })
      .lean();
    res.json(buildReportResponse(records));
  } catch (err) {
    next(err);
  }
};

export const correctAttendance = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, reason } = req.body;
    const record = await Attendance.findById(id);
    if (!record) return res.status(404).json({ message: 'Not found' });

    const before = { status: record.status };
    record.status = status;
    record.correctedBy = req.user._id;
    record.correctionReason = reason;
    await record.save();

    await logAudit({
      req,
      action: 'CORRECT_ATTENDANCE',
      entity: 'Attendance',
      entityId: record._id,
      before,
      after: { status },
    });
    res.json({ message: 'Corrected', record });
  } catch (err) {
    next(err);
  }
};