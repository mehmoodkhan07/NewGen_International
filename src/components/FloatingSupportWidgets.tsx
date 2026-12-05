import { FormEvent, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ExternalLink,
  MapPin,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  COMPANY_STATS,
  DIVISIONS,
  FAQ_ITEMS,
  FORMULARY_CATALOG,
  LEADERSHIP_TEAM,
  QUALITY_STAGES,
  REGIONAL_CORRIDOR,
} from '../data/newgenData';

interface FloatingSupportWidgetsProps {
  onOpenQuote: (divisionId?: string) => void;
  onOpenDirections: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  actionType?: 'quote' | 'directions' | 'whatsapp';
  whatsappPreviewText?: string;
  isError?: boolean;
}

const OFFICIAL_WHATSAPP_DIGITS = '923218288172';

function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${OFFICIAL_WHATSAPP_DIGITS}?text=${encodeURIComponent(text)}`;
}

const DEFAULT_WA_INQUIRY =
  'Assalam-o-Alaikum NewGen International (NewGen Pharmaceuticals), I would like to inquire about wholesale supply and product availability.';

const QUICK_TOPICS = [
  { id: 'products', label: 'Products & SKUs' },
  { id: 'address', label: 'Address & Hours' },
  { id: 'team', label: 'Leadership & Coverage' },
  { id: 'quality', label: 'Quality & Cold-Chain' },
  { id: 'ordering', label: 'Ordering & FAQ' },
] as const;

const WA_PRESETS = [
  {
    label: 'Wholesale Quote',
    text: 'Assalam-o-Alaikum NewGen International, please share your wholesale formulary rate card and distributor pricing for our pharmacy.',
  },
  {
    label: 'Hospital Supply',
    text: 'Hello NewGen Pharmaceuticals desk, we would like to discuss scheduled institutional / clinic stock replenishment.',
  },
  {
    label: 'SKU Availability',
    text: 'Assalam-o-Alaikum, please confirm current batch availability and dispatch time for CardiGen / OsteoGen lines.',
  },
  {
    label: 'Office Visit',
    text: 'Hello, I would like to visit your A-559 Block 3 Gulshan-e-Iqbal Karachi hub to discuss a business partnership.',
  },
];

/**
 * Custom illustrated clinical pharmacist & formulation concierge SVG
 * tailored to NewGen Pharmaceuticals' brand palette.
 */
export function NewGenConciergeSvg({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ng-bg" x1="8" y1="6" x2="72" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#25AAE1" />
          <stop offset="55%" stopColor="#006BB6" />
          <stop offset="100%" stopColor="#003566" />
        </linearGradient>
        <linearGradient id="ng-coat" x1="40" y1="48" x2="40" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCEEFB" />
        </linearGradient>
        <linearGradient id="ng-cap" x1="56" y1="12" x2="70" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Outer Medallion */}
      <circle cx="40" cy="40" r="38" fill="url(#ng-bg)" />
      <circle cx="40" cy="40" r="36.2" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.4" />

      {/* Subtle Ambient Lab Ring */}
      <circle cx="40" cy="36" r="24" fill="#FFFFFF" fillOpacity="0.08" />

      {/* Lab Coat & Shoulders */}
      <path
        d="M15 71C17.5 57.5 27.5 51 40 51C52.5 51 62.5 57.5 65 71C58.5 75.5 49.6 78 40 78C30.4 78 21.5 75.5 15 71Z"
        fill="url(#ng-coat)"
      />
      {/* Tie / Inner Clinical Collar */}
      <path d="M35 51L40 62L45 51H35Z" fill="#006BB6" />
      <path d="M31 51.5L36.5 63.5L40 59" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M49 51.5L43.5 63.5L40 59" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Stethoscope Arc */}
      <path
        d="M27.5 55.5C27.5 63 33 67.5 40 67.5C47 67.5 52.5 63 52.5 55.5"
        stroke="#0284C7"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="52.5" cy="56" r="2.6" fill="#38BDF8" stroke="#003566" strokeWidth="1.2" />

      {/* Head & Face */}
      <rect x="35.5" y="43" width="9" height="9.5" rx="4.5" fill="#F6C6A5" />
      <circle cx="40" cy="32.5" r="13.5" fill="#FCD7BD" />

      {/* Hair */}
      <path
        d="M26.5 31C26.5 22.8 32.5 17 40.5 17C48.2 17 53.5 22.2 53.5 30.2C51.2 26.2 46.8 24.4 40 24.8C34.2 25.1 29.8 27 26.5 31Z"
        fill="#1E293B"
      />

      {/* Clinical Glasses */}
      <rect x="30.2" y="29.2" width="8" height="6.2" rx="2.4" fill="#FFFFFF" fillOpacity="0.35" stroke="#0F172A" strokeWidth="1.6" />
      <rect x="41.8" y="29.2" width="8" height="6.2" rx="2.4" fill="#FFFFFF" fillOpacity="0.35" stroke="#0F172A" strokeWidth="1.6" />
      <path d="M38.2 32.2H41.8" stroke="#0F172A" strokeWidth="1.6" />

      {/* Eyes & Warm Smile */}
      <circle cx="34.2" cy="32.4" r="1.15" fill="#0F172A" />
      <circle cx="45.8" cy="32.4" r="1.15" fill="#0F172A" />
      <path
        d="M36.3 38.6C37.4 40.1 42.6 40.1 43.7 38.6"
        stroke="#9A3412"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Headset Mic */}
      <path
        d="M26.5 33V36.5C26.5 39.8 29.2 41.8 34 42.2"
        stroke="#38BDF8"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="26.2" cy="33" r="2.3" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1" />

      {/* Floating Capsule & Medical Cross Accent Badge */}
      <g transform="translate(54, 11)">
        <rect x="0" y="0" width="16" height="16" rx="5" fill="#FFFFFF" />
        <path d="M8 3.5V12.5M3.5 8H12.5" stroke="#006BB6" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="13.5" cy="2.5" r="2.2" fill="url(#ng-cap)" />
      </g>
    </svg>
  );
}

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.98.58 3.83 1.58 5.39L2.2 22l4.75-1.24A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2Zm5.84 14.12c-.25.7-1.44 1.34-1.99 1.41-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.28-4.93-4.29-5.08-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.32.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.81 2.03.96.3.15.5.22.57.34.07.12.07.7-.18 1.4Z" />
    </svg>
  );
}

function renderInlineFormatting(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic opacity-90">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

function FormattedChatText({ content }: { content: string }) {
  const lines = content.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={idx} className="h-0.5" />;
        }
        const bulletMatch = trimmed.match(/^([*\-•])\s+(.*)$/);
        if (bulletMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-0.5">
              <span aria-hidden="true" className="opacity-70 select-none">
                •
              </span>
              <span className="min-w-0 flex-1">
                {renderInlineFormatting(bulletMatch[2])}
              </span>
            </div>
          );
        }
        return <div key={idx}>{renderInlineFormatting(line)}</div>;
      })}
    </div>
  );
}

function getQuickTopicReply(topicId: (typeof QUICK_TOPICS)[number]['id']): ChatMessage {
  switch (topicId) {
    case 'products':
      return {
        id: `topic-${Date.now()}`,
        role: 'assistant',
        content: [
          `NewGen Pharmaceuticals supplies 4 core divisions (${COMPANY_STATS[0].target}+ years, 48+ active therapeutic SKUs & 32+ nutraceutical blends):`,
          '',
          ...DIVISIONS.map((d) => `• ${d.number}. ${d.title} (${d.leadMetric} · ${d.turnaround})`),
          '',
          'Representative SKUs:',
          ...FORMULARY_CATALOG.slice(0, 6).map(
            (s) => `• ${s.code} — ${s.name}: ${s.dosageForm} (${s.packSize}, ${s.dispatchWindow})`
          ),
        ].join('\n'),
        actionType: 'quote',
        whatsappPreviewText:
          'Assalam-o-Alaikum NewGen International, please share your wholesale formulary & SKU availability list.',
      };
    case 'address':
      return {
        id: `topic-${Date.now()}`,
        role: 'assistant',
        content: [
          `${COMPANY_INFO.name} (${COMPANY_INFO.brandTitle})`,
          `Address: ${COMPANY_INFO.address}`,
          `Plus Code: ${COMPANY_INFO.plusCode}`,
          'Landmarks: Off Justice S.A. Rabbani Road & Allama Shabbir Ahmed Usmani Road, near KMC Women Sports Complex & Disco Bakers.',
          `Phone / WhatsApp: ${COMPANY_INFO.phone}`,
          `Hours: ${COMPANY_INFO.hours} (Same-day Karachi cutoff before 1:00 PM)`,
          `Google Maps Rating: ${COMPANY_INFO.rating} ★`,
        ].join('\n'),
        actionType: 'directions',
        whatsappPreviewText:
          'Hello NewGen International, I am planning to coordinate / visit your A-559 Block 3 Gulshan-e-Iqbal office.',
      };
    case 'team':
      return {
        id: `topic-${Date.now()}`,
        role: 'assistant',
        content: [
          'Executive Leadership & Field Desk:',
          ...LEADERSHIP_TEAM.map((m) => `• ${m.name} — ${m.role} (${m.focus})`),
          '',
          'Regional Coverage:',
          ...REGIONAL_CORRIDOR.map((r) => `• ${r.label}: ${r.value}`),
          '',
          `Partner Network: ${COMPANY_STATS[2].target}+ active pharmacies, private hospitals & clinics.`,
        ].join('\n'),
        actionType: 'whatsapp',
        whatsappPreviewText:
          'Hello NewGen International leadership & business development desk, I would like to discuss a distribution or institutional supply partnership.',
      };
    case 'quality':
      return {
        id: `topic-${Date.now()}`,
        role: 'assistant',
        content: [
          '4-Stage Quality Assurance & Cold-Chain Pipeline:',
          ...QUALITY_STAGES.map(
            (q) => `• Stage ${q.step} (${q.shortTitle}): ${q.title} — ${q.metricLabel}: ${q.metricValue}`
          ),
          '',
          'All shipments include batch numbers, manufacturing/expiry verification, tamper-evident master cartons, and Certificate of Analysis (CoA) documentation upon request.',
        ].join('\n'),
        actionType: 'quote',
      };
    case 'ordering':
      return {
        id: `topic-${Date.now()}`,
        role: 'assistant',
        content: FAQ_ITEMS.slice(0, 4)
          .map((f) => `• ${f.question}\n  ${f.answer}`)
          .join('\n\n'),
        actionType: 'quote',
        whatsappPreviewText:
          'Assalam-o-Alaikum NewGen International, we would like to onboard our pharmacy/clinic for supply orders.',
      };
  }
}

export function FloatingSupportWidgets({
  onOpenQuote,
  onOpenDirections,
}: FloatingSupportWidgetsProps) {
  const [chatOpen, setChatOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'whatsapp'>('chat');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // WhatsApp composer state
  const [waName, setWaName] = useState('');
  const [waFacility, setWaFacility] = useState('');
  const [waMessage, setWaMessage] = useState(DEFAULT_WA_INQUIRY);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Assalam-o-Alaikum! Welcome to NewGen International (NewGen Pharmaceuticals) in Gulshan-e-Iqbal, Karachi. Ask me about our active SKUs, wholesale quotes, quality protocols, leadership, or delivery timelines—or pick a quick topic below.',
    },
  ]);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chatOpen || activeTab !== 'chat') return;
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, loading, chatOpen, activeTab]);

  useEffect(() => {
    if (!chatOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChatOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chatOpen]);

  const composedWhatsAppText = useMemo(() => {
    const parts: string[] = [];
    if (waName.trim()) parts.push(`Name: ${waName.trim()}`);
    if (waFacility.trim()) parts.push(`Facility/Pharmacy: ${waFacility.trim()}`);
    parts.push(waMessage.trim() || DEFAULT_WA_INQUIRY);
    return parts.join('\n');
  }, [waName, waFacility, waMessage]);

  const directFabWhatsAppHref = useMemo(() => buildWhatsAppUrl(DEFAULT_WA_INQUIRY), []);
  const customWhatsAppHref = useMemo(
    () => buildWhatsAppUrl(composedWhatsAppText),
    [composedWhatsAppText]
  );

  const handleQuickTopic = (topicId: (typeof QUICK_TOPICS)[number]['id']) => {
    const label = QUICK_TOPICS.find((t) => t.id === topicId)?.label ?? topicId;
    const userMsg: ChatMessage = {
      id: `user-topic-${Date.now()}`,
      role: 'user',
      content: label,
    };
    const replyMsg = getQuickTopicReply(topicId);
    setMessages((prev) => [...prev, userMsg, replyMsg]);
  };

  const handleSendChat = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => !m.isError)
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            isError: true,
            content:
              data.error ||
              'Unable to reach the AI assistant right now. You can use the quick info topics above or send your inquiry directly via WhatsApp.',
            actionType: 'whatsapp',
            whatsappPreviewText: `Assalam-o-Alaikum NewGen International, I have a question: ${trimmed}`,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            role: 'assistant',
            content: data.reply as string,
            actionType: 'whatsapp',
            whatsappPreviewText: `Assalam-o-Alaikum NewGen International, following up on my website inquiry: "${trimmed}"`,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `neterr-${Date.now()}`,
          role: 'assistant',
          isError: true,
          content:
            'Network connection interrupted while contacting the AI desk. Please tap below to send your message directly on WhatsApp.',
          actionType: 'whatsapp',
          whatsappPreviewText: `Assalam-o-Alaikum NewGen International, I have a question: ${trimmed}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Expandable Chatbot & WhatsApp Support Drawer */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="NewGen International Assistant & WhatsApp Desk"
            className="fixed bottom-20 left-3 right-3 sm:left-auto sm:right-6 sm:w-[410px] max-h-[76dvh] z-50 flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 shadow-2xl"
          >
            {/* Header with Custom SVG Portrait */}
            <div className="bg-[#002D62] dark:bg-[#111113] text-white px-4 py-3.5 border-b border-white/10 dark:border-zinc-800 shrink-0">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="shrink-0">
                    <NewGenConciergeSvg className="h-11 w-11" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm sm:text-base font-bold text-white truncate">
                      NewGen Clinical Assistant
                    </div>
                    <div className="text-[11px] text-sky-200 dark:text-zinc-400 truncate">
                      Gulshan-e-Iqbal Desk · {COMPANY_INFO.phone}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  aria-label="Close assistant"
                  className="h-9 w-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Mode Switcher: AI Assistant vs Direct WhatsApp Sender */}
              <div className="mt-3 grid grid-cols-2 gap-1.5 bg-white/10 dark:bg-zinc-800/80 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setActiveTab('chat')}
                  className={`min-h-[34px] rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeTab === 'chat'
                      ? 'bg-white text-[#002D62] dark:bg-zinc-100 dark:text-zinc-950 shadow-xs'
                      : 'text-sky-100 hover:text-white'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Ask Assistant</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('whatsapp')}
                  className={`min-h-[34px] rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeTab === 'whatsapp'
                      ? 'bg-[#16A34A] text-white shadow-xs'
                      : 'text-sky-100 hover:text-white'
                  }`}
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>Send WhatsApp</span>
                </button>
              </div>
            </div>

            {activeTab === 'chat' ? (
              <>
                {/* Instant Quick Topics */}
                <div className="px-3.5 py-2.5 bg-sky-50/70 dark:bg-[#141416] border-b border-zinc-200/80 dark:border-zinc-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
                  {QUICK_TOPICS.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleQuickTopic(topic.id)}
                      className="min-h-[32px] px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-sky-200/80 dark:border-zinc-700 hover:border-[#006BB6] dark:hover:border-sky-400 text-[11px] font-semibold text-[#005596] dark:text-sky-300 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      {topic.label}
                    </button>
                  ))}
                </div>

                {/* Chat Message Feed */}
                <div
                  ref={scrollContainerRef}
                  className="flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3 bg-[#FAFAFA] dark:bg-[#111113]"
                >
                  {messages.map((msg) => {
                    const isUser = msg.role === 'user';
                    return (
                      <div
                        key={msg.id}
                        className={`flex items-end gap-2 ${
                          isUser ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        {!isUser && (
                          <NewGenConciergeSvg className="h-7 w-7 shrink-0 mb-0.5" />
                        )}

                        <div
                          className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed break-words ${
                            isUser
                              ? 'bg-[#006BB6] text-white rounded-br-sm'
                              : msg.isError
                              ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 border border-amber-200 dark:border-amber-800/60 rounded-bl-sm'
                              : 'bg-white dark:bg-[#1B1B1F] text-zinc-800 dark:text-zinc-100 border border-zinc-200/90 dark:border-zinc-800 rounded-bl-sm shadow-2xs'
                          }`}
                        >
                          <FormattedChatText content={msg.content} />

                          {!isUser && msg.actionType && (
                            <div className="mt-2.5 pt-2 border-t border-zinc-200/70 dark:border-zinc-700/70 flex flex-wrap items-center gap-2">
                              {msg.actionType === 'quote' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setChatOpen(false);
                                    onOpenQuote();
                                  }}
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#006BB6] dark:text-sky-400 hover:underline cursor-pointer"
                                >
                                  <span>Open Quote Form</span>
                                  <ArrowUpRight className="h-3 w-3" />
                                </button>
                              )}

                              {msg.actionType === 'directions' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setChatOpen(false);
                                    onOpenDirections();
                                  }}
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#006BB6] dark:text-sky-400 hover:underline cursor-pointer"
                                >
                                  <MapPin className="h-3 w-3" />
                                  <span>View Landmarks Map</span>
                                </button>
                              )}

                              {msg.whatsappPreviewText && (
                                <a
                                  href={buildWhatsAppUrl(msg.whatsappPreviewText)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#16A34A] dark:text-emerald-400 hover:underline"
                                >
                                  <WhatsAppIcon className="h-3 w-3" />
                                  <span>Send via WhatsApp</span>
                                  <ExternalLink className="h-2.5 w-2.5" />
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {loading && (
                    <div className="flex items-end gap-2 justify-start">
                      <NewGenConciergeSvg className="h-7 w-7 shrink-0" />
                      <div className="rounded-2xl rounded-bl-sm bg-white dark:bg-[#1B1B1F] border border-zinc-200/90 dark:border-zinc-800 px-3.5 py-2.5 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#006BB6] dark:bg-sky-400 animate-bounce" />
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#006BB6] dark:bg-sky-400 animate-bounce"
                          style={{ animationDelay: '150ms' }}
                        />
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#006BB6] dark:bg-sky-400 animate-bounce"
                          style={{ animationDelay: '300ms' }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Chat Input Form */}
                <form
                  onSubmit={handleSendChat}
                  className="p-3 bg-white dark:bg-[#18181B] border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2 shrink-0"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about SKUs, delivery, quotes..."
                    aria-label="Ask NewGen assistant a question"
                    className="min-h-[42px] flex-1 min-w-0 rounded-xl bg-zinc-100 dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-base sm:text-xs text-zinc-900 dark:text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#006BB6] dark:focus:border-sky-400"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    aria-label="Send message"
                    className="h-[42px] w-[42px] rounded-xl bg-[#006BB6] hover:bg-[#005899] disabled:opacity-45 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </>
            ) : (
              /* Custom WhatsApp Message Composer */
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#FAFAFA] dark:bg-[#111113]">
                <div className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  Compose your inquiry below and open WhatsApp directly with{' '}
                  <span className="font-mono font-semibold text-zinc-900 dark:text-white">
                    {COMPANY_INFO.phone}
                  </span>{' '}
                  pre-filled.
                </div>

                <div>
                  <div className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-1.5">
                    Quick Message Templates
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {WA_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setWaMessage(preset.text)}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:border-[#16A34A] text-[11px] font-medium text-zinc-800 dark:text-zinc-200 cursor-pointer transition-colors"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={waName}
                    onChange={(e) => setWaName(e.target.value)}
                    placeholder="Your Name (optional)"
                    className="min-h-[40px] rounded-lg bg-white dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-base sm:text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-[#16A34A]"
                  />
                  <input
                    type="text"
                    value={waFacility}
                    onChange={(e) => setWaFacility(e.target.value)}
                    placeholder="Pharmacy / Clinic Name"
                    className="min-h-[40px] rounded-lg bg-white dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-base sm:text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-[#16A34A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                    Message to Send *
                  </label>
                  <textarea
                    rows={3}
                    value={waMessage}
                    onChange={(e) => setWaMessage(e.target.value)}
                    className="w-full rounded-xl bg-white dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-base sm:text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-[#16A34A] resize-none"
                  />
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <a
                    href={customWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] w-full px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Send Message on WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="min-h-[40px] w-full px-4 py-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-mono font-semibold inline-flex items-center justify-center gap-1.5 tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#006BB6] dark:text-sky-400" />
                    <span>Call Direct: {COMPANY_INFO.phone}</span>
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Dock: Split left/right on mobile, aligned bottom-right on desktop */}
      <div className="fixed bottom-4 inset-x-3.5 sm:inset-x-auto sm:bottom-6 sm:right-6 z-40 flex items-center justify-between sm:justify-end sm:gap-2.5 pointer-events-none">
        {/* Direct Pre-Filled WhatsApp Chat FAB (Icon Only on All Screens, Bottom-Left on Mobile) */}
        <motion.a
          whileHover={{ y: -2, scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          href={directFabWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp with NewGen International (${COMPANY_INFO.phone})`}
          title={`WhatsApp Inquiry · ${COMPANY_INFO.phone}`}
          className="pointer-events-auto h-12 w-12 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-xl inline-flex items-center justify-center transition-colors"
        >
          <WhatsAppIcon className="h-6 w-6 shrink-0" />
        </motion.a>

        {/* Chatbot Widget Launcher with Custom SVG Image (Icon Only on Mobile) */}
        <motion.button
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={() => {
            setChatOpen((prev) => !prev);
            setActiveTab('chat');
          }}
          aria-label={chatOpen ? 'Close NewGen assistant' : 'Open NewGen clinical chatbot'}
          aria-expanded={chatOpen}
          className="pointer-events-auto h-12 w-12 sm:w-auto sm:pl-1.5 sm:pr-4 rounded-full bg-[#002D62] hover:bg-[#003E85] dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 shadow-xl inline-flex items-center justify-center sm:justify-start gap-2 cursor-pointer transition-colors"
        >
          <NewGenConciergeSvg className="h-10 w-10 sm:h-9 sm:w-9 shrink-0" />
          <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
            {chatOpen ? 'Close' : 'Ask NewGen'}
          </span>
        </motion.button>
      </div>
    </>
  );
}
