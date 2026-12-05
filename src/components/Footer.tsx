import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import {
  COMPANY_INFO,
  LEADERSHIP_TEAM,
} from '../data/newgenData';
import { scrollToSection } from './Navbar';

interface FooterProps {
  onOpenQuote: () => void;
}

const FOOTER_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Our Products' },
  { id: 'facilities', label: 'Facilities & Licensing' },
  { id: 'quality', label: 'Quality & Cold-Chain' },
  { id: 'reviews', label: 'Google Reviews' },
  { id: 'faq', label: 'Client FAQ' },
];

export function Footer({ onOpenQuote }: FooterProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <footer className="bg-[#051226] dark:bg-[#0B0B0D] text-zinc-300 border-t border-[#0C2447] dark:border-zinc-800">
      {/* Subtle Top Gradient Hairline */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#25AAE1]/50 to-transparent"
      />

      {/* Top Pre-Footer Action Strip */}
      <div className="border-b border-white/10 dark:border-zinc-800/90">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 py-8 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-300 dark:text-sky-400">
              <span className="inline-flex items-center gap-1 text-amber-400 font-mono">
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                <span>{COMPANY_INFO.rating}</span>
              </span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span>Gulshan-e-Iqbal Wholesale & Institutional Desk</span>
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-white tracking-tight text-balance">
              Ready to coordinate pharmacy, clinic, or hospital stock?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5 shrink-0">
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={onOpenQuote}
              className="min-h-[44px] flex-1 sm:flex-none px-5 py-2.5 rounded-lg bg-[#2589D8] hover:bg-[#1974BE] dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Request Supply Quote
            </motion.button>

            <a
              href={COMPANY_INFO.phoneHref}
              className="min-h-[44px] flex-1 sm:flex-none px-4 py-2.5 rounded-lg bg-white/8 hover:bg-white/14 text-white text-xs sm:text-sm font-mono font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-sky-300 shrink-0" />
              <span>{COMPANY_INFO.phone}</span>
            </a>

            <a
              href={COMPANY_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-1 text-sky-200 hover:text-white text-xs sm:text-sm font-medium inline-flex items-center gap-1 transition-colors whitespace-nowrap hover:underline"
            >
              <span>Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main 4-Column Architectural Grid */}
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Brand Crest & Positioning */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('top');
              }}
              className="inline-flex items-center gap-3 group"
            >
              <div className="h-12 w-12 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-sm shrink-0">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="NewGen Pharmaceuticals logo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="font-display font-bold text-base sm:text-lg text-white leading-tight group-hover:text-sky-300 transition-colors">
                  {COMPANY_INFO.name}
                </div>
                <div className="text-xs font-medium text-sky-300 dark:text-sky-400">
                  {COMPANY_INFO.brandTitle}
                </div>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-xs">
              Prescription therapeutics, nutraceuticals, and scheduled institutional medical stock across Karachi & Sindh.
            </p>

            <div className="text-xs text-zinc-400 font-medium">
              Karachi HQ · Sindh Network · Dubai, UAE Link
            </div>
          </div>

          {/* Explore Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <div className="font-display text-sm font-semibold text-white">
              Navigation
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-1 text-xs sm:text-sm text-zinc-400">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="inline-flex items-center min-h-[34px] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Leadership & Field Desk */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-display text-sm font-semibold text-white">
              Leadership & Field Team
            </div>
            <div className="space-y-3">
              {LEADERSHIP_TEAM.map((person) => (
                <div
                  key={person.name}
                  className="border-b border-white/10 dark:border-zinc-800/80 pb-2.5 last:border-b-0 last:pb-0"
                >
                  <div className="text-xs sm:text-sm font-semibold text-zinc-100">
                    {person.name}
                  </div>
                  <div className="text-xs text-sky-300/90 dark:text-sky-400">
                    {person.role}
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">
                    {person.focus}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Karachi Office & Direct Details */}
          <div className="lg:col-span-3 space-y-3.5">
            <div className="font-display text-sm font-semibold text-white">
              Karachi Hub & Hours
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-zinc-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-sky-300 shrink-0 mt-0.5" />
                <div className="space-y-1.5 min-w-0">
                  <p className="leading-relaxed text-zinc-300">
                    {COMPANY_INFO.address}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] text-zinc-400">
                      Plus Code: {COMPANY_INFO.plusCode.split(' ')[0]}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-white cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-sky-300 shrink-0" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono font-semibold text-zinc-200 hover:text-sky-300 transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-sky-300 shrink-0" />
                <span>{COMPANY_INFO.hours}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 dark:border-zinc-800/90 bg-[#030C1A] dark:bg-[#08080A]">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 pt-4 pb-20 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-zinc-500">
          <span>
            © {new Date().getFullYear()} {COMPANY_INFO.name} ({COMPANY_INFO.brandTitle}). All rights reserved.
          </span>
          <span>A-559, Block 3 Gulshan-e-Iqbal, Karachi · Pakistan</span>
        </div>
      </div>
    </footer>
  );
}
