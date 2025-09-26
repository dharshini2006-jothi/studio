'use client';

import React, { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/lib/auth-context';
import { getPersonalizedPathAction } from '@/lib/actions';
import { PersonalizedLearningPathOutput } from '@/ai/flows/personalized-learning-paths';
import { enrollments, courses } from '@/lib/data';
import { Rocket, Sparkles, Loader2, Lightbulb } from 'lucide-react';
import { Course } from '@/lib/types';

export function PersonalizedLearningPath() {
  const { user } = useAuth();
  const [isPending, startTransition] = useTransition();
  const [path, setPath] = useState<PersonalizedLearningPathOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePath = () => {
    if (!user) return;

    startTransition(async () => {
      setError(null);
      setPath(null);

      const userEnrollments = enrollments
        .filter((e) => e.studentId === user.uid)
        .map((e) => e.courseId);
      
      const result = await getPersonalizedPathAction({
        studentId: user.uid,
        enrollmentHistory: userEnrollments,
        studentRole: 'university', // Assuming university, could be dynamic
      });

      if ('error' in result && result.error) {
        setError(result.error);
      } else {
        setPath(result as PersonalizedLearningPathOutput);
      }
    });
  };

  const recommendedCourses: Course[] = path ? courses.filter(course => path.learningPath.includes(course.id)) : [];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
            <Lightbulb className="text-accent h-6 w-6" />
            <CardTitle className="font-headline">Your Personalized Learning Path</CardTitle>
        </div>
        <CardDescription>
          Let our AI suggest the next steps in your learning journey based on your progress.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isPending && (
          <div className="flex items-center justify-center h-40">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">Generating your path...</p>
          </div>
        )}
        {error && <p className="text-destructive">{error}</p>}
        {path && (
          <div className="space-y-4">
             <div>
              <h3 className="font-semibold text-lg mb-2">AI-Generated Suggestion</h3>
              <p className="text-sm text-muted-foreground italic bg-muted p-3 rounded-md">"{path.reasoning}"</p>
            </div>
            <div>
                <h3 className="font-semibold text-lg mb-2">Recommended Courses</h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {recommendedCourses.map(course => (
                        <div key={course.id} className="border p-4 rounded-lg bg-card hover:shadow-md transition-shadow">
                            <h4 className="font-bold">{course.title}</h4>
                            <p className="text-xs text-muted-foreground">{course.category}</p>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGeneratePath} disabled={isPending || !user}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate My Path
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
