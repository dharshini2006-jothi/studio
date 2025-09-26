import { CourseCard } from '@/components/courses/course-card';
import { CourseFilters } from '@/components/courses/course-filters';
import { courses, users } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default function CoursesPage({ searchParams }: {
    searchParams?: {
        query?: string;
        teacher?: string;
    };
}) {
  const query = searchParams?.query || '';
  const selectedTeacher = searchParams?.teacher || '';
  
  const publishedCourses = courses.filter((course) => course.isPublished);

  const filteredCourses = publishedCourses.filter(course => {
    const teacher = users.find(u => u.uid === course.teacherId);
    const teacherName = teacher?.name || '';
    
    const matchesQuery = query ? course.title.toLowerCase().includes(query.toLowerCase()) || course.description.toLowerCase().includes(query.toLowerCase()) : true;
    const matchesTeacher = selectedTeacher && selectedTeacher !== 'all' ? teacherName === selectedTeacher : true;

    return matchesQuery && matchesTeacher;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="font-headline text-3xl font-bold">Course Catalog</h1>
        <p className="text-muted-foreground">
          Explore our wide range of courses and find your next learning adventure.
        </p>
      </div>
      <CourseFilters />
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const teacher = users.find((user) => user.uid === course.teacherId);
            return <CourseCard key={course.id} course={course} teacher={teacher} />;
          })}
        </div>
      ) : (
        <div className="text-center py-16">
            <h2 className="text-xl font-semibold">No Courses Found</h2>
            <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
