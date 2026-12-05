import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowRight, Award, Check, FlaskConical, ShieldCheck, Users } from 'lucide-react';
import aboutLabImg from '../assets/images/about_pharma_lab_1796490642372.jpg';
import { COMPANY_STATS, StatMetric } from '../data/newgenData';

interface CompanyStatsSectionProps {
  onOpenAboutAction: () => void;
}

const STAT_ICONS = [Award, FlaskConical, Users, ShieldCheck];

const LAB_HIGHLIGHTS = [
  'Batch-level CoA & expiry verification',
  'Moisture-barrier Alu-Alu blister seals',
  'FEFO ambient & 2°C–8°C stock rotation',
];

function AnimatedCounter({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setValue(target);
      return;
    }

    let frameId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span className="font-display font-bold tracking-tight text-zinc-950 dark:text-zinc-50 tabular-nums">
      {value}
      <span className="text-[#006BB6] dark:text-sky-400">{suffix}</span>
    </span>
  );
}

export function CompanyStatsSection({
  onOpenAboutAction,
}: CompanyStatsSectionProps) {
  const statsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(statsRef, { once: true, amount: 0.15 });
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="scroll-mt-14 sm:scroll-mt-16 py-12 sm:py-18 lg:py-20 bg-[#FAFAFA] dark:bg-[#111113]"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 space-y-12 sm:space-y-14">
        {/* 2-Column Editorial Lab Photo Left + Clean Open Narrative Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-md ring-1 ring-black/5 dark:ring-white/10">
              {!imgFailed ? (
                <img
                  src={aboutLabImg}
                  alt="Pharmaceutical quality control laboratory testing glassware and assay flasks"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-sky-100 to-blue-200 dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center p-8">
                  <FlaskConical className="h-14 w-14 text-[#006BB6] dark:text-sky-400" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="font-semibold">Assay & Stability Verified</span>
                <span className="font-mono text-sky-200">99.2% – 100.5%</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5 min-w-0 lg:pl-2"
          >
            <div>
              <div className="text-xs sm:text-sm font-semibold text-[#006BB6] dark:text-sky-400">
                Quality-First Pharmaceutical Supply
              </div>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight text-balance">
                NewGen International — Precision Care, Proven Reliability
              </h2>
            </div>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-lg">
              Direct pharmacy and hospital coordination from Gulshan-e-Iqbal with zero unexpected stockouts.
            </p>

            <ul className="space-y-2.5 pt-1">
              {LAB_HIGHLIGHTS.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200"
                >
                  <Check className="h-4 w-4 text-[#006BB6] dark:text-sky-400 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenAboutAction}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#006BB6] hover:bg-[#005596] dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 inline-flex items-center gap-2 text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Request Supply Partnership</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Single Clean Architectural Hairline Stat Strip (No 4 Floating Boxes) */}
        <div
          id="impact"
          ref={statsRef}
          className="border-y border-zinc-200 dark:border-zinc-800 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800"
        >
          {COMPANY_STATS.map((stat: StatMetric, index: number) => {
            const IconComponent = STAT_ICONS[index % STAT_ICONS.length];
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="py-5 sm:py-7 px-3 sm:px-6 flex items-center gap-3.5 min-w-0"
              >
                <IconComponent className="h-5 w-5 text-[#006BB6] dark:text-sky-400 shrink-0" />

                <div className="min-w-0">
                  <div className="text-2xl sm:text-3xl leading-none">
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      active={isInView}
                    />
                  </div>
                  <div className="mt-1 font-display text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 truncate">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
