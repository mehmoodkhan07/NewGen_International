import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { QUALITY_STAGES } from '../data/newgenData';

function StageSchematic({ stepIndex }: { stepIndex: number }) {
  return (
    <AnimatePresence mode="wait">
      <motion.svg
        key={stepIndex}
        viewBox="0 0 220 150"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[200px] h-auto mx-auto text-[#006BB6] dark:text-sky-400"
      >
        {stepIndex === 0 && (
          <g>
            <motion.path
              d="M16 108 L48 108 L64 62 L84 124 L106 34 L126 112 L144 74 L162 108 L204 108"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
            />
            <motion.circle
              cx="106"
              cy="34"
              r="5"
              fill="currentColor"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.3, 1] }}
              transition={{ delay: 0.45, duration: 0.35 }}
            />
            <line
              x1="16"
              y1="130"
              x2="204"
              y2="130"
              stroke="currentColor"
              strokeOpacity="0.25"
              strokeWidth="1.5"
            />
          </g>
        )}

        {stepIndex === 1 && (
          <g>
            <rect
              x="28"
              y="22"
              width="164"
              height="106"
              rx="12"
              fill="currentColor"
              fillOpacity="0.06"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="1.75"
            />
            {[0, 1, 2, 3].map((col) =>
              [0, 1].map((row) => (
                <motion.rect
                  key={`${col}-${row}`}
                  x={44 + col * 36}
                  y={42 + row * 40}
                  width="24"
                  height="26"
                  rx="12"
                  fill="currentColor"
                  fillOpacity="0.18"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: (col + row) * 0.06, duration: 0.28 }}
                />
              ))
            )}
          </g>
        )}

        {stepIndex === 2 && (
          <g>
            <rect
              x="24"
              y="24"
              width="172"
              height="102"
              rx="10"
              fill="currentColor"
              fillOpacity="0.05"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
            <motion.path
              d="M36 86 Q 74 52, 110 78 T 184 62"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
            />
            <line
              x1="36"
              y1="54"
              x2="184"
              y2="54"
              stroke="currentColor"
              strokeDasharray="4 4"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
            <line
              x1="36"
              y1="100"
              x2="184"
              y2="100"
              stroke="currentColor"
              strokeDasharray="4 4"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
          </g>
        )}

        {stepIndex === 3 && (
          <g>
            <motion.path
              d="M28 112 C 66 112, 74 44, 118 48 C 154 52, 162 94, 194 42"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
            />
            <circle cx="28" cy="112" r="6" fill="currentColor" />
            <motion.circle
              cx="118"
              cy="48"
              r="5"
              fill="currentColor"
              fillOpacity="0.5"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.35 }}
            />
            <motion.circle
              cx="194"
              cy="42"
              r="7"
              fill="currentColor"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.25, 1] }}
              transition={{ delay: 0.65 }}
            />
          </g>
        )}
      </motion.svg>
    </AnimatePresence>
  );
}

export function QualityPipelineSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const current = QUALITY_STAGES[activeIdx];

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % QUALITY_STAGES.length);
    }, 4800);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  return (
    <section
      id="quality"
      className="scroll-mt-14 sm:scroll-mt-16 py-12 sm:py-18 lg:py-20 bg-[#FAFAFA] dark:bg-[#111113]"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-8">
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-semibold text-[#006BB6] dark:text-sky-400">
              Quality & Cold-Chain Control
            </div>
            <h2 className="mt-1 sm:mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
              4-Stage Batch Integrity Pipeline
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="min-h-[40px] self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-[#006BB6] dark:hover:border-sky-400 text-xs font-semibold text-zinc-800 dark:text-zinc-200 transition-colors cursor-pointer shrink-0"
          >
            {autoPlay ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#006BB6] dark:text-sky-400" />
                <span>Pause Walkthrough</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#006BB6] dark:text-sky-400" />
                <span>Resume Walkthrough</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Column: Clean Hairline-Divided Stage Selector */}
          <div className="lg:col-span-5 divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800 min-w-0">
            {QUALITY_STAGES.map((stage, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setAutoPlay(false);
                  }}
                  className={`w-full text-left px-4 py-4 sm:py-5 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                    isActive
                      ? 'bg-[#006BB6] dark:bg-zinc-100 text-white dark:text-zinc-950'
                      : 'hover:bg-sky-50/70 dark:hover:bg-zinc-900 text-zinc-900 dark:text-zinc-100'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div
                      className={`font-mono text-xs font-semibold ${
                        isActive
                          ? 'text-sky-200 dark:text-[#006BB6]'
                          : 'text-[#006BB6] dark:text-sky-400'
                      }`}
                    >
                      {stage.step} · {stage.shortTitle}
                    </div>
                    <div className="mt-1 font-display text-base sm:text-lg font-bold leading-snug break-words">
                      {stage.subtitle}
                    </div>
                  </div>

                  <div
                    className={`font-mono text-xs tabular-nums shrink-0 pt-0.5 ${
                      isActive
                        ? 'text-sky-100 dark:text-zinc-700'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {stage.metricValue}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Clean Unnested Detail Surface */}
          <div className="lg:col-span-7 bg-white dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 sm:p-8 min-w-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6 min-w-0"
              >
                {/* Schematic & Metric Header Separated by Bottom Hairline (No Inner Box) */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pb-6 border-b border-zinc-100 dark:border-zinc-800">
                  <div className="sm:col-span-7 w-full min-w-0">
                    <StageSchematic stepIndex={activeIdx} />
                  </div>
                  <div className="sm:col-span-5 text-center sm:text-right min-w-0">
                    <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {current.metricLabel}
                    </div>
                    <div className="font-mono text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tabular-nums mt-1 break-words">
                      {current.metricValue}
                    </div>
                  </div>
                </div>

                {/* Stage Title & Summary */}
                <div className="min-w-0">
                  <div className="font-mono text-xs font-semibold text-[#006BB6] dark:text-sky-400">
                    Stage {current.step} · {current.subtitle}
                  </div>
                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50 leading-snug break-words">
                    {current.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl break-words">
                    {current.description}
                  </p>
                </div>

                {/* Open Checkpoints Grid (Zero Nested Cards) */}
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  {current.checkpoints.map((cp) => (
                    <li
                      key={cp}
                      className="pt-3 flex items-start gap-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 min-w-0"
                    >
                      <Check className="h-4 w-4 text-[#006BB6] dark:text-sky-400 shrink-0 mt-0.5" />
                      <span className="leading-snug break-words">{cp}</span>
                    </li>
                  ))}
                </ul>

                {/* Crisp Step Controls */}
                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIdx((p) => (p - 1 + QUALITY_STAGES.length) % QUALITY_STAGES.length);
                      setAutoPlay(false);
                    }}
                    className="min-h-[40px] px-3.5 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-[#006BB6] dark:hover:border-sky-400 text-xs font-semibold text-zinc-800 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Prev Stage</span>
                  </button>
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                    {current.step} / 0{QUALITY_STAGES.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIdx((p) => (p + 1) % QUALITY_STAGES.length);
                      setAutoPlay(false);
                    }}
                    className="min-h-[40px] px-3.5 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-[#006BB6] dark:hover:border-sky-400 text-xs font-semibold text-zinc-800 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <span>Next Stage</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
