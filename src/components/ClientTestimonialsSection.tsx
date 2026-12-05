import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, MapPin, MessageSquarePlus, Quote, Star } from 'lucide-react';
import { COMPANY_INFO, GOOGLE_MAPS_REVIEWS } from '../data/newgenData';

interface ClientTestimonialsSectionProps {
  onOpenWriteReview: () => void;
}

const HEALTHCARE_PARTNERS = [
  { id: 'alshifa', name: 'Al-Shifa Polyclinic', area: 'Gulshan Block 4' },
  { id: 'medcare', name: 'MedCare Pharmacy', area: 'Karachi Central' },
  { id: 'crescent', name: 'Crescent Diagnostics', area: 'PECHS' },
  { id: 'gulshan', name: 'Gulshan Medical', area: 'Block 3 Hub' },
  { id: 'sindh', name: 'Sindh Health Network', area: 'Regional Supply' },
  { id: 'johar', name: 'Johar Dispensary', area: 'Gulistan-e-Johar' },
  { id: 'clifton', name: 'Clifton Clinical Care', area: 'Karachi South' },
];

function PartnerEmblem({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-6 w-6 text-[#006BB6] dark:text-sky-400"
      aria-hidden="true"
    >
      {index === 0 && (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="16" y="7" width="8" height="26" rx="2" />
          <rect x="7" y="16" width="26" height="8" rx="2" />
        </g>
      )}
      {index === 1 && (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="20" cy="20" r="12" />
          <path d="M14 20h12M20 14v12" strokeLinecap="round" />
        </g>
      )}
      {index === 2 && (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M25 10a10 10 0 1 0 0 20 8 8 0 1 1 0-20z" fill="currentColor" fillOpacity="0.14" />
          <circle cx="26" cy="20" r="2.5" fill="currentColor" />
        </g>
      )}
      {index === 3 && (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="20,6 32,13 32,27 20,34 8,27 8,13" />
          <circle cx="20" cy="20" r="4" fill="currentColor" fillOpacity="0.2" />
        </g>
      )}
      {index === 4 && (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 22h6l3-8 5 14 4-9h6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {index === 5 && (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 10h16l-2 19a3 3 0 0 1-3 2h-6a3 3 0 0 1-3-2L12 10z" />
          <path d="M10 10h20" strokeLinecap="round" />
        </g>
      )}
      {index === 6 && (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 6l11 5v8c0 7-4.5 12.5-11 15-6.5-2.5-11-8-11-15v-8l11-5z" />
          <path d="M16 20l3 3 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
  }),
};

export function ClientTestimonialsSection({
  onOpenWriteReview,
}: ClientTestimonialsSectionProps) {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);

  const total = GOOGLE_MAPS_REVIEWS.length;
  const activeReview = GOOGLE_MAPS_REVIEWS[activeIndex];

  const paginate = (step: number) => {
    const nextIdx = (activeIndex + step + total) % total;
    setSlide([nextIdx, step]);
  };

  const jumpTo = (targetIdx: number) => {
    if (targetIdx === activeIndex) return;
    setSlide([targetIdx, targetIdx > activeIndex ? 1 : -1]);
  };

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % total, 1]);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  return (
    <section
      id="reviews"
      className="scroll-mt-14 sm:scroll-mt-16 py-12 sm:py-18 lg:py-20 bg-[#F7FAFD] dark:bg-[#141416]"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 space-y-10 sm:space-y-12">
        {/* Open Canvas Partner Strip (Zero Outer Box) */}
        <div className="text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50">
            Our Partners & Google Reviews
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            Trusted across Karachi clinics and dispensing pharmacies—rated {COMPANY_INFO.rating} on Google Maps.
          </p>

          {/* Mobile / Tablet: Continuous Left-to-Right Marquee */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            className="lg:hidden mt-6 relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          >
            <div
              className={`flex w-max items-start gap-6 animate-marquee-ltr ${
                paused ? 'marquee-paused' : ''
              }`}
            >
              {[...HEALTHCARE_PARTNERS, ...HEALTHCARE_PARTNERS].map((partner, idx) => {
                const emblemIdx = idx % HEALTHCARE_PARTNERS.length;
                return (
                  <div
                    key={`${partner.id}-${idx}`}
                    className="shrink-0 w-[112px] flex flex-col items-center gap-2 py-1"
                  >
                    <div className="h-11 w-11 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-center">
                      <PartnerEmblem index={emblemIdx} />
                    </div>
                    <div className="text-center">
                      <div className="font-display text-xs font-semibold text-zinc-800 dark:text-zinc-200 leading-tight">
                        {partner.name}
                      </div>
                      <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        {partner.area}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop: Clean Open 7-Column Grid */}
          <div className="hidden lg:grid lg:grid-cols-7 gap-4 mt-8">
            {HEALTHCARE_PARTNERS.map((partner, idx) => (
              <div
                key={partner.id}
                className="flex flex-col items-center gap-2.5 group"
              >
                <div className="h-12 w-12 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-center transition-colors group-hover:border-[#006BB6] dark:group-hover:border-sky-400">
                  <PartnerEmblem index={idx} />
                </div>
                <div className="text-center">
                  <div className="font-display text-xs font-semibold text-zinc-800 dark:text-zinc-200 leading-tight">
                    {partner.name}
                  </div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {partner.area}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Single-Elevation Editorial Review Surface */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="bg-white dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-5 border-b border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="font-display text-2xl font-bold text-zinc-950 dark:text-white tabular-nums">
                {COMPANY_INFO.rating}
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 text-[#006BB6] dark:text-sky-400 shrink-0" />
                  <span>NewGen International · Google Maps</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-between sm:justify-end">
              <button
                type="button"
                onClick={onOpenWriteReview}
                className="min-h-[40px] px-3.5 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-[#006BB6] dark:hover:border-sky-400 text-xs font-semibold text-zinc-900 dark:text-zinc-100 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <MessageSquarePlus className="h-3.5 w-3.5 text-[#006BB6] dark:text-sky-400" />
                <span>Write Review</span>
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => paginate(-1)}
                  aria-label="Previous testimonial"
                  className="h-10 w-10 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-[#006BB6] dark:hover:border-sky-400 text-zinc-800 dark:text-zinc-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4.5 w-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => paginate(1)}
                  aria-label="Next testimonial"
                  className="h-10 w-10 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-[#006BB6] dark:hover:border-sky-400 text-zinc-800 dark:text-zinc-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative min-h-[168px] flex items-center py-6">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeReview.id}
                custom={direction}
                variants={SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
              >
                <div className="lg:col-span-8 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Quote className="h-5 w-5 text-[#006BB6]/45 dark:text-sky-400/45 shrink-0" />
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: activeReview.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {activeReview.verifiedSource} · {activeReview.dateLabel}
                    </span>
                  </div>

                  <blockquote className="font-display text-base sm:text-xl lg:text-2xl font-medium text-zinc-950 dark:text-zinc-100 leading-relaxed">
                    “{activeReview.quote}”
                  </blockquote>
                </div>

                <div className="lg:col-span-4 lg:border-l lg:border-zinc-200 dark:lg:border-zinc-800 lg:pl-8 space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-[#006BB6] dark:bg-zinc-100 text-white dark:text-zinc-950 font-display font-bold text-sm flex items-center justify-center shrink-0">
                      {activeReview.author
                        .split(' ')
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join('')}
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-sm sm:text-base text-zinc-950 dark:text-white truncate">
                        {activeReview.author}
                      </div>
                      <div className="text-xs text-zinc-600 dark:text-zinc-400 truncate">
                        {activeReview.role}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {activeReview.organization} · {activeReview.outcome}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {GOOGLE_MAPS_REVIEWS.map((rev, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className={`relative text-left pt-3 pb-1 transition-opacity duration-200 cursor-pointer ${
                    isCurrent ? 'opacity-100' : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  {isCurrent && !paused && (
                    <motion.div
                      key={`progress-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 6, ease: 'linear' }}
                      style={{ transformOrigin: 'left' }}
                      className="absolute top-0 left-0 right-0 h-0.5 bg-[#006BB6] dark:bg-sky-400"
                    />
                  )}
                  {isCurrent && paused && (
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#006BB6] dark:bg-sky-400" />
                  )}

                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-display text-xs sm:text-sm font-semibold text-zinc-950 dark:text-white truncate">
                      {rev.author}
                    </span>
                    <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400 tabular-nums shrink-0">
                      5.0 ★
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                    {rev.dateLabel} · {rev.meta}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
