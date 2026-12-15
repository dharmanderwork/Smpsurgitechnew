import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  ShieldCheck,
  Stethoscope,
  FileCheck2,
  ScanBarcode,
  Star
} from 'lucide-react';
import { TESTIMONIALS, FALLBACK_IMAGE } from '../data/products';

interface HomeTestimonialsAndCtaProps {
  onNavigate: (view: string, categoryFilter?: string) => void;
}

const AUDIT_BENCHMARKS = [
  {
    label: 'Emergency Cath Lab Dispatch (< 3h)',
    score: '4.9',
    percentage: 0.98
  },
  {
    label: 'Cold-Chain Storage & UDI Batch Integrity',
    score: '5.0',
    percentage: 1.0
  },
  {
    label: 'Clinical Specialist Technical Assistance',
    score: '4.9',
    percentage: 0.98
  }
];

const PROCUREMENT_ASSURANCES = [
  {
    index: '01',
    icon: FileCheck2,
    title: 'Official CDSCO Form MD-41 Invoicing',
    detail: 'Authorized institutional billing, regulatory dossiers, and hospital tender documentation.'
  },
  {
    index: '02',
    icon: Stethoscope,
    title: 'Dedicated Field Clinical Engineer',
    detail: 'Certified cath lab specialists on standby for OCT imaging, CoroFlow, and acute cardiac cases.'
  },
  {
    index: '03',
    icon: ScanBarcode,
    title: 'Custom Laser Marking & UDI Serialization',
    detail: 'Hospital-specific surgical tray engraving with end-to-end sterile lot traceability.'
  }
];

const TESTIMONIAL_DURATION_MS = 7500;

