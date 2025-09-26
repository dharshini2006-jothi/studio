export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  uid: string;
  email: string;
  role: UserRole;
  name: string;
  createdAt: Date;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  teacherId: string;
  price: number;
  isPublished: boolean;
  createdAt: Date;
  imageUrl: string;
  imageHint: string;
  category: string;
}

export interface Enrollment {
  id: string;
  courseId: string;
  studentId: string;
  enrolledAt: Date;
  isComplete: boolean;
}
