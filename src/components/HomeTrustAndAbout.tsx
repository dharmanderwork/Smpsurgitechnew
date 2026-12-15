import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  Sparkles,
  Award
} from 'lucide-react';
import { QUALITY_INSPECTION_IMAGE, FALLBACK_IMAGE } from '../data/products';

interface HomeTrustAndAboutProps {
  onNavigate: (view: string, categoryFilter?: string) => void;
}

interface CountUpNumberProps {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

const CountUpNumber: React.FC<CountUpNumberProps> = ({
  target,
  prefix = '',
  suffix = '',
  duration = 1200
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [displayValue, setDisplayValue] = useState<number>(target);

  useEffect(() => {
    if (!isInView) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    let startTime: number | null = null;
    let rafId: number;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out for calm luxury deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};

const AUTHORITY_METRICS = [
  {
    index: '01',
    kicker: 'Institutional Footprint',
    number: 480,
    prefix: '',
    suffix: '+',
    unit: '',
    title: 'Partner Hospitals & Cath Labs',
    caption: 'Active institutional consignment accounts'
  },
  {
    index: '02',
    kicker: 'Critical Response SLA',
    number: null,
    staticValue: '< 2–3',
    unit: 'Hrs',
    title: 'Emergency Dispatch Turnaround',
    caption: 'Direct courier to hospital cath lab suite'
  },
  {
    index: '03',
    kicker: 'Quality Compliance',
    number: 100,
    prefix: '',
    suffix: '%',
    unit: '',
    title: 'Cold-Chain & Sterile Barrier',
    caption: 'ISO 13485:2016 verified lot & UDI tracking'
  },
  {
    index: '04',
    kicker: 'OEM Alliances',
    number: 6,
    prefix: '',
    suffix: '',
    unit: 'Global OEMs',
    title: 'Authorized Channel Dealership',
    caption: 'Abbott · Cordis · Teleflex · St. Jude · J&J'
  }
];

const CORE_PILLARS = [
  {
    id: 'dispatch',
    number: '01',
    icon: Clock,
    title: '2–3 Hr Emergency Dispatch',
    spec: 'Priority Express SLA',
    description:
      'Dedicated priority express logistics delivering sterile coronary implants and rescue systems directly to hospital cath labs.'
  },
  {
    id: 'coldchain',
    number: '02',
    icon: ShieldCheck,
    title: 'Cold-Chain & UDI Assurance',
    spec: '15°C – 25°C Logged',
    description:
      '15°C–25°C temperature-controlled warehousing, barcode datalogging, and full regulatory DCGI/CDSCO compliance.'
  },
  {
    id: 'clinical',
    number: '03',
    icon: Sparkles,
    title: 'On-Site Clinical Support',
    spec: 'OCT · FFR · Impella',
    description:
      'Certified applications engineers assisting cath lab teams during live OCT imaging, CoroFlow FFR, and Impella pVAD cases.'
  },
  {
    id: 'metallurgy',
    number: '04',
    icon: Award,
    title: 'German Surgical Metallurgy',
    spec: '54–58 HRC · DIN 1.4021',
    description:
      'Certified DIN 1.4021 & Grade 5 Titanium micro-instruments with Rockwell 54-58 HRC hardness and electro-satin passivation.'
  }
];

export const HomeTrustAndAbout: React.FC<HomeTrustAndAboutProps> = ({ onNavigate }) => {
  const [activePillarId, setActivePillarId] = useState<string>('dispatch');

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* 1. ARCHITECTURAL AUTHORITY LEDGER (ICONIC STATS BAND) */}
      <section
        className="w-full bg-white border-b border-slate-200/90 relative overflow-hidden"
        aria-label="Key Institutional Metrics"
      >
        {/* Subtle animated champagne-cyan architectural hairline rule along the top */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'left' }}
          className="h-[2px] w-full bg-gradient-to-r from-slate-900 via-cyan-600 to-amber-400/80"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200/90">
            {AUTHORITY_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="group relative py-8 sm:py-10 lg:py-12 sm:px-6 lg:px-8 first:sm:pl-0 last:lg:pr-0 flex flex-col justify-between transition-colors hover:bg-slate-50/70"
              >
                {/* Luxury hover hairline accent along top of column */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-600 to-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />

                {/* Top Editorial Index & Descriptor */}
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 mb-5">
                  <span className="font-mono tabular-nums text-slate-400 group-hover:text-cyan-800 transition-colors">
                    {metric.index}
                  </span>
                  <span className="tracking-wide text-slate-500">{metric.kicker}</span>
                </div>

                {/* Monumental Metric Figure */}
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950 tabular-nums leading-none">
                    {metric.number !== null ? (
                      <CountUpNumber
                        target={metric.number}
                        prefix={metric.prefix}
                        suffix={metric.suffix}
                      />
                    ) : (
                      metric.staticValue
                    )}
                  </span>
                  {metric.unit && (
                    <span className="font-display text-lg sm:text-xl font-semibold text-cyan-800 tracking-tight">
                      {metric.unit}
                    </span>
                  )}
                </div>

                {/* Editorial Label & Subtext */}
                <div className="space-y-1">
                  <div className="text-sm font-bold text-slate-900 leading-snug">
                    {metric.title}
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {metric.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ICONIC EDITORIAL & BENTO SHOWCASE: ABOUT SMP SURGITECH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Top Asymmetric Editorial Manifesto */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-slate-200/90"
        >
          {/* Left Manifesto Title (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-cyan-900">
              <span className="h-px w-7 bg-gradient-to-r from-cyan-700 to-amber-500 shrink-0" />
              <span>Institutional Healthcare Distribution</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono text-slate-500 font-medium">ISO 13485:2016 Certified</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold text-slate-950 tracking-tight leading-[1.06] text-balance">
              About SMP Surgitech
            </h2>

            <p className="text-sm font-medium text-slate-500 max-w-md leading-relaxed">
              The precision clinical distribution bridge built for uninterrupted cardiac and surgical excellence.
            </p>
          </div>

          {/* Right Authoritative Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-base sm:text-lg text-slate-800 leading-relaxed font-normal">
              Founded as a high-reliability institutional healthcare distribution bridge,{' '}
              <strong className="font-bold text-slate-950">SMP Surgitech</strong> delivers world-class
              interventional cardiology, cardiac rhythm, and precision surgical technologies directly to
              hospital operating suites, catheterization laboratories, and critical care units.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              As an authorized institutional channel distributor for global pioneers—including{' '}
              <strong className="font-semibold text-slate-900">Abbott Vascular</strong>,{' '}
              <strong className="font-semibold text-slate-900">Cordis</strong>,{' '}
              <strong className="font-semibold text-slate-900">Teleflex</strong>,{' '}
              <strong className="font-semibold text-slate-900">St. Jude Medical</strong>, and{' '}
              <strong className="font-semibold text-slate-900">Johnson &amp; Johnson MedTech</strong>
              —SMP Surgitech maintains uninterrupted hospital consignments, rapid emergency courier dispatch,
              and complete sterile lot traceability, ensuring cardiac teams never face intra-operative
              stock-outs.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                onClick={() => onNavigate('about')}
                className="group px-6 py-3 bg-slate-950 hover:bg-cyan-950 text-white text-xs sm:text-sm font-bold rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Learn More About Our Operations</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                onClick={() => onNavigate('services')}
                className="group text-xs sm:text-sm font-bold text-slate-900 hover:text-cyan-800 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap py-2"
              >
                <span className="border-b border-slate-300 group-hover:border-cyan-700 pb-0.5 transition-colors">
                  Explore Cath Lab Services
                </span>
                <ArrowUpRight className="w-4 h-4 text-cyan-700 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Main Asymmetric Luxury Bento Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT MONOLITH (7 cols): Cleanroom Inspection & Quality Assurance Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-3xl overflow-hidden bg-[#040B16] border border-slate-800/90 flex flex-col justify-between group shadow-xl shadow-slate-950/10"
          >
            {/* 100% Unobstructed Cleanroom Photography Frame */}
            <div className="relative overflow-hidden bg-slate-950 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[340px]">
              <img
                src={QUALITY_INSPECTION_IMAGE}
                alt="SMP Surgitech Cleanroom Inspection & Quality Assurance Lab"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target && !target.src.includes('data:image')) {
                    target.src = FALLBACK_IMAGE;
                  }
                }}
              />
            </div>

            {/* Dedicated Obsidian Precision Inspection Dossier (Always cleanly below image) */}
            <div className="p-6 sm:p-8 lg:p-9 bg-[#040B16] text-white flex-1 flex flex-col justify-between space-y-6 border-t border-white/10">
              <div className="space-y-3">
                {/* Unboxed Luxury Metadata Line */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex items-center gap-2 text-cyan-300 font-semibold">
                    <span>ISO Class 7 Cleanroom Facility</span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="text-amber-300">Audited 2026</span>
                  </div>
                  <span className="text-slate-400 text-[11px]">
                    Quality Assurance Lab
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Optical Comparator &amp; Metallurgy Passivation
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                  100% pre-dispatch inspection of surgical tolerances, corrosion resistance, and sterile blister seals before every hospital consignment release.
                </p>
              </div>

              {/* Precision Standards Hairline Ledger */}
              <div className="pt-5 border-t border-white/10 grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <div className="text-[11px] text-slate-400">Active Consignments</div>
                  <div className="font-mono text-sm sm:text-base font-bold text-white tabular-nums">
                    480+ Hospitals
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] text-slate-400">Metallurgy Grade</div>
                  <div className="font-mono text-sm sm:text-base font-bold text-cyan-300 tabular-nums">
                    DIN 1.4021 / Ti-5
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] text-slate-400">Sterility Protocol</div>
                  <div className="font-mono text-sm sm:text-base font-bold text-emerald-400 tabular-nums">
                    SAL 10⁻⁶ · UDI
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT MONOLITH (5 cols): Interactive Editorial 4-Pillar Capability Index */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 flex flex-col justify-between overflow-hidden"
          >
            {/* Header Strip inside Capability Index */}
            <div className="px-6 sm:px-7 py-5 border-b border-slate-200/80 flex items-center justify-between bg-slate-50/70">
              <span className="text-xs font-bold text-slate-900 tracking-tight">
                Four Pillars of Clinical Reliability
              </span>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                01 — 04
              </span>
            </div>

            {/* Interactive 4-Pillar Hairline Stack */}
            <div className="divide-y divide-slate-200/80 flex-1 flex flex-col">
              {CORE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const isActive = activePillarId === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onMouseEnter={() => setActivePillarId(pillar.id)}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`relative w-full text-left px-6 sm:px-7 py-5 sm:py-6 flex-1 flex flex-col justify-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-700 ${
                      isActive ? 'bg-slate-50/90' : 'bg-white hover:bg-slate-50/50'
                    }`}
                  >
                    {/* Animated Luxury Top/Right Active Accent Indicator */}
                    {isActive && (
                      <motion.span
                        layoutId="aboutPillarActiveBar"
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-cyan-600 via-cyan-500 to-amber-400"
                      />
                    )}

                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          isActive
                            ? 'bg-slate-950 text-cyan-300'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>

                      <div className="space-y-1.5 min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display font-bold text-sm sm:text-[15px] text-slate-950 flex items-center gap-2">
                            <span className="font-mono text-[11px] text-slate-400 font-normal tabular-nums">
                              {pillar.number}.
                            </span>
                            <span>{pillar.title}</span>
                          </h4>
                          <span
                            className={`font-mono text-[11px] font-semibold transition-colors ${
                              isActive ? 'text-cyan-800' : 'text-slate-400'
                            }`}
                          >
                            {pillar.spec}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom Signature Institutional Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-[#040B16] border border-slate-800 px-6 sm:px-8 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-white"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
            <span className="font-semibold text-white">Zero-Stockout Assurance</span>
            <span aria-hidden="true" className="text-slate-600 hidden sm:inline">·</span>
            <span>CDSCO Form MD-41 Licensed</span>
            <span aria-hidden="true" className="text-slate-600 hidden sm:inline">·</span>
            <span>100% Lot &amp; UDI Hospital Traceability</span>
          </div>

          <button
            onClick={() => onNavigate('contact')}
            className="group text-xs font-bold text-cyan-300 hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Request Institutional Partnership Dossier</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </motion.div>
      </section>
    </div>
  );
};
