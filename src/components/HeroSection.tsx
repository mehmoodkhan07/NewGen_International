import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, Phone, ShieldCheck, Star } from 'lucide-react';
import heroPharmaImg from '../assets/images/hero_pharma_pack_1796490642360.jpg';
import {
  COMPANY_INFO,
  DIVISIONS,
  DivisionItem,
  LEADERSHIP_TEAM,
  REGIONAL_CORRIDOR,
} from '../data/newgenData';
import { scrollToSection } from './Navbar';

interface HeroSectionProps {
  onOpenQuote: (divisionId?: string) => void;
  onInspectDivision: (division: DivisionItem) => void;
  onOpenDirections: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({
  onOpenQuote,
  onInspectDivision,
  onOpenDirections,
}: HeroSectionProps) {
  const featuredDivision = DIVISIONS[0];
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const scrollToProducts = () => {
    scrollToSection('products');
  };

  return (
    <div id="top">
      {/* 1. Visual-First Hero: Clean Architectural Framing & Crisp CTA Buttons */}
      <section className="relative overflow-hidden bg-[#EEF6FC] dark:bg-[#141416]">
        <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 py-8 sm:py-14 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-center">
            {/* Left: Clean Product Showcase Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6"
            >
              <button
                type="button"
                onClick={() => onInspectDivision(featuredDivision)}
                aria-label="Inspect NewGen Pharmaceuticals clinical portfolio"
                className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-md ring-1 ring-black/5 dark:ring-white/10 group cursor-pointer block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006BB6]"
              >
                {!heroImgFailed ? (
                  <img
                    src={heroPharmaImg}
                    alt="NewGen Pharmaceuticals clinical capsule bottle and Alu-Alu blister packaging"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#006BB6] via-[#25AAE1] to-[#003566] flex items-center justify-center p-8 text-white">
                    <span className="font-display text-2xl font-bold">
                      NewGen® Clinical Line
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#001F44]/80 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-end justify-between gap-3">
                  <div className="flex items-center gap-2.5 bg-white dark:bg-zinc-900 rounded-lg px-3 py-2 shadow-sm">
                    <img
                      src={COMPANY_INFO.logoUrl}
                      alt="NewGen logo"
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 object-contain shrink-0"
                    />
                    <div>
                      <div className="font-display text-xs font-bold text-zinc-950 dark:text-white leading-tight">
                        {COMPANY_INFO.brandTitle}
                      </div>
                      <div className="font-mono text-[10px] text-[#006BB6] dark:text-sky-400">
                        48+ Active SKUs · Karachi
                      </div>
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-white bg-black/50 backdrop-blur-xs px-3 py-1.5 rounded-lg">
                    <span>Inspect Division</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </button>
            </motion.div>

            {/* Right: Crisp Typography + Clean Architectural Buttons */}
            <div className="lg:col-span-6 min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                className="text-xs sm:text-sm font-semibold text-amber-600 dark:text-amber-400 mb-2.5"
              >
                NewGen Pharmaceuticals · Gulshan-e-Iqbal, Karachi
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
                className="font-display font-bold tracking-tight leading-[1.06] text-balance"
                style={{ fontSize: 'clamp(2.05rem, 4.1vw, 3.75rem)' }}
              >
                <span className="text-zinc-900 dark:text-zinc-100 block">
                  Quality in Clinical
                </span>
                <span className="text-[#006BB6] dark:text-sky-400 block">
                  Health & Therapeutics
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT_EXPO }}
                className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-lg"
              >
                Prescription medicines, clinical nutraceuticals, and hospital supply—dispatched fast with verified batch traceability.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={scrollToProducts}
                  className="min-h-[44px] flex-1 sm:flex-none px-5 py-2.5 rounded-lg bg-[#006BB6] hover:bg-[#005596] dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap text-center"
                >
                  Explore Formulary
                </button>

                <button
                  type="button"
                  onClick={() => onOpenQuote(featuredDivision.id)}
                  className="min-h-[44px] flex-1 sm:flex-none inline-flex items-center justify-center gap-2 text-sm font-semibold text-zinc-800 dark:text-zinc-100 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 hover:border-[#006BB6] dark:hover:border-sky-400 rounded-lg px-5 py-2.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>

              {/* Unboxed Editorial Trust Line */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="mt-7 pt-5 border-t border-zinc-300/70 dark:border-zinc-800 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400"
              >
                <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-900 dark:text-zinc-200">
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                  <span>5.0 Google Maps</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#006BB6] dark:text-sky-400" />
                  <span>CoA Batch Verified</span>
                </span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onOpenDirections}
                  className="inline-flex items-center gap-1 hover:text-[#006BB6] dark:hover:text-sky-400 cursor-pointer transition-colors"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#006BB6] dark:text-sky-400" />
                  <span>Block 3 Gulshan-e-Iqbal</span>
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Navy Executive Band: Hairline-Separated Coverage & Leadership (Zero Nested Boxes) */}
      <section className="bg-[#002D62] dark:bg-[#1A1A1E] text-white border-y border-white/10 dark:border-zinc-800">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
            {/* Left: Crisp Statement + Hairline-Divided 3-Region Supply Corridor */}
            <div className="lg:col-span-7 space-y-6 min-w-0">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight text-balance">
                Direct From Gulshan-e-Iqbal to Pharmacies & Clinics Nationwide
              </h2>

              <div className="pt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-0 sm:divide-x sm:divide-white/15">
                {REGIONAL_CORRIDOR.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`min-w-0 ${idx > 0 ? 'sm:pl-5' : ''} ${idx < REGIONAL_CORRIDOR.length - 1 ? 'sm:pr-5' : ''}`}
                  >
                    <div className="text-[11px] font-mono text-sky-300/85 dark:text-zinc-400">
                      {item.label}
                    </div>
                    <div className="font-display text-sm font-semibold text-white mt-1 break-words">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Clean Unboxed Leadership & Direct Phone Directory */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10 space-y-4 min-w-0">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
                <span className="font-mono text-xs text-sky-300 dark:text-sky-400">
                  Executive & Field Desk
                </span>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-white hover:text-sky-300 tabular-nums transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-sky-300" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </div>

              <div className="divide-y divide-white/10">
                {LEADERSHIP_TEAM.map((member) => (
                  <div
                    key={member.name}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="h-7 w-7 rounded-md bg-white/12 text-sky-200 font-display text-xs font-bold flex items-center justify-center shrink-0">
                        {member.name
                          .split(' ')
                          .map((p) => p[0])
                          .slice(0, 2)
                          .join('')}
                      </span>
                      <span className="font-display text-sm font-semibold text-white truncate">
                        {member.name}
                      </span>
                    </div>
                    <span className="text-xs text-sky-200/85 dark:text-zinc-400 shrink-0">
                      {member.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
