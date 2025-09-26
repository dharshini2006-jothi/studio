'use client';
import { PersonalizedLearningPath } from '@/components/learning-paths/personalized-learning-path';
import { useAuth } from '@/lib/auth-context';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, role } = useAuth();
  
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold">Welcome back, {user?.name.split(' ')[0]}!</h1>
      
      {role === 'student' && <PersonalizedLearningPath />}

      {role === 'teacher' && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Teacher Dashboard</CardTitle>
            <CardDescription>Manage your courses and view student progress.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="flex gap-4">
               <Button asChild>
                  <Link href="/teacher/courses">View My Creations</Link>
               </Button>
               <Button asChild variant="outline">
                  <Link href="/teacher/create-course">Create New Course</Link>
               </Button>
             </div>
          </CardContent>
        </Card>
      )}

      {role === 'admin' && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Administrator Dashboard</CardTitle>
            <CardDescription>Manage users, courses, and platform settings.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/admin/users">Manage Users</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
