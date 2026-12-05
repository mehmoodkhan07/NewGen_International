import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, DIVISIONS } from '../data/newgenData';

interface ContactLocationSectionProps {
  onOpenDirections: () => void;
}

export function ContactLocationSection({
  onOpenDirections,
}: ContactLocationSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [copiedField, setCopiedField] = useState<'phone' | 'address' | null>(null);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [division, setDivision] = useState(DIVISIONS[0].id);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (text: string, field: 'phone' | 'address') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const cleanContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const isPhone = /^[+\d][\d\s-]{7,}$/.test(cleanContact);
    if (!isEmail && !isPhone) {
      setError('Enter a valid phone number or email address.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-14 sm:scroll-mt-16 py-12 sm:py-18 lg:py-20 bg-[#EEF6FC] dark:bg-[#111113]"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
        {/* Left: Clean Photographic Map Frame */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          onClick={onOpenDirections}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenDirections();
            }
          }}
          className="lg:col-span-6 relative min-h-[260px] sm:min-h-[380px] lg:min-h-[420px] rounded-xl overflow-hidden shadow-md ring-1 ring-black/5 dark:ring-white/10 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006BB6]"
        >
          <img
            src={COMPANY_INFO.mapScreenshotUrl}
            alt="Google Maps location of NewGen International at A-559 Block 3 Gulshan-e-Iqbal Karachi"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/20 to-transparent" />

          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-2.5">
            <div className="text-white min-w-0">
              <div className="font-display font-bold text-sm sm:text-base leading-snug">
                A-559, Block 3 Gulshan-e-Iqbal
              </div>
              <div className="text-xs text-zinc-200">
                Plus Code: {COMPANY_INFO.plusCode}
              </div>
            </div>
            <span className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-zinc-950 text-xs font-semibold shadow-sm shrink-0">
              <Navigation className="h-3.5 w-3.5 text-[#006BB6]" />
              <span>View Landmarks</span>
            </span>
          </div>
        </motion.div>

        {/* Right: Clean Unboxed Contact Surface & Hairline Details */}
        <div className="lg:col-span-6 flex flex-col justify-center min-w-0">
          <div className="text-xs sm:text-sm font-semibold text-amber-600 dark:text-amber-400 mb-2">
            NewGen Pharmaceuticals · Karachi Hub
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight text-balance">
            Your Companion in Pharmaceutical Excellence and Care.
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-md">
            Visit our Gulshan-e-Iqbal hub near Justice S.A. Rabbani Road or reach our wholesale desk directly.
          </p>

          <div className="mt-6 border-y border-zinc-300/70 dark:border-zinc-800 divide-y divide-zinc-300/70 dark:divide-zinc-800 text-sm">
            <div className="py-3.5 flex items-start justify-between gap-3">
              <span className="inline-flex items-start gap-2.5 text-zinc-800 dark:text-zinc-200 min-w-0">
                <MapPin className="h-4 w-4 text-[#006BB6] dark:text-sky-400 shrink-0 mt-0.5" />
                <span className="leading-snug break-words">{COMPANY_INFO.address}</span>
              </span>
              <button
                type="button"
                onClick={() => handleCopy(COMPANY_INFO.address, 'address')}
                className="min-h-[32px] px-2 text-xs font-semibold text-[#006BB6] dark:text-sky-400 hover:underline shrink-0 cursor-pointer inline-flex items-center gap-1"
              >
                {copiedField === 'address' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedField === 'address' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="py-3.5 flex items-center justify-between gap-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 font-mono font-semibold text-zinc-950 dark:text-white hover:text-[#006BB6] dark:hover:text-sky-400 tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#006BB6] dark:text-sky-400 shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(COMPANY_INFO.phone, 'phone')}
                className="min-h-[32px] px-2 text-xs font-semibold text-[#006BB6] dark:text-sky-400 hover:underline shrink-0 cursor-pointer inline-flex items-center gap-1"
              >
                {copiedField === 'phone' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="min-h-[44px] flex-1 sm:flex-none px-5 py-2.5 rounded-lg bg-[#006BB6] hover:bg-[#005596] dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 text-sm font-semibold transition-colors cursor-pointer text-center whitespace-nowrap"
            >
              {showForm ? 'Hide Inquiry Form' : 'Contact Us'}
            </button>

            <a
              href={COMPANY_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 hover:border-[#006BB6] dark:hover:border-sky-400 text-zinc-800 dark:text-zinc-100 text-sm font-medium transition-colors whitespace-nowrap"
            >
              <span>Directions</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-5 pt-5 border-t border-zinc-300/70 dark:border-zinc-800">
                  {submitted ? (
                    <div className="flex items-center gap-3 rounded-lg bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-400 font-medium">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <span>
                        Inquiry logged for {name}. Our Karachi desk will respond via {contact}.
                      </span>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-3">
                      {error && (
                        <div className="text-xs text-rose-600 dark:text-rose-400 font-medium">
                          {error}
                        </div>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full Name *"
                          className="min-h-[42px] rounded-lg bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-base sm:text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-[#006BB6]"
                        />
                        <input
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="Phone or Email *"
                          className="min-h-[42px] rounded-lg bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-base sm:text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-[#006BB6]"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <select
                          value={division}
                          onChange={(e) => setDivision(e.target.value)}
                          className="min-h-[42px] rounded-lg bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-base sm:text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-[#006BB6]"
                        >
                          {DIVISIONS.map((d) => (
                            <option key={d.id} value={d.id}>
                              {d.shortTitle}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Notes / Delivery Area"
                          className="min-h-[42px] rounded-lg bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-base sm:text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-[#006BB6]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-[#006BB6] hover:bg-[#005596] dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 text-sm sm:text-xs font-semibold cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Send Inquiry</span>
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
