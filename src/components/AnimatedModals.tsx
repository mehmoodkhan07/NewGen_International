import { useEffect, useState, FormEvent, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  DIVISIONS,
  DivisionItem,
} from '../data/newgenData';

function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-xl',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  maxWidth?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/65 dark:bg-black/80 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 36 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 28 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-full ${maxWidth} max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-white/95 dark:bg-[#18181B]/95 backdrop-blur-xl text-zinc-900 dark:text-zinc-100 shadow-2xl`}
          >
            <div className="sticky top-0 z-10 bg-white/90 dark:bg-[#18181B]/90 backdrop-blur-md shadow-sm">
              <div aria-hidden="true" className="sm:hidden mx-auto mt-2.5 h-1 w-10 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <div className="flex items-start justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 shadow-sm">
                    <img
                      src={COMPANY_INFO.logoUrl}
                      alt="NewGen Pharmaceuticals logo"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base sm:text-lg font-bold text-zinc-950 dark:text-white truncate">
                      {title}
                    </h3>
                    {subtitle && (
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="h-10 w-10 sm:h-9 sm:w-9 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            <div className="p-4 sm:p-6 pb-7 sm:pb-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function QuoteModal({
  open,
  initialDivisionId,
  onClose,
}: {
  open: boolean;
  initialDivisionId?: string;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [contact, setContact] = useState('');
  const [divisionId, setDivisionId] = useState(initialDivisionId || DIVISIONS[0].id);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (initialDivisionId) setDivisionId(initialDivisionId);
  }, [initialDivisionId]);

  const handleClose = () => {
    setDone(false);
    setError('');
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    const val = contact.trim();
    const valid =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || /^[+\d][\d\s-]{7,}$/.test(val);
    if (!valid) {
      setError('Please provide a valid phone number or email.');
      return;
    }
    setDone(true);
  };

  return (
    <ModalShell
      open={open}
      onClose={handleClose}
      title="Request Supply Quote"
      subtitle="NewGen International · Karachi Commercial Desk"
    >
      {done ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-6 text-center space-y-4"
        >
          <div className="mx-auto h-14 w-14 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h4 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
            Quote Request Confirmed
          </h4>
          <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Our Gulshan-e-Iqbal team has logged your request for{' '}
            <span className="font-semibold text-zinc-900 dark:text-white">
              {DIVISIONS.find((d) => d.id === divisionId)?.title}
            </span>{' '}
            and will reach out to <span className="font-mono break-all">{contact}</span>.
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="px-6 py-2.5 rounded-lg bg-[#006BB6] dark:bg-zinc-100 text-white dark:text-zinc-950 text-sm font-semibold cursor-pointer"
          >
            Done
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {error && (
            <div className="rounded-lg bg-rose-500/10 px-4 py-2.5 text-sm text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Tariq Mahmood"
                className="min-h-[44px] w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] px-3.5 py-2.5 text-base sm:text-sm text-zinc-900 dark:text-white focus:border-[#006BB6] dark:focus:border-sky-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                Facility / Pharmacy Name
              </label>
              <input
                type="text"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder="e.g. MedCare Pharmacy"
                className="min-h-[44px] w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] px-3.5 py-2.5 text-base sm:text-sm text-zinc-900 dark:text-white focus:border-[#006BB6] dark:focus:border-sky-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                Phone or Email *
              </label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="+92 321 8288172"
                className="min-h-[44px] w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] px-3.5 py-2.5 text-base sm:text-sm text-zinc-900 dark:text-white focus:border-[#006BB6] dark:focus:border-sky-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                Product Division
              </label>
              <select
                value={divisionId}
                onChange={(e) => setDivisionId(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] px-3.5 py-2.5 text-base sm:text-sm text-zinc-900 dark:text-white focus:border-[#006BB6] dark:focus:border-sky-400 focus:outline-none"
              >
                {DIVISIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.number}. {d.shortTitle}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
              Order Notes / Delivery Schedule
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="List preferred dosage forms, quantities, or Karachi delivery block..."
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] px-3.5 py-2.5 text-base sm:text-sm text-zinc-900 dark:text-white focus:border-[#006BB6] dark:focus:border-sky-400 focus:outline-none resize-none"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <a
              href={COMPANY_INFO.phoneHref}
              className="min-h-[40px] text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-[#006BB6] dark:hover:text-sky-400 inline-flex items-center justify-center sm:justify-start gap-1.5"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Direct: {COMPANY_INFO.phone}</span>
            </a>

            <button
              type="submit"
              className="min-h-[44px] w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#006BB6] hover:bg-[#005899] dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 text-sm font-semibold cursor-pointer transition-colors"
            >
              Submit Request
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

export function DivisionModal({
  division,
  onClose,
  onInquire,
}: {
  division: DivisionItem | null;
  onClose: () => void;
  onInquire: (divisionId: string) => void;
}) {
  return (
    <ModalShell
      open={Boolean(division)}
      onClose={onClose}
      title={division ? `${division.number}. ${division.title}` : ''}
      subtitle={division ? `${division.category} · ${division.turnaround}` : undefined}
      maxWidth="max-w-2xl"
    >
      {division && (
        <div className="space-y-6">
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {division.description}
          </p>

          <div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2">
              Dosage & Packaging Formats
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-zinc-900 dark:text-zinc-100 border-t border-b border-zinc-200 dark:border-zinc-800 py-3">
              {division.dosageForms.map((form, i) => (
                <span key={form} className="inline-flex items-center gap-4">
                  <span>{form}</span>
                  {i < division.dosageForms.length - 1 && (
                    <span aria-hidden="true" className="text-zinc-400">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2.5">
              Representative Formulations
            </div>
            {/* Mobile Clean Stacked List (No Horizontal Table Scroll) */}
            <div className="sm:hidden divide-y divide-zinc-200/80 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
              {division.featuredSkus.map((sku) => (
                <div key={sku.name} className="py-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-medium text-sm text-zinc-900 dark:text-white leading-snug">
                      {sku.name}
                    </div>
                    <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                      {sku.form}
                    </div>
                  </div>
                  <div className="font-mono text-xs text-[#006BB6] dark:text-sky-400 tabular-nums shrink-0">
                    {sku.packSize}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden sm:block overflow-x-auto border-t border-b border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400">
                  <tr>
                    <th className="py-2.5 pr-4 font-semibold">Product Line</th>
                    <th className="py-2.5 px-4 font-semibold">Format</th>
                    <th className="py-2.5 pl-4 font-semibold text-right">Pack Size</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/80 dark:divide-zinc-800">
                  {division.featuredSkus.map((sku) => (
                    <tr key={sku.name}>
                      <td className="py-3 pr-4 font-medium text-zinc-900 dark:text-white">
                        {sku.name}
                      </td>
                      <td className="py-3 px-4 text-zinc-600 dark:text-zinc-300">
                        {sku.form}
                      </td>
                      <td className="py-3 pl-4 font-mono text-xs text-[#006BB6] dark:text-sky-400 text-right tabular-nums">
                        {sku.packSize}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <ShieldCheck className="h-4 w-4 text-[#006BB6] dark:text-sky-400 shrink-0" />
              <span>Full batch traceability & CoA available</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(division.id);
              }}
              className="min-h-[44px] w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#006BB6] hover:bg-[#005899] dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 text-sm font-semibold cursor-pointer transition-colors"
            >
              Request Quote for {division.shortTitle}
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function DirectionsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Directions & Gulshan-e-Iqbal Landmarks"
      subtitle={COMPANY_INFO.plusCode}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        <div className="overflow-hidden rounded-xl">
          <img
            src={COMPANY_INFO.mapScreenshotUrl}
            alt="Map showing NewGen International near Justice S.A. Rabbani Road in Gulshan-e-Iqbal Karachi"
            referrerPolicy="no-referrer"
            className="w-full h-52 sm:h-72 object-cover"
          />
        </div>

        <div className="space-y-2 border-t border-b border-zinc-200 dark:border-zinc-800 py-4">
          <div className="flex items-start gap-2.5">
            <MapPin className="h-4 w-4 text-[#006BB6] dark:text-sky-400 mt-0.5 shrink-0" />
            <div className="text-sm font-medium text-zinc-900 dark:text-white break-words">
              {COMPANY_INFO.address}
            </div>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 pl-6">
            Located off Justice S.A. Rabbani Road & Allama Shabbir Ahmed Usmani Road, adjacent to KMC Women Sports Complex and Disco Bakers, Block 3 Gulshan-e-Iqbal.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={copyAddress}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-200/75 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-sm font-semibold text-zinc-900 dark:text-zinc-100 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Address Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Full Address</span>
              </>
            )}
          </button>

          <a
            href={COMPANY_INFO.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#006BB6] dark:bg-zinc-100 text-white dark:text-zinc-950 text-sm font-semibold"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </ModalShell>
  );
}

export function WriteReviewModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [rating, setRating] = useState(5);
  const [reviewer, setReviewer] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewer.trim() || !comment.trim()) return;
    setSubmitted(true);
  };

  return (
    <ModalShell
      open={open}
      onClose={handleClose}
      title="Share Partner Feedback"
      subtitle="NewGen International · Google Maps Profile"
    >
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-6 text-center space-y-4"
        >
          <div className="mx-auto h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h4 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
            Thank You for Your Review
          </h4>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Your feedback has been recorded. You can also post directly on NewGen International’s Google Maps profile.
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="px-5 py-2 rounded-lg bg-[#006BB6] dark:bg-zinc-100 text-white dark:text-zinc-950 text-sm font-semibold cursor-pointer"
          >
            Close
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
              Your Rating
            </div>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-1 cursor-pointer transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= rating
                        ? 'fill-amber-500 text-amber-500'
                        : 'text-zinc-300 dark:text-zinc-700'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
              Your Name & Organization *
            </label>
            <input
              type="text"
              required
              value={reviewer}
              onChange={(e) => setReviewer(e.target.value)}
              placeholder="e.g. Dr. Ayesha Khan, Crescent Clinic"
              className="min-h-[44px] w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] px-3.5 py-2.5 text-base sm:text-sm text-zinc-900 dark:text-white focus:border-[#006BB6] dark:focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
              Experience with NewGen International *
            </label>
            <textarea
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Describe product quality, delivery speed, or support..."
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] px-3.5 py-2.5 text-base sm:text-sm text-zinc-900 dark:text-white focus:border-[#006BB6] dark:focus:border-sky-400 focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="min-h-[44px] w-full py-2.5 rounded-lg bg-[#006BB6] dark:bg-zinc-100 text-white dark:text-zinc-950 text-sm font-semibold cursor-pointer"
          >
            Submit Feedback
          </button>
        </form>
      )}
    </ModalShell>
  );
}
