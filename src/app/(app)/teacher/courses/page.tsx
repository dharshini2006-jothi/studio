'use client';
import { useAuth } from '@/lib/auth-context';
import { courses } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Lock, PlusCircle, Eye, EyeOff } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function TeacherCoursesPage() {
    const { user, role } = useAuth();

    if (role !== 'teacher') {
        return (
            <Card className="max-w-xl mx-auto">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Lock className="h-6 w-6" /> Access Denied
                    </CardTitle>
                    <CardDescription>This page is only available to teachers.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Please switch to a teacher account to manage your courses.</p>
                     <Button asChild className="mt-4">
                        <Link href="/dashboard">Return to Dashboard</Link>
                    </Button>
                </CardContent>
            </Card>
        );
    }
    
    const teacherCourses = user ? courses.filter(c => c.teacherId === user.uid) : [];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                    <h1 className="font-headline text-3xl font-bold">My Creations</h1>
                    <p className="text-muted-foreground">
                        Manage your courses and view their status.
                    </p>
                </div>
                <Button asChild>
                    <Link href="/teacher/create-course"><PlusCircle className="mr-2 h-4 w-4"/> Create New Course</Link>
                </Button>
            </div>
            
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Created At</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {teacherCourses.length > 0 ? teacherCourses.map(course => (
                                <TableRow key={course.id}>
                                    <TableCell className="font-medium">{course.title}</TableCell>
                                    <TableCell>{course.price === 0 ? 'Free' : `$${course.price}`}</TableCell>
                                    <TableCell>
                                        <Badge variant={course.isPublished ? 'default' : 'secondary'} className={course.isPublished ? 'bg-green-100 text-green-800' : ''}>
                                            {course.isPublished ? <><Eye className="mr-2 h-3 w-3"/>Published</> : <><EyeOff className="mr-2 h-3 w-3"/>Draft</>}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{course.createdAt.toLocaleDateString()}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" asChild>
                                            <Link href={`/courses/${course.id}`}>View</Link>
                                        </Button>
                                        <Button variant="ghost" size="sm">Edit</Button>
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center h-24">
                                        You haven't created any courses yet.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
