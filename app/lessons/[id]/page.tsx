"use client";

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { lessons } from '@/lib/lessons';
import { Sidebar } from '@/components/Sidebar';
import { LessonView } from '@/components/LessonView';
import { useProgress } from '@/hooks/useProgress';

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const { completedLessons, completeLesson } = useProgress();

  const lessonId = params.id as string;
  const lessonIndex = lessons.findIndex((l) => l.id === lessonId);
  const lesson = lessons[lessonIndex];

  if (!lesson) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Lesson not found</h1>
          <button
            onClick={() => router.push('/')}
            className="text-blue-600 hover:underline"
          >
            Go back home
          </button>
        </div>
      </div>
    );
  }

  const nextLesson = lessons[lessonIndex + 1];

  const handleNext = () => {
    if (nextLesson) {
      router.push(`/lessons/${nextLesson.id}`);
    } else {
      router.push('/');
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar completedLessons={completedLessons} />
      <main className="flex-1 overflow-hidden">
        <LessonView
          lesson={lesson}
          onComplete={completeLesson}
          isCompleted={completedLessons.includes(lesson.id)}
          onNext={nextLesson ? handleNext : undefined}
        />
      </main>
    </div>
  );
}
