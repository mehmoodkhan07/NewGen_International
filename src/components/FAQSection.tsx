import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/newgenData';

interface FAQSectionProps {
  onOpenQuote: () => void;
}

type CategoryFilter = 'All' | 'Process' | 'Timelines' | 'Engagement';

const CATEGORIES: CategoryFilter[] = ['All', 'Process', 'Timelines', 'Engagement'];

export function FAQSection({ onOpenQuote }: FAQSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleItems =
    filter === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === filter);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-14 sm:scroll-mt-16 py-12 sm:py-18 lg:py-20 bg-[#F3F7FB] dark:bg-[#141416]"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          {/* Left: Clean Unboxed Intro + Segmented Filter + Action */}
          <div className="lg:col-span-5 space-y-6 min-w-0">
            <div>
              <div className="text-xs sm:text-sm font-semibold text-[#006BB6] dark:text-sky-400">
                Partner & Procurement FAQ
              </div>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                Clear Answers on Process, Timelines & Engagement
              </h2>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md">
                Quick answers on pharmacy onboarding, CoA batches, and same-day dispatch.
              </p>
            </div>

            {/* Clean Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Filter FAQ categories"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-x-auto max-w-full no-scrollbar"
            >
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => {
                      setFilter(cat);
                      const firstMatch =
                        cat === 'All'
                          ? FAQ_ITEMS[0]
                          : FAQ_ITEMS.find((i) => i.category === cat);
                      if (firstMatch) setOpenId(firstMatch.id);
                    }}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#006BB6] dark:bg-zinc-100 text-white dark:text-zinc-950 font-semibold'
                        : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              <div className="font-display font-bold text-base sm:text-lg text-zinc-950 dark:text-white">
                Need a custom formulary quote or rate card?
              </div>
              <button
                type="button"
                onClick={onOpenQuote}
                className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#006BB6] hover:bg-[#005596] dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Start a Partner Inquiry</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right: Editorial Hairline Accordion List (Zero Floating Stacked Boxes) */}
          <div className="lg:col-span-7 border-y border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800 min-w-0">
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 text-left flex items-start justify-between gap-4 cursor-pointer group focus-visible:outline-none"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-mono font-medium text-[#006BB6] dark:text-sky-400 mb-1">
                          {item.category}
                        </div>
                        <span className="font-display text-[15px] sm:text-lg font-semibold text-zinc-950 dark:text-zinc-100 group-hover:text-[#006BB6] dark:group-hover:text-sky-400 transition-colors leading-snug block">
                          {item.question}
                        </span>
                      </div>

                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-1 h-8 w-8 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 flex items-center justify-center shrink-0"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pr-4 sm:pr-12 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
