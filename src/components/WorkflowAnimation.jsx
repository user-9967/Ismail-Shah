import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCw } from 'lucide-react';
import { WORKFLOW_PIPELINES } from '../data/portfolioData';

export default function WorkflowAnimation() {
  const [pipelineId, setPipelineId] = useState(WORKFLOW_PIPELINES[0].id);
  const [activeIndex, setActiveIndex] = useState(0);
  const pipeTabRefs = useRef([]);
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
    }, 3200);
    return () => clearInterval(interval);
  }, [isPlaying, stages.length]);

  const activeStage = stages[activeIndex] || stages[0];

  const handleSelectPipeline = (id) => {
    setPipelineId(id);
    setActiveIndex(0);
  };

  const handlePipelineKeyDown = (e, index) => {
    const count = WORKFLOW_PIPELINES.length;
    let nextIndex = null;

    if (e.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = count - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      handleSelectPipeline(WORKFLOW_PIPELINES[nextIndex].id);
      pipeTabRefs.current[nextIndex]?.focus();
    }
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
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] py-16 transition-colors sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              04 / HOW IT WORKS
            </p>
            <h2
              id="workflow-heading"
              className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              /APP WORKFLOW
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              {activePipeline.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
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
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--btn-solid-bg)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--btn-solid-text)] transition-colors hover:bg-[var(--btn-solid-hover)] cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Next Step</span>
            </button>
          </div>
        </div>

        {/* Project Pipeline Switcher */}
        <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Select project workflow">
          {WORKFLOW_PIPELINES.map((pipe, index) => {
            const selected = pipe.id === pipelineId;
            return (
              <button
                key={pipe.id}
                ref={(el) => {
                  pipeTabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => handleSelectPipeline(pipe.id)}
                onKeyDown={(e) => handlePipelineKeyDown(e, index)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                  selected
                    ? 'border-[var(--border-strong)] bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {pipe.label}
              </button>
            );
          })}
        </div>

        {/* Clean Step Grid + Plain-English Explanation (No Loading Bar) */}
        <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[0_1px_0_0_var(--border-subtle)]">
          <div
            role="group"
            aria-label="App workflow steps"
            className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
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
                  className={`flex min-h-[112px] flex-col justify-between p-5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0a0a0a] text-white'
                      : 'bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isActive ? 'text-neutral-300' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      STEP {stage.step}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        isActive
                          ? 'border-neutral-700 bg-[#181818] text-emerald-400'
                          : isCompleted
                            ? 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive
                            ? 'bg-emerald-400'
                            : isCompleted
                              ? 'bg-[var(--text-primary)]'
                              : 'bg-neutral-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{isActive ? 'Active' : isCompleted ? 'Done' : 'Next'}</span>
                    </span>
                  </div>

                  <div className="mt-4">
                    <p className="font-display text-base font-bold tracking-tight">
                      {stage.shortLabel}
                    </p>
                    <p
                      className={`mt-1 text-xs ${
                        isActive ? 'text-neutral-300' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {stage.subtitle || stage.layer}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Plain-English Readout Card */}
          <div className="grid grid-cols-1 gap-6 bg-[#0a0a0a] p-6 text-white lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-neutral-400">
                <ArrowRight className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>
                  {activePipeline.label.toUpperCase()} // STEP {activeStage.step} — {activeStage.label}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-neutral-200 sm:text-base">
                {activeStage.summary}
              </p>
            </div>

            <ul className="flex flex-wrap gap-2 lg:col-span-4 lg:flex-col lg:items-end">
              {activeStage.highlights.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#262626] bg-[#181818] px-3 py-1 font-mono text-[11px] text-neutral-200"
                >
                  <CheckCircle2 className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
