import React from 'react';
import { Star } from 'lucide-react';

interface BadgeProps {
  label: string;
  isUnlocked: boolean;
}

export const Badge = ({ label, isUnlocked }: BadgeProps) => {
  return (
    <div className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
      isUnlocked
        ? "bg-yellow-50 border-yellow-200 text-yellow-700 shadow-md scale-105"
        : "bg-zinc-50 border-zinc-100 text-zinc-300 opacity-60"
    }`}>
      <div className={`p-3 rounded-full ${isUnlocked ? "bg-yellow-400 text-white" : "bg-zinc-200 text-zinc-400"}`}>
        <Star size={32} fill={isUnlocked ? "currentColor" : "none"} />
      </div>
      <span className="text-xs font-bold uppercase tracking-wider text-center">{label}</span>
    </div>
  );
};
