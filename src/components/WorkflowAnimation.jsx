import { useEffect, useState } from 'react';
import { Pause, Play, RotateCw, Terminal } from 'lucide-react';
import { WORKFLOW_PIPELINES } from '../data/portfolioData';

export default function WorkflowAnimation() {
  const [pipelineId, setPipelineId] = useState(WORKFLOW_PIPELINES[0].id);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const activePipeline =
    WORKFLOW_PIPELINES.find((p) => p.id === pipelineId) || WORKFLOW_PIPELINES[0];
  const stages = activePipeline.stages;

  useEffect(() => {
    if (!isPlaying) return undefined;
    const stepMs = 3200;
    const tickMs = 50;
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (tickMs / stepMs) * 100;
        if (next >= 100) {
          setActiveIndex((idx) => (idx + 1) % stages.length);
          return 0;
        }
        return next;
      });
    }, tickMs);
    return () => clearInterval(timer);
  }, [isPlaying, stages.length]);

  const activeStage = stages[activeIndex] || stages[0];

  const handleSelectPipeline = (id) => {
    setPipelineId(id);
    setActiveIndex(0);
    setProgress(0);
  };

  const handleSelectStage = (index) => {
    setActiveIndex(index);
    setProgress(0);
    setIsPlaying(false);
  };

  const handleStepNext = () => {
    setIsPlaying(false);
    setProgress(0);
    setActiveIndex((prev) => (prev + 1) % stages.length);
  };

  return (
    <section
      id="workflow"
      tabIndex={-1}
      aria-labelledby="workflow-heading"
      className="border-b border-[#e5e5e5] bg-neutral-50/75 py-16 backdrop-blur-[1px] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-neutral-500">
              04 / SYSTEM PIPELINE TELEMETRY
            </p>
            <h2
              id="workflow-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#0a0a0a] sm:text-4xl"
            >
              /BUILD-TO-EDGE WORKFLOW
            </h2>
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
                  <span>Pause Sequence</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play Sequence</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleStepNext}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#0a0a0a] bg-[#0a0a0a] px-4 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[#181818] cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Step Stage</span>
            </button>
          </div>
        </div>

        {/* Project Pipeline Switcher */}
        <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Select project workflow">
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

        {/* Interactive Node Graph + E-ink Terminal */}
        <div className="overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white shadow-[0_1px_0_0_#e5e5e5]">
          <div
            role="group"
            aria-label="Deployment workflow stages"
            className="grid grid-cols-1 divide-y divide-[#e5e5e5] border-b border-[#e5e5e5] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
          >
            {stages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`relative flex min-h-[112px] flex-col justify-between p-5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0a0a0a] text-white'
                      : 'bg-white text-[#0a0a0a] hover:bg-neutral-50'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isActive ? 'text-neutral-300' : 'text-neutral-400'
                      }`}
                    >
                      STAGE {stage.step}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        isActive
                          ? 'border-neutral-700 bg-[#181818] text-emerald-400'
                          : isCompleted
                            ? 'border-[#e5e5e5] bg-neutral-100 text-[#0a0a0a]'
                            : 'border-[#e5e5e5] bg-white text-neutral-400'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive
                            ? 'animate-ping bg-emerald-400'
                            : isCompleted
                              ? 'bg-[#0a0a0a]'
                              : 'bg-neutral-300'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{isActive ? 'Active' : isCompleted ? 'Done' : 'Queued'}</span>
                    </span>
                  </div>

                  <div className="mt-4">
                    <p className="font-display text-base font-bold tracking-tight">
                      {stage.shortLabel}
                    </p>
                    <p
                      className={`mt-1 font-mono text-[11px] ${
                        isActive ? 'text-neutral-400' : 'text-neutral-500'
                      }`}
                    >
                      {stage.metrics.layer}
                    </p>
                  </div>

                  {/* Minimalist animated loading bar on active stage */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[2px] bg-white transition-[width] duration-75"
                      style={{ width: `${isPlaying ? progress : 100}%` }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* E-ink Terminal Readout */}
          <div className="grid grid-cols-1 gap-6 bg-[#0a0a0a] p-6 text-white lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-neutral-400">
                <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>
                  {activePipeline.label.toUpperCase()} // {activeStage.step} // {activeStage.label}
                </span>
              </div>

              <div className="rounded-xl border border-[#262626] bg-[#181818] p-4 font-mono text-xs sm:text-sm">
                <p className="text-neutral-200">
                  <span className="mr-2 select-none text-emerald-400">$</span>
                  <span>{activeStage.command}</span>
                </p>
                <p className="mt-2 border-t border-[#262626] pt-2 text-xs text-neutral-400">
                  → {activeStage.output}
                </p>
              </div>

              <p className="mt-3 text-sm text-neutral-300">{activeStage.description}</p>
            </div>

            {/* Live Stage Metrics */}
            <div className="grid grid-cols-3 gap-2.5 lg:col-span-4 lg:grid-cols-1">
              <div className="rounded-xl border border-[#262626] bg-[#181818] px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                  Response / Telemetry
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-white">
                  {activeStage.metrics.latency}
                </p>
              </div>
              <div className="rounded-xl border border-[#262626] bg-[#181818] px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                  Integrity Check
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-emerald-400">
                  {activeStage.metrics.integrity}
                </p>
              </div>
              <div className="rounded-xl border border-[#262626] bg-[#181818] px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                  Sequence Mode
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-neutral-200">
                  {isPlaying ? 'AUTO-STEP' : 'MANUAL'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
