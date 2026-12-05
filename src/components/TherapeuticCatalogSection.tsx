import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import therapeuticsImg from '../assets/images/product_therapeutics_1796490642596.jpg';
import nutraceuticalsImg from '../assets/images/product_nutraceuticals_1796490642073.jpg';
import hospitalImg from '../assets/images/facility_cold_chain_1796490641211.jpg';
import { FORMULARY_CATALOG, FormularyItem } from '../data/newgenData';

interface TherapeuticCatalogSectionProps {
  onSelectForQuote: (divisionId: string) => void;
}

type CatalogFilter = 'All' | FormularyItem['category'];

const FILTER_TABS: CatalogFilter[] = [
  'All',
  'Therapeutics',
  'Nutraceuticals',
  'Hospital Care',
];

const VISUAL_CATEGORIES: {
  category: FormularyItem['category'];
  title: string;
  metric: string;
  image: string;
  alt: string;
}[] = [
  {
    category: 'Therapeutics',
    title: 'Prescription Tablets & Capsules',
    metric: '48+ SKUs · Alu-Alu Seals',
    image: therapeuticsImg,
    alt: 'Pharmaceutical blister tablets and sealed clinical amber glass vials',
  },
  {
    category: 'Nutraceuticals',
    title: 'Vitamins, Softgels & Wellness',
    metric: '32+ Blends · High Absorption',
    image: nutraceuticalsImg,
    alt: 'Golden Vitamin D3 softgel capsules and clinical nutraceutical bottle',
  },
  {
    category: 'Hospital Care',
    title: 'Hospital & Clinic Bulk Cases',
    metric: 'Same-Day Karachi Dispatch',
    image: hospitalImg,
    alt: 'Institutional pharmaceutical bulk cartons and hospital supply warehouse',
  },
];

export function TherapeuticCatalogSection({
  onSelectForQuote,
}: TherapeuticCatalogSectionProps) {
  const [category, setCategory] = useState<CatalogFilter>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULARY_CATALOG.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.dosageForm.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  return (
    <section
      id="products"
      className="scroll-mt-14 sm:scroll-mt-16 py-12 sm:py-18 lg:py-20 bg-[#002D62] dark:bg-[#161619] text-white"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14">
        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-semibold text-sky-300 dark:text-sky-400">
              Active Formulary Showcase
            </div>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-balance">
              Our Products & Formulary
            </h2>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="h-4 w-4 text-sky-200 dark:text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SKU or formulation..."
              aria-label="Search formulary catalog"
              className="min-h-[44px] w-full rounded-lg bg-[#00224B] dark:bg-zinc-900 border border-white/15 dark:border-zinc-700 pl-10 pr-10 py-2.5 text-base sm:text-sm text-white placeholder:text-sky-200/60 dark:placeholder:text-zinc-500 focus:outline-none focus:border-sky-300"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-sky-200 hover:text-white p-2 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Visual Category Photo Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 sm:mb-8">
          {VISUAL_CATEGORIES.map((item, idx) => {
            const selected = category === item.category;
            return (
              <motion.button
                key={item.category}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() =>
                  setCategory((prev) => (prev === item.category ? 'All' : item.category))
                }
                className={`relative aspect-[16/9] rounded-xl overflow-hidden text-left cursor-pointer group transition-all ${
                  selected
                    ? 'ring-2 ring-white dark:ring-sky-400 shadow-lg'
                    : 'ring-1 ring-white/15 opacity-95 hover:opacity-100'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02142B]/90 via-[#02142B]/35 to-transparent" />
                <div className="relative z-10 h-full p-4 sm:p-5 flex flex-col justify-end">
                  <div className="font-mono text-[11px] text-sky-300">{item.metric}</div>
                  <div className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                    {item.title}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Segmented Filter Tabs */}
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#00224B] dark:bg-zinc-900 border border-white/10 dark:border-zinc-800 overflow-x-auto max-w-full no-scrollbar mb-6">
          {FILTER_TABS.map((tab) => {
            const active = category === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#002D62] dark:bg-zinc-100 dark:text-zinc-950 font-semibold'
                    : 'text-sky-100/80 hover:text-white dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Clean Crisp Formulary Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-xl bg-[#00224B] dark:bg-zinc-900 border border-white/10 p-8 text-center text-sm text-sky-100/85">
            No matching formulations found for “{query}”.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/12 dark:bg-zinc-800 rounded-xl overflow-hidden border border-white/12 dark:border-zinc-800">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.button
                  layout
                  key={item.code}
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => onSelectForQuote(item.divisionId)}
                  className="bg-[#002D62] dark:bg-[#19191D] hover:bg-[#053B7A] dark:hover:bg-zinc-800/90 text-white p-5 sm:p-6 flex flex-col justify-between text-left transition-colors cursor-pointer group min-w-0"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-sky-300 dark:text-sky-400 truncate">
                        {item.category}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-sky-300/70 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>
                    <h3 className="mt-2 font-display text-base sm:text-lg font-bold leading-snug break-words">
                      {item.name}
                    </h3>
                    <div className="mt-2 text-xs sm:text-sm text-sky-100/80 dark:text-zinc-300">
                      {item.dosageForm} · {item.packSize}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/10 dark:border-zinc-800 flex items-center justify-between gap-2 text-xs font-mono text-sky-200/85 dark:text-zinc-400">
                    <span className="truncate">{item.code}</span>
                    <span className="font-sans font-semibold text-white shrink-0">
                      {item.dispatchWindow}
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
