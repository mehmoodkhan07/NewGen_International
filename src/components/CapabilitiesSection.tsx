import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ShieldCheck, Snowflake, Truck } from 'lucide-react';
import coldChainImg from '../assets/images/facility_cold_chain_1796490641211.jpg';
import { DIVISIONS, DivisionItem } from '../data/newgenData';

interface CapabilitiesSectionProps {
  onSelectDivision: (division: DivisionItem) => void;
  onOpenQuote: (divisionId: string) => void;
}

export function CapabilitiesSection({
  onSelectDivision,
}: CapabilitiesSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="facilities"
      className="scroll-mt-14 sm:scroll-mt-16 py-12 sm:py-18 lg:py-20 bg-[#F3F7FB] dark:bg-[#141416]"
    >
      <div
        id="divisions"
        className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 space-y-6 sm:space-y-8"
      >
        {/* Crisp Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
        >
          <div>
            <div className="text-xs sm:text-sm font-semibold text-[#006BB6] dark:text-sky-400">
              Facilities & Supply Divisions
            </div>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 dark:text-zinc-50 text-balance">
              Four Integrated Pharmaceutical Divisions
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            Select a division to inspect SKUs & CoA specs.
          </p>
        </motion.div>

        {/* Clean Photographic Cold-Chain Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          onClick={() => onSelectDivision(DIVISIONS[3])}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectDivision(DIVISIONS[3]);
            }
          }}
          className="relative rounded-xl overflow-hidden shadow-md min-h-[220px] sm:min-h-[300px] lg:min-h-[340px] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006BB6]"
        >
          {!imgFailed ? (
            <img
              src={coldChainImg}
              alt="NewGen Pharmaceuticals climate-controlled storage facility and distribution hub"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-r from-[#002D62] to-[#0D6EBD]" />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#03142B]/90 via-[#03142B]/45 to-transparent sm:bg-gradient-to-r sm:from-[#03142B]/90 sm:via-[#03142B]/45 sm:to-transparent" />

          <div className="relative z-10 h-full min-h-[220px] sm:min-h-[300px] lg:min-h-[340px] p-6 sm:p-10 flex flex-col justify-end sm:justify-between">
            <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-sky-200">
              <span className="inline-flex items-center gap-1.5">
                <Snowflake className="h-3.5 w-3.5 text-sky-300" />
                <span>2°C–8°C Cold Vault</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-sky-300" />
                <span>4–12h Metro Drop</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-sky-300" />
                <span>100% Lot Traceable</span>
              </span>
            </div>

            <div className="max-w-xl">
              <div className="font-mono text-xs text-sky-300">
                Gulshan-e-Iqbal Central Hub
              </div>
              <h3 className="mt-1 font-display text-xl sm:text-3xl font-bold text-white leading-tight">
                Climate-Monitored Storage & Express Karachi Dispatch
              </h3>
              <div className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">
                <span>Inspect Logistics & Warehousing</span>
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Clean Architectural 4-Column Hairline Grid (No Heavy Blue Floating Boxes) */}
        <div className="bg-white dark:bg-[#18181B] rounded-xl border border-zinc-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-px sm:bg-zinc-200 dark:sm:bg-zinc-800 overflow-hidden">
          {DIVISIONS.map((div, idx) => (
            <button
              key={div.id}
              type="button"
              onClick={() => onSelectDivision(div)}
              className="text-left bg-white dark:bg-[#18181B] hover:bg-sky-50/70 dark:hover:bg-zinc-800/70 p-6 sm:p-7 flex flex-col justify-between transition-colors cursor-pointer group min-w-0"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#006BB6] dark:text-sky-400">
                    {div.number} · {div.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-[#006BB6] dark:group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </div>
                <div className="mt-2.5 font-display text-lg font-bold text-zinc-950 dark:text-white leading-snug">
                  {div.shortTitle}
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                  {div.summary}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-zinc-100 dark:border-zinc-800 font-mono text-[11px] sm:text-xs text-zinc-700 dark:text-zinc-300 tabular-nums flex items-center justify-between gap-2">
                <span className="font-semibold text-[#006BB6] dark:text-sky-400">
                  {div.leadMetric}
                </span>
                <span className="text-zinc-500 dark:text-zinc-400">{div.turnaround}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
