import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Course, User } from '@/lib/types';
import { ArrowRight } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  teacher: User | undefined;
}

export function CourseCard({ course, teacher }: CourseCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={course.imageUrl}
            alt={course.title}
            fill
            className="object-cover"
            data-ai-hint={course.imageHint}
          />
        </div>
        <div className="p-6 pb-2">
            <Badge variant="outline" className="mb-2">{course.category}</Badge>
            <CardTitle className="font-headline text-xl leading-tight">
                <Link href={`/courses/${course.id}`} className="hover:text-primary transition-colors">
                    {course.title}
                </Link>
            </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-2">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {course.description}
        </p>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-6 pt-0">
        <div className='flex flex-col'>
            <p className="text-sm font-semibold">{teacher?.name || 'Unknown Teacher'}</p>
            <p className="text-lg font-bold text-primary">
            {course.price === 0 ? 'Free' : `$${course.price.toFixed(2)}`}
            </p>
        </div>
        <Button asChild size="sm" variant="ghost">
           <Link href={`/courses/${course.id}`}>
            View Course <ArrowRight className="ml-2 h-4 w-4"/>
           </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
