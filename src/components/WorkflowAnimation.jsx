import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCw } from 'lucide-react';
import { WORKFLOW_PIPELINES } from '../data/portfolioData';

export default function WorkflowAnimation() {
  const [pipelineId, setPipelineId] = useState(WORKFLOW_PIPELINES[0].id);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const activePipeline =
    WORKFLOW_PIPELINES.find((p) => p.id === pipelineId) || WORKFLOW_PIPELINES[0];
  const stages = activePipeline.stages;

  useEffect(() => {
    if (!isPlaying) return undefined;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPlaying, stages.length]);

  const activeStage = stages[activeIndex] || stages[0];

  const handleSelectPipeline = (id) => {
    setPipelineId(id);
    setActiveIndex(0);
  };

  const handleSelectStage = (index) => {
    setActiveIndex(index);
    setIsPlaying(false);
  };

  const handleStepNext = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev + 1) % stages.length);
  };

  return (
    <section
      id="workflow"
      tabIndex={-1}
      aria-labelledby="workflow-heading"
      className="border-b border-[#e5e5e5] bg-white/80 py-16 backdrop-blur-[2px] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-neutral-500">
              04 / INTERACTIVE FLOW DIAGRAM
            </p>
            <h2
              id="workflow-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#0a0a0a] sm:text-4xl"
            >
              /HOW THE APPS WORK
            </h2>
            <p className="mt-2 max-w-xl text-sm text-neutral-600">
              {activePipeline.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#e5e5e5] bg-white px-4 py-1.5 font-mono text-xs font-medium text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Auto-Flow</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleStepNext}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#0a0a0a] bg-[#0a0a0a] px-4 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[#181818] cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Next Step</span>
            </button>
          </div>
        </div>

        {/* Project Switcher */}
        <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Select project flow diagram">
          {WORKFLOW_PIPELINES.map((pipe) => {
            const selected = pipe.id === pipelineId;
            return (
              <button
                key={pipe.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectPipeline(pipe.id)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                  selected
                    ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white'
                    : 'border-[#e5e5e5] bg-white text-neutral-600 hover:border-[#0a0a0a] hover:text-[#0a0a0a]'
                }`}
              >
                {pipe.label}
              </button>
            );
          })}
        </div>

        {/* GitDiagram-Style Visual Flowchart with Flowing Green Connectors */}
        <div className="overflow-hidden rounded-2xl border border-[#e5e5e5] bg-[#FAF8F3] p-5 shadow-[0_6px_24px_-12px_rgba(10,10,10,0.12)] sm:p-8">
          <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-0">
            {stages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx < activeIndex;
              const isLast = idx === stages.length - 1;

              return (
                <div key={stage.id} className="flex flex-1 flex-col items-center lg:flex-row">
                  {/* Diagram Node Box */}
                  <button
                    type="button"
                    onClick={() => handleSelectStage(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`w-full rounded-xl border-2 p-4 text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'border-emerald-500 bg-[#0a0a0a] text-white shadow-[0_8px_24px_-6px_rgba(16,185,129,0.45)] -translate-y-0.5'
                        : isPassed
                          ? 'border-emerald-500/70 bg-white text-[#0a0a0a]'
                          : 'border-[#e5e5e5] bg-white text-[#0a0a0a] hover:border-neutral-400'
                    }`}
                  >
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                          isActive
                            ? 'bg-emerald-500 text-[#0a0a0a]'
                            : isPassed
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-neutral-100 text-neutral-500'
                        }`}
                      >
                        Step {stage.step}
                      </span>
                      <span
                        className={`font-mono text-[10px] font-semibold uppercase ${
                          isActive ? 'text-emerald-400' : 'text-neutral-400'
                        }`}
                      >
                        {stage.badge}
                      </span>
                    </div>

                    <p className="font-display text-base font-bold tracking-tight">
                      {stage.shortLabel}
                    </p>
                    <p
                      className={`mt-1 text-xs ${
                        isActive ? 'text-neutral-300' : 'text-neutral-500'
                      }`}
                    >
                      {stage.subtitle}
                    </p>
                  </button>

                  {/* Green SVG Connector Arrow (Only green line — no loading bar) */}
                  {!isLast && (
                    <div
                      className="flex shrink-0 items-center justify-center py-1 lg:px-2 lg:py-0"
                      aria-hidden="true"
                    >
                      {/* Desktop horizontal flowing green line */}
                      <svg className="hidden h-6 w-10 lg:block" viewBox="0 0 40 24" fill="none">
                        <line
                          x1="2"
                          y1="12"
                          x2="34"
                          y2="12"
                          stroke={isActive || isPassed ? '#10b981' : '#d4d4d8'}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          className={isActive ? 'flow-green-line' : ''}
                        />
                        <path
                          d="M28 6L36 12L28 18"
                          stroke={isActive || isPassed ? '#10b981' : '#d4d4d8'}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {/* Mobile vertical green connector */}
                      <svg className="h-7 w-6 lg:hidden" viewBox="0 0 24 28" fill="none">
                        <line
                          x1="12"
                          y1="2"
                          x2="12"
                          y2="22"
                          stroke={isActive || isPassed ? '#10b981' : '#d4d4d8'}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          className={isActive ? 'flow-green-line' : ''}
                        />
                        <path
                          d="M6 17L12 24L18 17"
                          stroke={isActive || isPassed ? '#10b981' : '#d4d4d8'}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Plain-English Diagram Node Explanation Card */}
          <div className="mt-6 rounded-xl border border-[#e5e5e5] bg-white p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-700">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    STEP {activeStage.step} — {activeStage.label}
                  </span>
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-700 sm:text-base">
                  {activeStage.summary}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
                {activeStage.highlights.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/70 px-3 py-1 font-mono text-[11px] font-medium text-emerald-900"
                  >
                    <CheckCircle2 className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
