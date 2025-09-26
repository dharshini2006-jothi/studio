'use client';
import { CreateCourseForm } from '@/components/courses/create-course-form';
import { useAuth } from '@/lib/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function CreateCoursePage() {
    const { role } = useAuth();
    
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
                    <p>Please switch to a teacher account to create courses.</p>
                     <Button asChild className="mt-4">
                        <Link href="/dashboard">Return to Dashboard</Link>
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <div>
            <CreateCourseForm />
        </div>
    );
}
