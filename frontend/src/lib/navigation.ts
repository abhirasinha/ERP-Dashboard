import {
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  ClipboardList,
  Clock,
  DollarSign,
  FileText,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  Settings,
  Users,
} from 'lucide-react';

export const adminNav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/students', label: 'Students', icon: GraduationCap },
  { href: '/admin/courses', label: 'Courses', icon: BookOpen },
  { href: '/admin/batches', label: 'Batches', icon: GraduationCap },
  { href: '/admin/admissions', label: 'Admissions', icon: ClipboardList },
  { href: '/admin/attendance', label: 'Attendance', icon: Calendar },
  { href: '/admin/fees', label: 'Fees', icon: DollarSign },
  { href: '/admin/leaves', label: 'Leaves', icon: FileText },
  { href: '/admin/salaries', label: 'Salaries', icon: BarChart3 },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export const facultyNav = [
  { href: '/faculty', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/faculty/batches', label: 'My Batches', icon: Users },
  { href: '/faculty/classes', label: 'Classes', icon: Calendar },
  { href: '/faculty/attendance', label: 'Student Attendance', icon: MapPin },
  { href: '/faculty/assignments', label: 'Assignments', icon: ClipboardList },
  { href: '/faculty/doubts', label: 'Doubts', icon: MessageCircle },
  { href: '/faculty/leaves', label: 'Leaves', icon: Clock },
  { href: '/faculty/salary', label: 'Salary', icon: DollarSign },
];

export const studentNav = [
  { href: '/student', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/student/courses', label: 'My Courses', icon: BookOpen },
  { href: '/student/schedule', label: 'Schedule', icon: Calendar },
  { href: '/student/materials', label: 'Materials', icon: FileText },
  { href: '/student/assignments', label: 'Assignments', icon: ClipboardList },
  { href: '/student/tests', label: 'Mock Tests', icon: Award },
  { href: '/student/attendance', label: 'Attendance', icon: MapPin },
  { href: '/student/fees', label: 'Fees', icon: DollarSign },
  { href: '/student/doubts', label: 'Doubts', icon: MessageCircle },
  { href: '/student/helpdesk', label: 'Help Desk', icon: HelpCircle },
];
