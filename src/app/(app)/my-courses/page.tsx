'use client';
import { useAuth } from '@/lib/auth-context';
import { enrollments, courses } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { GraduationCap, Lock, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function MyCoursesPage() {
    const { user, role } = useAuth();

    if (role !== 'student') {
        return (
            <Card className="max-w-xl mx-auto">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Lock className="h-6 w-6" /> Access Denied
                    </CardTitle>
                    <CardDescription>This page is only available to students.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Please switch to a student account to view your enrolled courses.</p>
                     <Button asChild className="mt-4">
                        <Link href="/dashboard">Return to Dashboard</Link>
                    </Button>
                </CardContent>
            </Card>
        );
    }

    const myEnrollments = user ? enrollments.filter(e => e.studentId === user.uid) : [];
    const myCourses = myEnrollments.map(e => {
        const course = courses.find(c => c.id === e.courseId);
        return { ...course, enrollment: e };
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="font-headline text-3xl font-bold">My Courses</h1>
                <p className="text-muted-foreground">
                    Continue your learning journey. Here are the courses you've enrolled in.
                </p>
            </div>
            {myCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {myCourses.map(course => (
                        course.id && (
                        <Card key={course.id} className="overflow-hidden">
                            <CardHeader className="flex flex-row items-start gap-4 p-4">
                               <div className="relative h-20 w-20 flex-shrink-0">
                                <Image
                                    src={course.imageUrl || ''}
                                    alt={course.title || 'Course'}
                                    fill
                                    className="rounded-md object-cover"
                                />
                               </div>
                               <div className="flex-grow">
                                <CardTitle className="font-headline text-lg mb-1">{course.title}</CardTitle>
                                <CardDescription className="text-xs">Enrolled on: {course.enrollment.enrolledAt.toLocaleDateString()}</CardDescription>
                               </div>
                            </CardHeader>
                            <CardContent className="p-4 pt-0">
                               {course.enrollment.isComplete ? (
                                   <div className="flex items-center gap-2 text-green-600">
                                        <CheckCircle className="h-4 w-4" />
                                        <span className="font-medium text-sm">Completed</span>
                                   </div>
                               ) : (
                                    <div className="space-y-2">
                                        <Progress value={30} className="h-2" />
                                        <p className="text-xs text-muted-foreground">30% complete</p>
                                    </div>
                               )}
                            </CardContent>
                            <CardFooter className="bg-muted/50 p-4">
                                <Button asChild size="sm" className="w-full">
                                    <Link href={`/courses/${course.id}`}>
                                        {course.enrollment.isComplete ? 'Review Course' : 'Continue Learning'}
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                        )
                    ))}
                </div>
            ) : (
                 <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <GraduationCap className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h2 className="text-xl font-semibold mt-4">No Courses Yet</h2>
                    <p className="text-muted-foreground mt-2 mb-4">You haven't enrolled in any courses.</p>
                    <Button asChild>
                        <Link href="/courses">Explore Course Catalog</Link>
                    </Button>
                </div>
            )}
        </div>
    );
}
