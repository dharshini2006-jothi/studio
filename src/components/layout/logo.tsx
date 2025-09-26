import { BookOpenCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <BookOpenCheck className="h-6 w-6 text-primary" />
      <h1 className="font-headline text-xl font-bold">LearnVerse</h1>
    </div>
  );
}
