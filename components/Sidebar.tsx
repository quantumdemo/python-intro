import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, CheckCircle, Circle, Home } from 'lucide-react';
import { lessons } from '@/lib/lessons';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  completedLessons: string[];
}

export const Sidebar = ({ completedLessons }: SidebarProps) => {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-zinc-200 flex flex-col h-screen overflow-y-auto">
      <div className="p-6 border-b border-zinc-200">
        <Link href="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl">
          <BookOpen size={24} />
          <span>Python Lab</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <Link
          href="/"
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-zinc-600 hover:bg-zinc-100 transition-colors",
            pathname === '/' && "bg-blue-50 text-blue-600 font-medium"
          )}
        >
          <Home size={20} />
          <span>Home</span>
        </Link>

        <div className="pt-4 pb-2 px-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
          Lessons
        </div>

        {lessons.map((lesson) => {
          const isCompleted = completedLessons.includes(lesson.id);
          const isActive = pathname === `/lessons/${lesson.id}`;

          return (
            <Link
              key={lesson.id}
              href={`/lessons/${lesson.id}`}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-600 font-medium"
                  : "text-zinc-600 hover:bg-zinc-100"
              )}
            >
              {isCompleted ? (
                <CheckCircle size={20} className="text-green-500" />
              ) : (
                <Circle size={20} className="text-zinc-300" />
              )}
              <span className="truncate">{lesson.title}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-200">
        <div className="text-xs text-zinc-400 text-center">
          &copy; 2025 Python for Students
        </div>
      </div>
    </aside>
  );
};