function getDoctorInitials(name: string): string {
  const cleaned = name
    .replace(/^Dr\.\s*/i, '')
    .split(',')[0]
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'MD';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getShortDoctorName(name: string): string {
  const base = name.split(',')[0].trim();
  const parts = base.split(/\s+/);
  if (parts.length <= 2) return base;
  return `Dr. ${parts[parts.length - 1]}`;
}

export const HomeTestimonialsAndCta: React.FC<HomeTestimonialsAndCtaProps> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, TESTIMONIAL_DURATION_MS);

    return () => clearInterval(timer);
  }, [isPaused]);

  const activeTestimonial = TESTIMONIALS[activeIndex] || TESTIMONIALS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 5. CLINICAL EVALUATIONS & INSTITUTIONAL RATINGS SECTION */}
      <section
        className="w-full bg-white border-y border-slate-200/90 py-14 sm:py-20 lg:py-24 relative overflow-hidden"
        aria-label="Institutional Ratings and Clinical Testimonials"
      >
        {/* Subtle top calibrated hairline accent */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'left' }}
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-slate-900 via-cyan-600 to-amber-400/80"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
          {/* Asymmetric Editorial Header + Calibrated Audit Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-end pb-8 sm:pb-10 border-b border-slate-200/90"
          >
            {/* Left Editorial Manifesto (7 cols) */}
            <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-cyan-900">
                <span className="h-px w-7 bg-gradient-to-r from-cyan-700 to-amber-500 shrink-0" />
                <span>Verified Hospital Evaluations</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="font-mono text-slate-500 font-medium tabular-nums">
                  520+ Annual Audits
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-slate-950 tracking-tight leading-[1.1] text-balance">
                Institutional Ratings &amp; Clinical Testimonials
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Direct clinical evaluations from chief interventional cardiologists, cardiothoracic surgery directors, and cath lab procurement superintendents across our partner hospital network.
              </p>
            </div>

            {/* Right Precision Clinical Audit Benchmark Panel (5 cols) */}
            <div className="lg:col-span-5 rounded-2xl bg-[#040B16] text-white p-5 sm:p-7 border border-slate-800/90 space-y-5">
              <div className="flex items-end justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <div className="text-[11px] font-medium text-slate-400 mb-1">
                    Composite Hospital Index
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight tabular-nums leading-none">
                      4.96
                    </span>
                    <span className="font-mono text-sm text-slate-400 tabular-nums">/ 5.0</span>
                  </div>
                </div>

                <div className="text-right space-y-1.5 shrink-0">
                  <div className="inline-flex items-center justify-end gap-0.5 text-amber-300" aria-label="Rated 4.96 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                    ))}
                  </div>
                  <div className="flex items-center justify-end gap-1.5 text-[11px] font-mono text-cyan-300">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Cath Lab Verified</span>
                  </div>
                </div>
              </div>

              {/* Calibrated Progress Bars (Readable without truncation on mobile) */}
              <div className="space-y-3.5">
                {AUDIT_BENCHMARKS.map((item, idx) => (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex items-start justify-between gap-3 text-xs leading-snug">
                      <span className="text-slate-300 min-w-0">{item.label}</span>
                      <span className="font-mono font-bold text-white tabular-nums shrink-0">
                        {item.score}
                      </span>
                    </div>
                    <div className="h-[3px] w-full bg-white/10 overflow-hidden rounded-full">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: item.percentage }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.85,
                          delay: 0.15 + idx * 0.1,
                          ease: [0.16, 1, 0.3, 1]
                        }}
                        style={{ transformOrigin: 'left' }}
                        className="h-full w-full bg-gradient-to-r from-cyan-400 to-amber-300"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Mobile & Tablet Quick Clinician Selector Strip (Always immediately adjacent to quote) */}
          <div className="lg:hidden -mx-4 px-4 overflow-x-auto scrollbar-none">
            <div className="flex items-stretch gap-2 w-max pb-1" role="tablist" aria-label="Select physician testimonial">
              {TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`mobile-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveIndex(idx);
                      setIsPaused(true);
                    }}
                    className={`relative px-3.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer shrink-0 min-h-[44px] flex items-center gap-2.5 ${
                      isActive
                        ? 'bg-[#040B16] text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-cyan-300 font-bold' : 'text-slate-400'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-semibold whitespace-nowrap">
                      {getShortDoctorName(item.authorName)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 12-Column Clinical Spotlight Stage */}
          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* LEFT STAGE (7 cols): Editorial Featured Physician Endorsement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-slate-50/80 border border-slate-200/90 flex flex-col justify-between overflow-hidden relative"
            >
              {/* Top Stage Metadata Bar (Cleanly responsive across 320px+ screens) */}
              <div className="px-5 sm:px-9 py-4 sm:py-5 border-b border-slate-200/80 flex items-center justify-between gap-3 bg-white">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-mono text-cyan-800 font-bold tabular-nums shrink-0">
                      {String(activeIndex + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="font-semibold text-slate-900 leading-snug">
                      {activeTestimonial.specialty}
                    </span>
                    <span aria-hidden="true" className="text-slate-300 hidden sm:inline">·</span>
                    <span className="text-slate-500 hidden sm:inline">
                      {activeTestimonial.date}
                    </span>
                  </div>
                </div>

                {/* Touch-Friendly Navigation Arrows (>= 44px on mobile) */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous clinical testimonial"
                    className="w-11 h-11 sm:w-9 sm:h-9 rounded-lg border border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50 text-slate-700 hover:text-slate-950 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next clinical testimonial"
                    className="w-11 h-11 sm:w-9 sm:h-9 rounded-lg border border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50 text-slate-700 hover:text-slate-950 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Animated Quote & Physician Attribution Body */}
              <div className="p-5 sm:p-9 lg:p-10 flex-1 flex flex-col justify-between min-h-[250px] sm:min-h-[320px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTestimonial.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 flex flex-col justify-between space-y-6 sm:space-y-8"
                  >
                    <div className="space-y-4 sm:space-y-5">
                      <div className="flex items-center justify-between gap-4">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-950 text-cyan-300 flex items-center justify-center shrink-0">
                          <Quote className="w-4 h-4" />
                        </div>
                        <div className="flex items-center gap-1 text-amber-500">
                          {[...Array(activeTestimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          ))}
                          <span className="ml-1.5 font-mono text-xs font-bold text-slate-900 tabular-nums">
                            {activeTestimonial.rating}.0
                          </span>
                        </div>
                      </div>

                      <blockquote className="font-display text-base sm:text-xl lg:text-[1.42rem] font-medium text-slate-900 leading-[1.58] sm:leading-[1.52] tracking-[-0.01em]">
                        &ldquo;{activeTestimonial.comment}&rdquo;
                      </blockquote>
                    </div>

                    {/* Attributable Clinical Credentials (Full text readable on mobile) */}
                    <div className="pt-5 sm:pt-6 border-t border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#040B16] text-white font-display font-bold text-xs sm:text-sm flex items-center justify-center shrink-0 tracking-wide border border-slate-800">
                          {getDoctorInitials(activeTestimonial.authorName)}
                        </div>
                        <div className="min-w-0 space-y-0.5">
                          <div className="font-display font-bold text-sm sm:text-base text-slate-950 leading-snug">
                            {activeTestimonial.authorName}
                          </div>
                          <div className="text-xs font-semibold text-cyan-900 leading-snug">
                            {activeTestimonial.designation}
                          </div>
                          <div className="text-xs text-slate-500 leading-snug">
                            {activeTestimonial.institution}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 pt-1 sm:pt-0 text-[11px] font-mono shrink-0">
                        <span className="text-slate-400 sm:hidden">{activeTestimonial.date}</span>
                        <span className="text-emerald-700 font-semibold inline-flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Verified Account</span>
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Calibrated Auto-Advance Progress Hairline */}
              <div className="h-[3px] w-full bg-slate-200/70 overflow-hidden">
                <motion.div
                  key={`${activeTestimonial.id}-${isPaused ? 'paused' : 'play'}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isPaused ? 0.35 : 1 }}
                  transition={{
                    duration: isPaused ? 0.2 : TESTIMONIAL_DURATION_MS / 1000,
                    ease: 'linear'
                  }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full bg-gradient-to-r from-cyan-600 via-cyan-500 to-amber-400"
                />
              </div>
            </motion.div>

            {/* RIGHT DIRECTORY INDEX (Desktop 5 cols): All 5 Verified Clinicians */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:flex lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 flex-col overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-200/80 flex items-center justify-between bg-slate-50/70">
                <span className="text-xs font-bold text-slate-900 tracking-tight">
                  Clinical Advisory &amp; Partner Voices
                </span>
                <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                  01 — 0{TESTIMONIALS.length}
                </span>
              </div>

              <div className="divide-y divide-slate-200/80 flex-1 flex flex-col">
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`relative w-full text-left px-6 py-4 flex-1 flex items-center justify-between gap-4 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-700 ${
                        isActive ? 'bg-slate-50' : 'bg-white hover:bg-slate-50/60'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeClinicalTestimonialRule"
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-cyan-600 via-cyan-500 to-amber-400"
                        />
                      )}

                      <div className="flex items-start gap-3.5 min-w-0">
                        <span
                          className={`font-mono text-[11px] tabular-nums pt-0.5 shrink-0 transition-colors ${
                            isActive ? 'text-cyan-800 font-bold' : 'text-slate-400'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`font-display text-xs sm:text-[13px] font-bold truncate transition-colors ${
                              isActive ? 'text-slate-950' : 'text-slate-800'
                            }`}
                          >
                            {item.authorName}
                          </div>
                          <div className="text-[11px] text-cyan-900 font-medium truncate mt-0.5">
                            {item.specialty}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate mt-0.5">
                            {item.institution}
                          </div>
                        </div>
                      </div>

                      <ArrowRight
                        className={`w-3.5 h-3.5 shrink-0 transition-all duration-200 ${
                          isActive
                            ? 'text-cyan-700 translate-x-0 opacity-100'
                            : 'text-slate-300 -translate-x-1 opacity-60'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. FLAGSHIP INSTITUTIONAL PROCUREMENT CTA SHOWCASE */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Institutional Sales and Tender Desk"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#040B16] border border-slate-800/90 text-white shadow-2xl shadow-slate-950/20"
        >
          {/* Animated Champagne-Cyan Architectural Top Hairline */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="relative z-20 h-[2px] w-full bg-gradient-to-r from-cyan-400 via-amber-300/90 to-cyan-500/40"
          />

          {/* Atmospheric Full-Bleed Medical Background with Subtle Motion */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <motion.img
              src="/assets/aistudio/Futuristic_Cardiology_Technology_Banner_8ebda1d9.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              initial={{ scale: 1.08, opacity: 0.22 }}
              whileInView={{ scale: 1.02, opacity: 0.3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target && !target.src.includes('data:image')) {
                  target.src = FALLBACK_IMAGE;
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#040B16]/96 via-[#040B16]/88 to-[#040B16]/78" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#040B16] via-transparent to-[#040B16]/40" />
          </div>

          {/* Main Asymmetric 12-Column Editorial CTA Layout */}
          <div className="relative z-10 p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* LEFT 7 COLS: Headline, Narrative & Primary Conversion Controls */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-cyan-300">
                <span className="h-px w-8 bg-gradient-to-r from-amber-300/90 to-cyan-400 shrink-0" />
                <span>B2B Institutional Sales &amp; Tender Desk</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="font-mono text-slate-300 font-normal">ISO 13485:2016</span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl lg:text-[3rem] font-extrabold text-white tracking-tight leading-[1.09] text-balance">
                Request a Direct{' '}
                <span className="bg-gradient-to-r from-white via-cyan-100 to-amber-200 bg-clip-text text-transparent">
                  Institutional Quotation.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Hospital procurement committees, cath lab directors, and healthcare institutions can initiate direct tender pricing, technical product dossiers, and sterile consignment onboarding directly with our institutional desk.
              </p>

              {/* Focused Action Pair (Full-width touch-friendly on mobile) */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 pt-1 sm:pt-2">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => onNavigate('contact')}
                  className="group px-6 sm:px-7 py-3.5 sm:py-4 bg-white hover:bg-cyan-50 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-slate-950/50 transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap min-h-[44px]"
                >
                  <span>Connect With Procurement Desk</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>

                <button
                  type="button"
                  onClick={() => onNavigate('rfq')}
                  className="group px-6 py-3.5 sm:py-4 bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md text-white font-semibold text-xs sm:text-sm rounded-xl border border-white/15 hover:border-cyan-300/40 transition-all inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap min-h-[44px]"
                >
                  <span>Open RFQ Tender Portal</span>
                  <ArrowUpRight className="w-4 h-4 text-cyan-300 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>

              {/* Quiet Assurance Metadata Line */}
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-mono text-slate-400">
                <span>Direct Tender Response &lt; 2 Hrs</span>
                <span aria-hidden="true" className="text-slate-700">·</span>
                <span>Zero-Stockout Hospital Consignment</span>
                <span aria-hidden="true" className="text-slate-700">·</span>
                <span>100% Lot Traceability</span>
              </div>
            </div>

            {/* RIGHT 5 COLS: Architectural Institutional Assurance Ledger */}
            <div className="lg:col-span-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 divide-y divide-white/10 overflow-hidden">
              {PROCUREMENT_ASSURANCES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.index}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.12 + idx * 0.09,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    className="group p-5 sm:p-6 flex items-start gap-4 hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/10 text-cyan-300 flex items-center justify-center shrink-0 group-hover:border-cyan-400/40 group-hover:text-amber-200 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-amber-300/90 tabular-nums">
                          {item.index}.
                        </span>
                        <h3 className="font-display font-bold text-sm text-white">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-300/90 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
