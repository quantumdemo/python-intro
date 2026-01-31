/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useCallback, useRef } from 'react';

declare global {
  interface Window {
    loadPyodide: any;
    pyodide: any;
  }
}

export interface RunResult {
  output: string;
  error: string | null;
}

export const usePyodide = () => {
  const [pyodide, setPyodide] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const outputRef = useRef<string[]>([]);

  useEffect(() => {
    const loadScript = async () => {
      if (window.pyodide) {
        setPyodide(window.pyodide);
        setIsLoading(false);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/pyodide.js';
      script.async = true;
      script.onload = async () => {
        try {
          const py = await window.loadPyodide();
          await py.loadPackage([]);
          setPyodide(py);
          setIsLoading(false);
        } catch (_err) {
          setError('Failed to initialize Pyodide');
          setIsLoading(false);
        }
      };
      script.onerror = () => {
        setError('Failed to load Pyodide script');
        setIsLoading(false);
      };
      document.body.appendChild(script);
    };

    loadScript();
  }, []);

  const runCode = useCallback(async (code: string): Promise<RunResult> => {
    if (!pyodide) {
      return { output: '', error: 'Pyodide not loaded' };
    }

    outputRef.current = [];

    // Redirect stdout to capture output
    pyodide.setStdout({
      batched: (text: string) => {
        outputRef.current.push(text);
      },
    });

    // Handle input() using window.prompt
    pyodide.runPython(`
import sys
import builtins

def custom_input(prompt=""):
    from js import window
    return window.prompt(prompt)

builtins.input = custom_input
    `);

    try {
      await pyodide.runPythonAsync(code);
      return {
        output: outputRef.current.join('\n'),
        error: null,
      };
    } catch (err: any) {
      return {
        output: outputRef.current.join('\n'),
        error: err.message,
      };
    }
  }, [pyodide]);

  return { runCode, isLoading, error };
};
