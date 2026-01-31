import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, CheckCircle, ArrowRight, Share2 } from 'lucide-react';
import { Lesson } from '@/lib/lessons';
import { CodeEditor } from './CodeEditor';
import { Console } from './Console';
import { usePyodide } from '@/hooks/usePyodide';
import { validators } from '@/lib/validation';

interface LessonViewProps {
  lesson: Lesson;
  onComplete: (lessonId: string) => void;
  isCompleted: boolean;
  onNext?: () => void;
}

export const LessonView = ({ lesson, onComplete, isCompleted, onNext }: LessonViewProps) => {
  const [code, setCode] = useState(lesson.initialCode);
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const { runCode, isLoading } = usePyodide();

  // Reset state when lesson changes
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedCode = params.get('code');
    if (sharedCode) {
      try {
        setCode(decodeURIComponent(escape(atob(sharedCode))));
      } catch {
        setCode(lesson.initialCode);
      }
    } else {
      setCode(lesson.initialCode);
    }
    setOutput('');
    setError(null);
    setIsSuccess(false);
  }, [lesson]);

  const handleRun = async () => {
    setOutput('Running...');
    setError(null);

    const result = await runCode(code);
    setOutput(result.output);
    setError(result.error);

    // Simple validation for now - will be replaced by better logic in next step
    if (!result.error && result.output.length > 0) {
      // For now, if it runs without error, we consider it a good try
      // Specific validation will be added later
    }
  };

  const handleReset = () => {
    setCode(lesson.initialCode);
    setOutput('');
    setError(null);
  };

  const handleShare = () => {
    const encoded = btoa(unescape(encodeURIComponent(code)));
    const url = `${window.location.origin}${window.location.pathname}?code=${encoded}`;
    navigator.clipboard.writeText(url);
    alert('Shareable link copied to clipboard!');
  };

  const checkExercise = () => {
    const validator = validators[lesson.exercise.validationId];
    if (validator) {
      const result = validator(code, output);
      if (result.success) {
        onComplete(lesson.id);
        setIsSuccess(true);
        alert(result.message);
      } else {
        alert(result.message);
      }
    } else {
      // Fallback
      onComplete(lesson.id);
      setIsSuccess(true);
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-50">
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Instructions */}
        <div className="w-1/3 p-8 overflow-y-auto bg-white border-r border-zinc-200">
          <div className="mb-6">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Lesson</span>
            <h1 className="text-3xl font-extrabold text-zinc-900 mt-1">{lesson.title}</h1>
          </div>

          <div className="prose prose-zinc max-w-none text-zinc-600 leading-relaxed mb-8">
            {lesson.content.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
            <h3 className="flex items-center gap-2 text-blue-800 font-bold mb-3 text-lg">
              <CheckCircle size={20} />
              Practice Exercise
            </h3>
            <p className="text-blue-700 mb-6 font-medium">
              {lesson.exercise.instruction}
            </p>
            <button
              onClick={checkExercise}
              disabled={isCompleted && isSuccess}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md hover:shadow-lg disabled:bg-zinc-300 disabled:shadow-none"
            >
              {isCompleted ? "Completed!" : "Check Answer"}
            </button>
          </div>
        </div>

        {/* Right Side: Editor and Console */}
        <div className="flex-1 flex flex-col p-8 gap-6 overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={handleRun}
                disabled={isLoading}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-xl transition-all shadow-sm hover:shadow-md disabled:opacity-50"
              >
                <Play size={18} fill="currentColor" />
                Run Code
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 bg-white border border-zinc-200 hover:bg-zinc-50 text-zinc-600 font-bold py-2 px-4 rounded-xl transition-all shadow-sm"
              >
                <RotateCcw size={18} />
                Reset
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 bg-white border border-zinc-200 hover:bg-zinc-50 text-zinc-600 font-bold py-2 px-4 rounded-xl transition-all shadow-sm"
              >
                <Share2 size={18} />
                Share
              </button>
            </div>

            {onNext && isCompleted && (
              <button
                onClick={onNext}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-xl transition-all shadow-md"
              >
                Next Lesson
                <ArrowRight size={18} />
              </button>
            )}
          </div>

          <div className="flex-1 flex flex-col gap-6 overflow-hidden">
            <CodeEditor code={code} onChange={(v) => setCode(v || '')} isLoading={isLoading} />
            <Console output={output} error={error} />
          </div>
        </div>
      </div>
    </div>
  );
};
