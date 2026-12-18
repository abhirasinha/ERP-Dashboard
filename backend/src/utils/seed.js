
import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Student from '../models/Student.js';
import Faculty from '../models/Faculty.js';
import Course from '../models/Course.js';
import Batch from '../models/Batch.js';
import Subject from '../models/Subject.js';
import Enrolment from '../models/Enrolment.js';
import ClassSchedule from '../models/ClassSchedule.js';
import MockTest from '../models/MockTest.js';
import Assignment from '../models/Assignment.js';
import StudyMaterial from '../models/StudyMaterial.js';
import Fee from '../models/Fee.js';
import { generateStudentId, generateTeacherId } from './generateId.js';

await connectDB();

await User.deleteMany({});
await Student.deleteMany({});
await Faculty.deleteMany({});
await Course.deleteMany({});
await Batch.deleteMany({});
await Subject.deleteMany({});
await Enrolment.deleteMany({});
await ClassSchedule.deleteMany({});
await MockTest.deleteMany({});
await Assignment.deleteMany({});
await StudyMaterial.deleteMany({});
await Fee.deleteMany({});

const admin = await User.create({
  name: 'Admin User',
  email: 'admin@margus.com',
  password: 'Admin@123',
  role: 'admin',
  phone: '9999999999',
});

const facultyUser = await User.create({
  name: 'Dr. Rajesh Kumar',
  email: 'faculty@margus.com',
  password: 'Faculty@123',
  role: 'faculty',
  phone: '8888888888',
});
const faculty = await Faculty.create({
  user: facultyUser._id,
  teacherId: generateTeacherId(),
  qualification: 'M.Sc., B.Ed.',
  specialization: 'Mathematics',
  experienceYears: 8,
});

const studentUser = await User.create({
  name: 'Priya Sharma',
  email: 'student@margus.com',
  password: 'Student@123',
  role: 'student',
  phone: '7777777777',
});
const student = await Student.create({
  user: studentUser._id,
  studentId: generateStudentId(),
  dateOfBirth: new Date('2002-05-15'),
  gender: 'female',
  address: 'New Delhi',
});

const courses = await Course.insertMany([
  {
    name: 'SSC CGL Complete Course',
    category: 'SSC',
    code: 'SSC-CGL-01',
    description: 'Comprehensive SSC CGL preparation including Tier 1 and Tier 2',
    durationMonths: 12,
    admissionFee: 5000,
    monthlyFee: 3000,
    totalFee: 35000,
  },
  {
    name: 'NDA Foundation Course',
    category: 'Defence',
    code: 'NDA-01',
    description: 'NDA preparation with physical training guidance',
    durationMonths: 12,
    admissionFee: 5000,
    monthlyFee: 4000,
    totalFee: 45000,
  },
  {
    name: 'CLAT Law Entrance',
    category: 'Law Entrance',
    code: 'CLAT-01',
    description: 'Complete CLAT preparation',
    durationMonths: 12,
    admissionFee: 8000,
    monthlyFee: 5000,
    totalFee: 55000,
  },
  {
    name: 'UGC NET/JRF Course',
    category: 'Teaching and Research',
    code: 'UGC-NET-01',
    description: 'UGC NET and JRF preparation',
    durationMonths: 6,
    admissionFee: 4000,
    monthlyFee: 3500,
    totalFee: 22000,
  },
]);

const batches = await Batch.insertMany([
  {
    name: 'SSC CGL Morning Batch A',
    course: courses[0]._id,
    timing: 'morning',
    startTime: '07:00',
    endTime: '09:00',
    startDate: new Date(),
    endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
  },
  {
    name: 'NDA Evening Batch',
    course: courses[1]._id,
    timing: 'evening',
    startTime: '18:00',
    endTime: '20:00',
    startDate: new Date(),
    endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
  },
  {
    name: 'CLAT Weekend Batch',
    course: courses[2]._id,
    timing: 'weekend',
    startTime: '09:00',
    endTime: '12:00',
    startDate: new Date(),
    endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
  },
  {
    name: 'UGC NET Evening Batch',
    course: courses[3]._id,
    timing: 'evening',
    startTime: '17:00',
    endTime: '19:00',
    startDate: new Date(),
    endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
  },
]);

const subjects = await Subject.insertMany([
  {
    name: 'Quantitative Aptitude',
    course: courses[0]._id,
    chapters: [
      { title: 'Number System', topics: [{ title: 'Divisibility Rules' }, { title: 'LCM and HCF' }, { title: 'Remainders' }] },
      { title: 'Arithmetic', topics: [{ title: 'Percentage' }, { title: 'Profit and Loss' }, { title: 'Time and Work' }] },
      { title: 'Data Interpretation', topics: [{ title: 'Tables' }, { title: 'Bar Charts' }, { title: 'Pie Charts' }] },
    ],
  },
  {
    name: 'English Language',
    course: courses[0]._id,
    chapters: [
      { title: 'Grammar', topics: [{ title: 'Parts of Speech' }, { title: 'Tenses' }, { title: 'Voice' }] },
      { title: 'Vocabulary', topics: [{ title: 'Synonyms' }, { title: 'Antonyms' }, { title: 'Idioms' }] },
      { title: 'Comprehension', topics: [{ title: 'Reading Passage' }, { title: 'Cloze Test' }, { title: 'Error Detection' }] },
    ],
  },
]);

