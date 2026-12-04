import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import type { DiagramConfig, FlowchartNode } from '../types/syllabus';

interface DiagramVisualizerProps {
  diagram: DiagramConfig;
}

function FlowchartNodeShape({
  node,
  isActive,
}: {
  node: FlowchartNode;
  isActive: boolean;
}) {
  const fill = isActive ? '#1D4ED8' : '#FFFFFF';
  const stroke = isActive ? '#1E40AF' : '#94A3B8';
  const textFill = isActive ? '#FFFFFF' : '#0F172A';
  const w = 152;
  const h = 44;
  const x = node.x - w / 2;
  const y = node.y - h / 2;

  if (node.shape === 'oval') {
    return (
      <g>
        <rect
          x={x + 12}
          y={y}
          width={w - 24}
          height={h}
          rx={h / 2}
          fill={fill}
          stroke={stroke}
          strokeWidth={isActive ? 2.5 : 1.5}
        />
        <text
          x={node.x}
          y={node.y + 4}
          textAnchor="middle"
          fill={textFill}
          fontSize="12.5"
          fontWeight={isActive ? '600' : '500'}
        >
          {node.label}
        </text>
      </g>
    );
  }

  if (node.shape === 'parallelogram') {
    const skew = 14;
    const pts = `${x + skew},${y} ${x + w},${y} ${x + w - skew},${y + h} ${x},${y + h}`;
    return (
      <g>
        <polygon
          points={pts}
          fill={fill}
          stroke={stroke}
          strokeWidth={isActive ? 2.5 : 1.5}
        />
        <text
          x={node.x}
          y={node.y + 4}
          textAnchor="middle"
          fill={textFill}
          fontSize="12"
          fontWeight={isActive ? '600' : '500'}
        >
          {node.label}
        </text>
      </g>
    );
  }

  if (node.shape === 'diamond') {
    const hw = 78;
    const hh = 29;
    const pts = `${node.x},${node.y - hh} ${node.x + hw},${node.y} ${node.x},${node.y + hh} ${node.x - hw},${node.y}`;
    return (
      <g>
        <polygon
          points={pts}
          fill={isActive ? '#1D4ED8' : '#EFF6FF'}
          stroke={isActive ? '#1E3A8A' : '#3B82F6'}
          strokeWidth={isActive ? 2.5 : 1.5}
        />
        <text
          x={node.x}
          y={node.y + 4}
          textAnchor="middle"
          fill={isActive ? '#FFFFFF' : '#1E3A8A'}
          fontSize="12"
          fontWeight="600"
        >
          {node.label}
        </text>
      </g>
    );
  }

  // rectangle
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={6}
        fill={fill}
        stroke={stroke}
        strokeWidth={isActive ? 2.5 : 1.5}
      />
      <text
        x={node.x}
        y={node.y + 4}
        textAnchor="middle"
        fill={textFill}
        fontSize="12"
        fontWeight={isActive ? '600' : '500'}
      >
        {node.label}
      </text>
    </g>
  );
}

