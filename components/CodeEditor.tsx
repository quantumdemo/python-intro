import React from 'react';
import Editor from '@monaco-editor/react';

interface CodeEditorProps {
  code: string;
  onChange: (value: string | undefined) => void;
  isLoading?: boolean;
}

export const CodeEditor = ({ code, onChange, isLoading }: CodeEditorProps) => {
  return (
    <div className="flex-1 min-h-[400px] border border-zinc-200 rounded-xl overflow-hidden shadow-sm bg-white">
      <div className="bg-zinc-50 border-b border-zinc-200 px-4 py-2 flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-600">Python Editor</span>
        {isLoading && (
          <span className="text-xs text-blue-500 animate-pulse font-medium">Loading Pyodide...</span>
        )}
      </div>
      <Editor
        height="100%"
        defaultLanguage="python"
        value={code}
        onChange={onChange}
        theme="vs-light"
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          lineNumbers: 'on',
          roundedSelection: true,
          padding: { top: 16, bottom: 16 },
        }}
      />
    </div>
  );
};
