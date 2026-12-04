import { useEffect, useState } from 'react';
import { CheckCircle2, Copy, Play, RotateCcw } from 'lucide-react';
import { runPython, type PythonRunResult } from '../utils/pythonRunner';
import { normalizePythonOutput } from '../utils/studyProgress';

interface PythonLabProps {
  initialCode: string;
  expectedOutput?: string;
  explanation?: string;
  title?: string;
  onSuccessMatch?: () => void;
}

export function PythonLab({
  initialCode,
  expectedOutput,
  explanation,
  title = 'Interactive Python Lab',
  onSuccessMatch,
}: PythonLabProps) {
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<PythonRunResult>(() => runPython(initialCode));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCode(initialCode);
    setResult(runPython(initialCode));
  }, [initialCode]);

  const handleRun = () => {
    const res = runPython(code);
    setResult(res);
    if (
      expectedOutput &&
      !res.error &&
      normalizePythonOutput(res.stdout) === normalizePythonOutput(expectedOutput)
    ) {
      onSuccessMatch?.();
    }
  };

  const handleReset = () => {
    setCode(initialCode);
    setResult(runPython(initialCode));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  const matchesExpected =
    expectedOutput !== undefined &&
    result.error === null &&
    normalizePythonOutput(result.stdout) === normalizePythonOutput(expectedOutput);

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 bg-slate-50">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500">Edit the code below and run it live in your browser</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleRun}
            className="min-h-[38px] px-4 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-medium hover:bg-blue-800 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Run Code</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="bg-slate-900 p-4">
          <label className="block text-[11px] font-mono text-slate-400 mb-2" htmlFor={`py-editor-${title}`}>
            Python 3 Editor
          </label>
          <textarea
            id={`py-editor-${title}`}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            rows={8}
            className="w-full bg-transparent text-slate-100 font-mono text-sm leading-relaxed resize-y focus:outline-none"
          />
        </div>

        <div className="p-4 bg-white flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-slate-700">Live Output</span>
              {matchesExpected && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Matches Expected Output</span>
                </span>
              )}
            </div>
            {result.error ? (
              <pre
                data-testid="python-lab-error"
                className="rounded-lg border border-red-200 bg-red-50 p-3 font-mono text-xs text-red-800 whitespace-pre-wrap"
              >
                {result.error}
              </pre>
            ) : (
              <pre
                data-testid="python-lab-output"
                className="rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-900 whitespace-pre-wrap min-h-[84px]"
              >
                {result.stdout || '(No output printed)'}
              </pre>
            )}
          </div>

          {expectedOutput !== undefined && (
            <div className="border-t border-slate-100 pt-3">
              <div className="text-xs font-semibold text-slate-600 mb-1">Expected Output Reference</div>
              <pre className="rounded-md bg-slate-100 px-3 py-2 font-mono text-xs text-slate-800 whitespace-pre-wrap">
                {expectedOutput}
              </pre>
              {explanation && <p className="text-xs text-slate-600 mt-2">{explanation}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
