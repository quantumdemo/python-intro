import React from 'react';
import { Terminal, XCircle } from 'lucide-react';

interface ConsoleProps {
  output: string;
  error: string | null;
}

export const Console = ({ output, error }: ConsoleProps) => {
  return (
    <div className="h-48 bg-zinc-900 rounded-xl overflow-hidden shadow-lg flex flex-col">
      <div className="bg-zinc-800 px-4 py-2 flex items-center gap-2 border-b border-zinc-700">
        <Terminal size={16} className="text-zinc-400" />
        <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Console Output</span>
      </div>
      <div className="flex-1 p-4 overflow-y-auto font-mono text-sm leading-relaxed">
        {error ? (
          <div className="text-red-400 flex items-start gap-2">
            <XCircle size={16} className="mt-0.5 flex-shrink-0" />
            <pre className="whitespace-pre-wrap">{error}</pre>
          </div>
        ) : output ? (
          <div className="text-green-400">
            <pre className="whitespace-pre-wrap">{output}</pre>
          </div>
        ) : (
          <span className="text-zinc-500 italic">Run your code to see the output here...</span>
        )}
      </div>
    </div>
  );
};
