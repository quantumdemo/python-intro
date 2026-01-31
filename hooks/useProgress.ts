import { useState, useEffect } from 'react';

export const useProgress = () => {
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('python-progress');
    if (saved) {
      try {
        setCompletedLessons(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse progress', e);
      }
    }
    setIsLoaded(true);
  }, []);

  const completeLesson = (lessonId: string) => {
    setCompletedLessons((prev) => {
      if (prev.includes(lessonId)) return prev;
      const next = [...prev, lessonId];
      localStorage.setItem('python-progress', JSON.stringify(next));
      return next;
    });
  };

  const resetProgress = () => {
    setCompletedLessons([]);
    localStorage.removeItem('python-progress');
  };

  return { completedLessons, completeLesson, resetProgress, isLoaded };
};
