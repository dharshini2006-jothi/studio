import type { User, Course, Enrollment } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const users: User[] = [
  {
    uid: 'student1',
    name: 'Alex Johnson',
    email: 'alex.j@example.com',
    role: 'student',
    createdAt: new Date('2023-01-15T09:00:00Z'),
  },
  {
    uid: 'student2',
    name: 'Maria Garcia',
    email: 'maria.g@example.com',
    role: 'student',
    createdAt: new Date('2023-02-20T11:30:00Z'),
  },
  {
    uid: 'teacher1',
    name: 'Dr. Evelyn Reed',
    email: 'e.reed@example.com',
    role: 'teacher',
    createdAt: new Date('2022-11-10T14:00:00Z'),
  },
  {
    uid: 'teacher2',
    name: 'Prof. Samuel Klien',
    email: 's.klien@example.com',
    role: 'teacher',
    createdAt: new Date('2023-03-01T16:45:00Z'),
  },
  {
    uid: 'admin1',
    name: 'Admin User',
    email: 'admin@learnverse.com',
    role: 'admin',
    createdAt: new Date('2022-10-01T08:00:00Z'),
  },
];

export const courses: Course[] = [
  {
    id: 'course001',
    title: 'Introduction to Web Development',
    description:
      'Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites. This course covers everything from basic syntax to responsive design principles.',
    teacherId: 'teacher1',
    price: 49.99,
    isPublished: true,
    createdAt: new Date('2023-01-20T10:00:00Z'),
    imageUrl: PlaceHolderImages[0].imageUrl,
    imageHint: PlaceHolderImages[0].imageHint,
    category: 'Development'
  },
  {
    id: 'course002',
    title: 'Advanced Data Science with Python',
    description:
      'Dive deep into machine learning, data visualization, and statistical analysis using Python libraries like Pandas, NumPy, and Scikit-learn.',
    teacherId: 'teacher2',
    price: 99.99,
    isPublished: true,
    createdAt: new Date('2023-02-15T12:00:00Z'),
    imageUrl: PlaceHolderImages[1].imageUrl,
    imageHint: PlaceHolderImages[1].imageHint,
    category: 'Data Science'
  },
  {
    id: 'course003',
    title: 'Digital Marketing Mastery',
    description:
      'Master SEO, SEM, content marketing, and social media strategies to grow businesses online. Includes case studies and practical projects.',
    teacherId: 'teacher1',
    price: 79.99,
    isPublished: true,
    createdAt: new Date('2023-03-10T14:00:00Z'),
    imageUrl: PlaceHolderImages[2].imageUrl,
    imageHint: PlaceHolderImages[2].imageHint,
    category: 'Marketing'
  },
  {
    id: 'course004',
    title: 'Graphic Design Fundamentals',
    description:
      'Explore the principles of graphic design, including color theory, typography, and layout. Learn to use popular design tools to create stunning visuals.',
    teacherId: 'teacher2',
    price: 0,
    isPublished: true,
    createdAt: new Date('2023-04-05T16:00:00Z'),
    imageUrl: PlaceHolderImages[3].imageUrl,
    imageHint: PlaceHolderImages[3].imageHint,
    category: 'Design'
  },
  {
    id: 'course005',
    title: 'Introduction to Artificial Intelligence',
    description:
      'A comprehensive overview of AI concepts, including neural networks, natural language processing, and computer vision. No prior experience required.',
    teacherId: 'teacher2',
    price: 129.99,
    isPublished: false,
    createdAt: new Date('2023-05-01T18:00:00Z'),
    imageUrl: PlaceHolderImages[4].imageUrl,
    imageHint: PlaceHolderImages[4].imageHint,
    category: 'Data Science'
  },
];

export const enrollments: Enrollment[] = [
  {
    id: 'enroll001',
    courseId: 'course001',
    studentId: 'student1',
    enrolledAt: new Date('2023-01-22T11:00:00Z'),
    isComplete: true,
  },
  {
    id: 'enroll002',
    courseId: 'course003',
    studentId: 'student1',
    enrolledAt: new Date('2023-03-12T15:00:00Z'),
    isComplete: false,
  },
  {
    id: 'enroll003',
    courseId: 'course001',
    studentId: 'student2',
    enrolledAt: new Date('2023-01-25T18:00:00Z'),
    isComplete: false,
  },
  {
    id: 'enroll004',
    courseId: 'course002',
    studentId: 'student2',
    enrolledAt: new Date('2023-02-18T09:00:00Z'),
    isComplete: true,
  },
  {
    id: 'enroll005',
    courseId: 'course004',
    studentId: 'student2',
    enrolledAt: new Date('2023-04-06T10:00:00Z'),
    isComplete: false,
  },
];
