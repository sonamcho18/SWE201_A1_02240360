// Mock data for contacts, schedule, and notices
import { Contact } from '../navigation/types';

export const contacts: Contact[] = [
  {
    id: '1',
    name: 'Dr. Cheki Dorji',
    title: 'President ',
    phone: '+975 17123456',
    email: 'cheki.dorji.cst@rub.edu.bt',
    office: 'Admin Building, Room 101',
    icon: '🎓'
  },
  {
    id: '2',
    name: 'IT Helpdesk',
    title: 'Technical Support',
    phone: '+975 17654321',
    email: 'ithelpcst@rub.edu.bt',
    office: 'IT Building, Top Floor',
    icon: '💻'
  },
  {
    id: '3',
    name: 'Student Services',
    title: 'Academic Advising',
    phone: '+975 77123456',
    email: 'studentservicescst@rub.edu.bt',
    office: 'Library, Ground Floor',
    icon: '📚'
  }
];

export const schedule = [
  { id: '1', day: 'Monday', time: '09:00 - 11:00', course: 'DSO101', room: 'IT 06', lecturer: 'Mr. Asish' },
  { id: '2', day: 'Monday', time: '13:00 - 15:00', course: 'DIS303', room: 'IT 06', lecturer: 'Mrs.Kezang' },
  { id: '3', day: 'Tuesday', time: '10:00 - 12:00', course: 'SWE201', room: 'IT 06', lecturer: 'Mr. Saroj' },
  { id: '4', day: 'Tuesday', time: '14:00 - 16:00', course: 'SDA202', room: 'IT 06', lecturer: 'Mr. Norbu' },
  { id: '5', day: 'Wednesday', time: '09:00 - 11:00', course: 'SWE201', room: 'IT 06', lecturer: 'Mr. Saroj' },
  { id: '6', day: 'Wednesday', time: '13:00 - 15:00', course: 'SDA202', room: 'IT 06', lecturer: 'Mr. Norbu' },
  { id: '7', day: 'Thursday', time: '11:00 - 13:00', course: 'CTE205', room: 'IT 06', lecturer: 'Mr. Asish' },
  { id: '8', day: 'Friday', time: '09:00 - 11:00', course: 'CTE205', room: 'IT 06', lecturer: 'Mr. Asish' }
];

export const notices = [
  {
    id: '1',
    title: 'Mid-term results Released',
    date: 'April 25, 2026',
    content: 'The results for the mid-term exams have been released. Check your student portal for details.',
    category: 'Academic',
    priority: 'high'
  },
  {
    id: '2',
    title: 'College picnic 2026',
    date: 'April 20, 2026',
    content: 'Annual College picnic on April 25th. All students and staff are welcome to attend!',
    category: 'Event',
    priority: 'medium'
  },
  {
    id: '3',
    title: 'Library Extended Hours',
    date: 'April 14, 2026',
    content: 'Library will remain open until midnight during exam period starting next week.',
    category: 'Announcement',
    priority: 'low'
  },
  {
    id: '5',
    title: 'Tech Workshop: React Native',
    date: 'April 22, 2026',
    content: 'Free workshop on mobile app development. Register at the CTD department office.',
    category: 'Workshop',
    priority: 'medium'
  }
];