faculty.batches = [batches[0]._id, batches[2]._id];
await faculty.save();
batches[0].teachers = [faculty._id];
batches[0].students = [student._id];
await batches[0].save();

const enrolment = await Enrolment.create({
  student: student._id,
  course: courses[0]._id,
  batch: batches[0]._id,
  validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
  totalFee: courses[0].totalFee,
  feeStatus: 'pending',
  status: 'active',
});
student.enrolments = [enrolment._id];
await student.save();

const today = new Date();
today.setHours(0, 0, 0, 0);
const classDates = [0, 0, 1, 1, 3, 7, 12];
const classPlans = [
  ['Morning Quantitative Practice', 'Number System', '07:00', '09:00'],
  ['English Grammar Sprint', 'Tenses', '10:00', '11:30'],
  ['Arithmetic Workshop', 'Percentage', '08:00', '09:30'],
  ['Mock Test Discussion', 'Data Interpretation', '16:00', '17:30'],
  ['Vocabulary Revision', 'Synonyms', '09:00', '10:30'],
  ['Comprehension Practice', 'Reading Passage', '11:00', '12:30'],
  ['Chapter Assessment', 'Profit and Loss', '14:00', '15:30'],
];
await ClassSchedule.insertMany(classPlans.map(([title, topic, startTime, endTime], index) => {
  const date = new Date(today);
  date.setDate(date.getDate() + classDates[index]);
  return {
    course: courses[0]._id,
    batch: batches[0]._id,
    subject: subjects[index % 2]._id,
    teacher: faculty._id,
    title,
    topic,
    date,
    startTime,
    endTime,
    mode: index % 2 ? 'online' : 'offline',
    meetingLink: index % 2 ? 'https://meet.example.com/margus-class' : undefined,
  };
}));

await MockTest.create({
  title: 'SSC CGL Quantitative Aptitude Mini Test',
  course: courses[0]._id,
  subject: subjects[0]._id,
  durationMinutes: 30,
  totalMarks: 5,
  negativeMarking: true,
  published: true,
  createdBy: facultyUser._id,
  availableFrom: today,
  availableTo: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  questions: [
    { question: 'What is 25% of 400?', options: ['50', '75', '100', '125'], correctOption: 2, marks: 1, negativeMarks: 0.25, explanation: '25% of 400 is 100.' },
    { question: 'LCM of 12 and 18 is:', options: ['36', '30', '24', '18'], correctOption: 0, marks: 1, negativeMarks: 0.25, explanation: 'The least common multiple is 36.' },
    { question: 'If 3x = 27, x equals:', options: ['6', '7', '8', '9'], correctOption: 3, marks: 1, negativeMarks: 0.25, explanation: '27 divided by 3 is 9.' },
    { question: 'The sum of first five prime numbers is:', options: ['28', '26', '27', '25'], correctOption: 0, marks: 1, negativeMarks: 0.25, explanation: '2 + 3 + 5 + 7 + 11 = 28.' },
    { question: 'A train travels 60 km in 1 hour. It will travel 150 km in:', options: ['2 hours', '2.5 hours', '3 hours', '3.5 hours'], correctOption: 1, marks: 1, negativeMarks: 0.25, explanation: '150 / 60 = 2.5 hours.' },
  ],
});

await Assignment.create({
  title: 'Percentage and Profit-Loss Problems',
  description: 'Solve all 10 practice problems and upload a PDF.',
  course: courses[0]._id,
  batch: batches[0]._id,
  subject: subjects[0]._id,
  topic: 'Percentage',
  totalMarks: 100,
  deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  allowedAttempts: 2,
  createdBy: facultyUser._id,
  status: 'published',
});

await StudyMaterial.create({
  title: 'SSC CGL Quantitative Aptitude Notes',
  description: 'Core formulas and solved examples',
  course: courses[0]._id,
  batch: batches[0]._id,
  subject: subjects[0]._id,
  topic: 'Arithmetic',
  fileName: 'quantitative-aptitude-notes.pdf',
  fileUrl: '/uploads/quantitative-aptitude-notes.pdf',
  uploadedBy: facultyUser._id,
  publishAt: today,
});

await Fee.create({
  student: student._id,
  enrolment: enrolment._id,
  invoiceNumber: 'INV-SSC-2026-001',
  amount: 5000,
  dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
  status: 'pending',
});

console.log('✅ Seed data created successfully');
console.log('📧 Admin: admin@margus.com / Admin@123');
console.log('📧 Faculty: faculty@margus.com / Faculty@123');
console.log('📧 Student: student@margus.com / Student@123');
await mongoose.disconnect();