'use client';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { courses, users, enrollments } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/lib/auth-context';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, Info, GraduationCap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


export default function CourseDetailPage() {
  const params = useParams();
  const { id } = params;
  const { user, role } = useAuth();
  const { toast } = useToast();

  const course = courses.find((c) => c.id === id);
  const teacher = course ? users.find((u) => u.uid === course.teacherId) : undefined;
  
  const isEnrolled = user ? enrollments.some(e => e.studentId === user.uid && e.courseId === id) : false;
  const enrollment = isEnrolled ? enrollments.find(e => e.studentId === user.uid && e.courseId === id) : undefined;

  if (!course) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-semibold">Course Not Found</h2>
        <p className="text-muted-foreground mt-2">This course does not exist or may have been removed.</p>
      </div>
    );
  }

  const handleEnroll = () => {
    toast({
      title: "Successfully Enrolled!",
      description: `You have been enrolled in "${course.title}".`,
    });
    // In a real app, you would update the enrollments data here.
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('');
  };

  return (
    <div className="max-w-4xl mx-auto">
        <div className="relative h-64 md:h-80 w-full rounded-lg overflow-hidden mb-6">
            <Image
                src={course.imageUrl}
                alt={course.title}
                fill
                className="object-cover"
                data-ai-hint={course.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
             <div className="absolute bottom-6 left-6">
                <Badge variant="secondary" className="mb-2">{course.category}</Badge>
                <h1 className="font-headline text-3xl md:text-4xl font-bold text-white shadow-md">
                    {course.title}
                </h1>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
                <h2 className="font-headline text-2xl font-semibold border-b pb-2">About this course</h2>
                <p className="text-muted-foreground">{course.description}</p>
            </div>
            <div className="space-y-6">
                <div className="border rounded-lg p-4">
                    <h3 className="font-headline text-xl mb-4">Instructor</h3>
                    {teacher && (
                        <div className="flex items-center gap-4">
                            <Avatar>
                                <AvatarImage src={`https://i.pravatar.cc/150?u=${teacher.uid}`} />
                                <AvatarFallback>{getInitials(teacher.name)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{teacher.name}</p>
                                <p className="text-sm text-muted-foreground">{teacher.email}</p>
                            </div>
                        </div>
                    )}
                </div>
                 <div className="border rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold text-primary mb-2">
                        {course.price === 0 ? 'Free' : `$${course.price.toFixed(2)}`}
                    </p>
                    {role === 'student' && (
                        isEnrolled ? (
                             enrollment?.isComplete ? (
                                <Alert className="text-left bg-green-50 border-green-200">
                                    <CheckCircle className="h-4 w-4 text-green-600"/>
                                    <AlertTitle className="text-green-800">Completed!</AlertTitle>
                                    <AlertDescription className="text-green-700">
                                        You have successfully completed this course.
                                    </AlertDescription>
                                </Alert>
                            ) : (
                                <Alert className="text-left">
                                    <GraduationCap className="h-4 w-4"/>
                                    <AlertTitle>You are enrolled</AlertTitle>
                                    <AlertDescription>
                                        You can find this course in your "My Courses" section.
                                    </AlertDescription>
                                </Alert>
                            )
                        ) : (
                            <Button size="lg" className="w-full" onClick={handleEnroll}>
                                Enroll Now
                            </Button>
                        )
                    )}
                    {role !== 'student' && (
                        <Alert variant="default" className="text-left">
                            <Info className="h-4 w-4" />
                            <AlertTitle>Enrollment is for students</AlertTitle>
                            <AlertDescription>
                               Log in as a student to enroll in this course.
                            </AlertDescription>
                        </Alert>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
}
