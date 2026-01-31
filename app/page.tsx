"use client";

import Link from 'next/link';
import { BookOpen, Rocket, Terminal, Star, ArrowRight } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';
import { ProgressBar } from '@/components/ProgressBar';
import { Badge } from '@/components/Badge';
import { lessons } from '@/lib/lessons';

export default function Home() {
  const { completedLessons } = useProgress();

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      {/* Hero Section */}
      <header className="bg-white border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-24 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-bold text-sm mb-6">
              <Rocket size={18} />
              <span>Future Coder&apos;s Playground</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-zinc-900 leading-tight mb-6">
              Learn Python the <span className="text-blue-600">Fun Way!</span>
            </h1>
            <p className="text-xl text-zinc-600 mb-10 max-w-lg mx-auto md:mx-0">
                Interactive lessons designed for secondary school students. Start coding in seconds&mdash;no installation required!
            </p>
            <Link
              href="/lessons/print"
              className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 px-10 rounded-2xl text-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Start Learning Now
              <ArrowRight size={24} />
            </Link>
          </div>
          <div className="w-full max-w-md bg-zinc-900 rounded-3xl p-8 shadow-2xl rotate-3 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="font-mono text-sm space-y-2">
              <p className="text-zinc-500"># Welcome to Python</p>
              <p className="text-pink-400">name = <span className="text-yellow-200">&quot;Future Dev&quot;</span></p>
              <p className="text-blue-400">print(<span className="text-yellow-200">{'f"Hello {name}!"'}</span>)</p>
              <p className="text-zinc-500 mt-4"># Output:</p>
              <p className="text-green-400">Hello Future Dev!</p>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Section */}
      <main className="flex-1 max-w-6xl mx-auto px-6 py-16 w-full">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Progress Card */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-zinc-200 shadow-sm">
            <h2 className="text-2xl font-bold text-zinc-900 mb-8 flex items-center gap-2">
              <Star className="text-yellow-400 fill-yellow-400" />
              Your Learning Journey
            </h2>
            <ProgressBar current={completedLessons.length} total={lessons.length} />

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Badge label="Beginner" isUnlocked={completedLessons.length >= 1} />
              <Badge label="Intermediate" isUnlocked={completedLessons.length >= 4} />
              <Badge label="Advanced" isUnlocked={completedLessons.length >= 7} />
              <Badge label="Master" isUnlocked={completedLessons.length === lessons.length} />
            </div>
          </div>

          {/* Quick Start Card */}
          <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-xl flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-4">Quick Start</h2>
              <p className="text-blue-100 mb-6">
                Pick up where you left off or start from the beginning.
              </p>
            </div>
            <div className="space-y-3">
              {lessons.slice(0, 3).map((lesson) => (
                <Link
                  key={lesson.id}
                  href={`/lessons/${lesson.id}`}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/10"
                >
                  <span className="font-bold">{lesson.title}</span>
                  <ArrowRight size={18} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section className="mt-24 grid sm:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Terminal size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Live Coding</h3>
            <p className="text-zinc-500">Practice with a real-time Python runner in your browser.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <BookOpen size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Guided Lessons</h3>
            <p className="text-zinc-500">Step-by-step curriculum designed for secondary students.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Star size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Instant Feedback</h3>
            <p className="text-zinc-500">Receive immediate results and guidance on your code.</p>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-zinc-200 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center text-zinc-400 font-medium">
          &copy; 2025 Python for Students. Created by Afeez Alimi.
        </div>
      </footer>
    </div>
  );
}