function FlowchartView({ diagram }: { diagram: Extract<DiagramConfig, { kind: 'flowchart' }> }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [diagram.title]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= diagram.steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(id);
  }, [playing, diagram.steps.length]);

  const currentStep = diagram.steps[stepIdx] ?? diagram.steps[0];
  const nodeMap = new Map(diagram.nodes.map((n) => [n.id, n]));
  const varEntries = Object.entries(currentStep?.vars ?? {});

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{diagram.title}</h3>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            Step {stepIdx + 1} of {diagram.steps.length} · Click Step Forward or Play to trace execution
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Step Back"
            disabled={stepIdx === 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
            className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 inline" /> Back
          </button>
          <button
            type="button"
            aria-label={playing ? 'Pause simulation' : 'Play simulation'}
            onClick={() => setPlaying((p) => !p)}
            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-medium hover:bg-blue-800 cursor-pointer inline-flex items-center gap-1.5"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            aria-label="Step Forward"
            disabled={stepIdx >= diagram.steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(diagram.steps.length - 1, s + 1));
            }}
            className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            Step Forward <ChevronRight className="w-4 h-4 inline" />
          </button>
          <button
            type="button"
            aria-label="Reset diagram"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            className="min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-slate-50 p-3 flex items-center justify-center">
          <svg
            viewBox="0 0 600 380"
            className="w-full max-w-[540px] max-h-[310px] h-auto"
            role="img"
            aria-label={diagram.title}
          >
            <defs>
              <marker
                id="flow-arrow"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
              </marker>
            </defs>
            {diagram.edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;
              const midX = (from.x + to.x) / 2;
              const midY = (from.y + to.y) / 2;
              const dy = to.y > from.y ? 23 : to.y < from.y ? -23 : 0;
              const dx = to.x > from.x ? 74 : to.x < from.x ? -74 : 0;
              const x1 = from.x + (Math.abs(to.x - from.x) > 80 && Math.abs(to.y - from.y) < 30 ? dx : 0);
              const y1 = from.y + (Math.abs(to.y - from.y) >= 30 ? dy : 0);
              const x2 = to.x - (Math.abs(to.x - from.x) > 80 && Math.abs(to.y - from.y) < 30 ? dx : 0);
              const y2 = to.y - (Math.abs(to.y - from.y) >= 30 ? dy : 0);

              // Loopback curve if going upwards
              const isLoopBack = to.y < from.y;
              return (
                <g key={idx}>
                  {isLoopBack ? (
                    <path
                      d={`M ${from.x - 76} ${from.y} Q 45 ${midY} ${to.x - 78} ${to.y}`}
                      fill="none"
                      stroke="#64748B"
                      strokeWidth="1.6"
                      markerEnd="url(#flow-arrow)"
                    />
                  ) : (
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#64748B"
                      strokeWidth="1.6"
                      markerEnd="url(#flow-arrow)"
                    />
                  )}
                  {edge.label && (
                    <text
                      x={isLoopBack ? 58 : midX + 8}
                      y={midY}
                      fill="#475569"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}
            {diagram.nodes.map((node) => (
              <FlowchartNodeShape
                key={node.id}
                node={node}
                isActive={currentStep?.nodeId === node.id}
              />
            ))}
          </svg>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-blue-700">Active Step Explanation</div>
            <p className="mt-1.5 text-sm text-slate-800 leading-relaxed" data-testid="flowchart-step-note">
              {currentStep?.explanation}
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-700 mb-2">Live State Snapshot</div>
            {varEntries.length === 0 ? (
              <p className="text-xs text-slate-500">No variables assigned at this step yet.</p>
            ) : (
              <div className="border border-slate-200 rounded-lg divide-y divide-slate-100">
                {varEntries.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between px-3 py-1.5 text-xs">
                    <span className="font-mono font-medium text-slate-700">{k}</span>
                    <span className="font-mono text-blue-700 tabular-nums">{v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="text-xs text-slate-500 border-t border-slate-100 pt-2.5">
            Oval = Start/Stop · Parallelogram = I/O · Rectangle = Process · Diamond = Decision
          </div>
        </div>
      </div>
    </div>
  );
}

function MemoryView({ diagram }: { diagram: Extract<DiagramConfig, { kind: 'memory' }> }) {
  const [stageIdx, setStageIdx] = useState(0);
  useEffect(() => { setStageIdx(0); }, [diagram.title]);
  const stage = diagram.stages[stageIdx] ?? diagram.stages[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-900">{diagram.title}</h3>
        <div className="flex flex-wrap gap-1.5">
          {diagram.stages.map((st, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                stageIdx === idx
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Stage {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-4">
        <div>
          <div className="font-mono text-xs font-semibold text-blue-700">{stage.label}</div>
          <p className="text-sm text-slate-700 mt-1">{stage.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-500">Variable Names (References)</div>
            {stage.pointers.map((ptr) => {
              const target = stage.objects.find((o) => o.id === ptr.targetId);
              return (
                <div
                  key={ptr.name}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2.5"
                >
                  <span className="font-mono text-sm font-semibold text-slate-900">{ptr.name}</span>
                  <span className="text-xs font-mono text-blue-700">
                    ──▶ {target ? target.value : ptr.targetId}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-500">Memory Objects</div>
            {stage.objects.map((obj) => (
              <div
                key={obj.id}
                className={`rounded-lg border px-4 py-3 ${
                  obj.highlight
                    ? 'border-blue-600 bg-blue-50/70'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono">{obj.type}</span>
                  <span className="font-mono">id: {obj.id}</span>
                </div>
                <div className="mt-1 font-mono text-sm font-semibold text-slate-900">{obj.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SliceView({ diagram }: { diagram: Extract<DiagramConfig, { kind: 'slice' }> }) {
  const [start, setStart] = useState(diagram.defaultStart);
  const [stop, setStop] = useState(diagram.defaultStop);
  const [step, setStep] = useState(diagram.defaultStep);

  useEffect(() => {
    setStart(diagram.defaultStart);
    setStop(diagram.defaultStop);
    setStep(diagram.defaultStep);
  }, [diagram.title, diagram.defaultStart, diagram.defaultStop, diagram.defaultStep]);

  const len = diagram.items.length;
  const selectedIndices: number[] = [];
  if (step > 0) {
    for (let i = Math.max(0, start); i < Math.min(len, stop); i += step) {
      selectedIndices.push(i);
    }
  } else if (step < 0) {
    for (let i = len - 1; i >= 0; i += step) {
      selectedIndices.push(i);
    }
  }

  const slicedValues = selectedIndices.map((idx) => diagram.items[idx]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{diagram.title}</h3>
          <p className="text-xs text-slate-500 font-mono mt-0.5">{diagram.label}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => { setStart(1); setStop(Math.min(4, len)); setStep(1); }}
            className="min-h-[34px] px-2.5 py-1 rounded-md border border-slate-200 bg-white text-xs font-mono text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            [1:{Math.min(4, len)}]
          </button>
          <button
            type="button"
            onClick={() => { setStart(0); setStop(len); setStep(2); }}
            className="min-h-[34px] px-2.5 py-1 rounded-md border border-slate-200 bg-white text-xs font-mono text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            [::2]
          </button>
          <button
            type="button"
            onClick={() => { setStart(0); setStop(len); setStep(-1); }}
            className="min-h-[34px] px-2.5 py-1 rounded-md border border-slate-200 bg-white text-xs font-mono text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            [::-1]
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-4 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {diagram.items.map((item, idx) => {
            const active = selectedIndices.includes(idx);
            return (
              <div key={idx} className="flex flex-col items-center gap-1 min-w-[54px]">
                <span className="text-[11px] font-mono text-slate-500 tabular-nums">{idx}</span>
                <div
                  className={`w-13 h-12 rounded-lg border flex items-center justify-center font-mono text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-blue-700 border-blue-800 text-white'
                      : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  {item}
                </div>
                <span className="text-[11px] font-mono text-slate-400 tabular-nums">{idx - len}</span>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200">
          <label className="text-xs text-slate-700 font-medium flex flex-col gap-1">
            <span>Start: {start}</span>
            <input
              type="range"
              min={0}
              max={len - 1}
              value={start}
              disabled={step < 0}
              onChange={(e) => setStart(Number(e.target.value))}
              className="accent-blue-700"
            />
          </label>
          <label className="text-xs text-slate-700 font-medium flex flex-col gap-1">
            <span>Stop (excluded): {stop}</span>
            <input
              type="range"
              min={1}
              max={len}
              value={stop}
              disabled={step < 0}
              onChange={(e) => setStop(Number(e.target.value))}
              className="accent-blue-700"
            />
          </label>
          <label className="text-xs text-slate-700 font-medium flex flex-col gap-1">
            <span>Step: {step}</span>
            <select
              value={step}
              onChange={(e) => setStep(Number(e.target.value))}
              className="min-h-[36px] rounded-md border border-slate-200 bg-white px-2 text-xs font-mono"
            >
              <option value={1}>1 (Forward)</option>
              <option value={2}>2 (Every 2nd)</option>
              <option value={-1}>-1 (Reverse [::-1])</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white border border-slate-200 px-3.5 py-2.5 text-xs">
          <span className="font-mono text-slate-600">
            Result {step < 0 ? '[::-1]' : `[${start}:${stop}:${step}]`}:{' '}
            <strong className="text-blue-700">
              {diagram.isMutable ? `[${slicedValues.join(', ')}]` : `"${slicedValues.join('')}"`}
            </strong>
          </span>
          <span className="text-slate-500">
            {diagram.isMutable ? 'Mutable (elements editable in place)' : 'Immutable (s[0] = "X" raises TypeError)'}
          </span>
        </div>
      </div>
    </div>
  );
}

function StackView({ diagram }: { diagram: Extract<DiagramConfig, { kind: 'stack' }> }) {
  const [stepIdx, setStepIdx] = useState(0);
  useEffect(() => { setStepIdx(0); }, [diagram.title]);
  const step = diagram.steps[stepIdx] ?? diagram.steps[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-900">{diagram.title}</h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            Back
          </button>
          <span className="text-xs text-slate-500 tabular-nums">
            Step {stepIdx + 1} / {diagram.steps.length}
          </span>
          <button
            type="button"
            disabled={stepIdx >= diagram.steps.length - 1}
            onClick={() => setStepIdx((s) => Math.min(diagram.steps.length - 1, s + 1))}
            className="min-h-[36px] px-3 py-1 rounded-lg bg-blue-700 text-white text-xs font-medium disabled:opacity-40 cursor-pointer"
          >
            Next Step
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <div>
          <div className="text-sm font-semibold text-slate-900">{step.stepTitle}</div>
          <p className="text-xs text-slate-600 mt-0.5">{step.description}</p>
        </div>
        <div className="space-y-2">
          {step.stack.map((frame, i) => (
            <div
              key={i}
              className={`rounded-lg border px-4 py-3 flex flex-wrap items-center justify-between gap-2 ${
                frame.status === 'active'
                  ? 'border-blue-600 bg-blue-50/70'
                  : frame.status === 'returning'
                  ? 'border-emerald-600 bg-emerald-50/70'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div>
                <div className="font-mono text-sm font-semibold text-slate-900">{frame.fn}</div>
                <div className="font-mono text-xs text-slate-600 mt-0.5">{frame.locals}</div>
              </div>
              <div className="text-xs font-medium">
                {frame.status === 'active' && <span className="text-blue-700">Active Frame</span>}
                {frame.status === 'waiting' && <span className="text-slate-500">Waiting on Stack</span>}
                {frame.status === 'returning' && (
                  <span className="text-emerald-700">
                    Returning {frame.returnVal ? `(${frame.returnVal})` : ''}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PipelineView({ diagram }: { diagram: Extract<DiagramConfig, { kind: 'pipeline' }> }) {
  const [activeIdx, setActiveIdx] = useState(0);
  useEffect(() => { setActiveIdx(0); }, [diagram.title]);

  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold text-slate-900">{diagram.title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {diagram.stages.map((st, idx) => {
          const isActive = activeIdx === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                isActive
                  ? 'border-blue-700 bg-blue-50/50'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="text-xs font-semibold text-blue-700">{st.heading}</div>
              <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">{st.detail}</p>
              {st.code && (
                <pre className="mt-2.5 rounded-md bg-slate-900 text-slate-100 px-2.5 py-1.5 text-[11px] font-mono overflow-x-auto">
                  {st.code}
                </pre>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function DiagramVisualizer({ diagram }: DiagramVisualizerProps) {
  switch (diagram.kind) {
    case 'flowchart':
      return <FlowchartView diagram={diagram} />;
    case 'memory':
      return <MemoryView diagram={diagram} />;
    case 'slice':
      return <SliceView diagram={diagram} />;
    case 'stack':
      return <StackView diagram={diagram} />;
    case 'pipeline':
      return <PipelineView diagram={diagram} />;
  }
}
