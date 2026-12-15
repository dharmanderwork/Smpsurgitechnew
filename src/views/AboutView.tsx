import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CATHLAB_OCT_IMAGE,
  QUALITY_INSPECTION_IMAGE,
  DEALER_BRANDS,
  FALLBACK_IMAGE
} from '../data/products';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Clock,
  Stethoscope,
  Award,
  Check
} from 'lucide-react';

interface AboutViewProps {
  onNavigate: (view: string, categoryFilter?: string) => void;
}

const CORPORATE_LEDGER = [
  {
    index: '01',
    kicker: 'Hospital Footprint',
    value: '480+',
    unit: '',
    title: 'Partner Hospitals & Cath Labs',
    caption: 'Active institutional consignment accounts'
  },
  {
    index: '02',
    kicker: 'Channel Partnerships',
    value: '06',
    unit: 'OEMs',
    title: 'Global Manufacturer Alliances',
    caption: '100% factory-sealed authentic inventory'
  },
  {
    index: '03',
    kicker: 'Thermal Control',
    value: '15–25',
    unit: '°C',
    title: 'Cold-Chain & UDI Surveillance',
    caption: 'Electronic datalogged sterile warehousing'
  },
  {
    index: '04',
    kicker: 'Regulatory Status',
    value: 'MD-41',
    unit: '',
    title: 'CDSCO Licensed Distribution',
    caption: 'ISO 13485:2016 & MDR 2017 compliant'
  }
];

const SUPPLY_CHAIN_PILLARS = [
  {
    id: 'dispatch',
    index: '01',
    icon: Clock,
    title: 'Emergency Dispatch SLA',
    metric: '2–3 Hours',
    description:
      'Priority sterile logistics delivering coronary implants and circulatory rescue systems directly to hospital cath lab suites.'
  },
  {
    id: 'coldchain',
    index: '02',
    icon: ShieldCheck,
    title: 'Cold-Chain & Traceability',
    metric: '15°C – 25°C',
    description:
      'Continuous electronic temperature datalogging, barcoded UDI batch surveillance, and full CDSCO Form MD-41 regulatory governance.'
  },
  {
    id: 'clinical',
    index: '03',
    icon: Stethoscope,
    title: 'On-Site Clinical Engineers',
    metric: '24/7 Support',
    description:
      'Factory-certified applications specialists assisting cath lab teams during live OCT imaging, FFR physiology, and Impella pVAD cases.'
  },
  {
    id: 'oems',
    index: '04',
    icon: Award,
    title: 'Direct Global OEM Channels',
    metric: '6 Global Brands',
    description:
      '100% authentic factory-sealed inventory sourced directly from global cardiovascular and precision surgical pioneers.'
  }
];

const QA_STANDARDS = [
  {
    label: 'Regulatory Licensing',
    value: 'CDSCO Form MD-41 · MDR 2017'
  },
  {
    label: 'Quality Management',
    value: 'ISO 13485:2016 Audited QMS'
  },
  {
    label: 'Surgical Metallurgy',
    value: 'DIN 1.4021 & Grade 5 Titanium'
  },
  {
    label: 'Sterility & Tracking',
    value: 'SAL 10⁻⁶ · GS1 2D UDI Matrix'
  }
];

const QA_CHECKPOINTS = [
  'Optical comparator micro-tolerance inspection on every surgical tray',
  'ASTM A967 electro-satin passivation for autoclave corrosion immunity',
  '100% sterile blister seal and lot expiry verification prior to release',
  'Dedicated hospital-specific laser serialization and consignment logs'
];

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  const [activePillarId, setActivePillarId] = useState<string>('dispatch');

  return (
    <div className="pb-20 sm:pb-24 space-y-16 sm:space-y-24">
      {/* 1. FULL-BLEED EDITORIAL OBSIDIAN HERO + FLUSH AUTHORITY LEDGER */}
      <div>
        <section
          className="relative w-full overflow-hidden bg-[#030914] text-white min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] flex items-center"
          aria-label="About SMP Surgitech"
        >
          {/* Full-Bleed Atmospheric Cardiology Visual */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <motion.img
              src="/assets/aistudio/Advanced_Cardiac_Care_Technology_2922fc1e.png"
              alt="Precision cardiovascular technology and surgical instruments"
              referrerPolicy="no-referrer"
              initial={{ scale: 1.06, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 0.48 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full object-cover object-right lg:object-center"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target && !target.src.includes('data:image')) {
                  target.src = FALLBACK_IMAGE;
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030914] via-[#030914]/78 to-[#030914]/35 lg:bg-gradient-to-r lg:from-[#030914]/96 lg:via-[#030914]/78 lg:to-[#030914]/25" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030914] to-transparent" />
          </div>

          {/* Center Editorial Stage */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl space-y-5 sm:space-y-6"
            >
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-medium text-cyan-200/90">
                <span className="h-px w-8 bg-gradient-to-r from-amber-300/90 to-cyan-400 shrink-0" />
                <span>Corporate Profile &amp; Clinical Stewardship</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="font-mono text-slate-300">ISO 13485:2016</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.7rem] font-extrabold text-white tracking-tight leading-[1.07] text-balance">
                Precision Cardiology &amp;{' '}
                <span className="bg-gradient-to-r from-white via-cyan-100 to-amber-200 bg-clip-text text-transparent">
                  Surgical Distribution.
                </span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-200/90 leading-relaxed max-w-xl">
                An authorized institutional healthcare bridge delivering global interventional cardiology devices, hemodynamic assist consoles, and German-grade surgical instrumentation to modern hospital suites.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="group px-6 py-3.5 bg-white hover:bg-cyan-50 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-colors shadow-lg shadow-slate-950/40 inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap min-h-[44px]"
                >
                  <span>Explore Cath Lab Services</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/15 backdrop-blur-md text-white font-semibold text-xs sm:text-sm rounded-xl border border-white/20 hover:border-white/35 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap min-h-[44px]"
                >
                  <span>Contact Procurement Desk</span>
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Flush Architectural Credential Ledger */}
        <section
          className="w-full bg-white border-b border-slate-200/90"
          aria-label="Institutional Credentials"
        >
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
              {CORPORATE_LEDGER.map((item, idx) => (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.07,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="group relative py-7 sm:py-9 sm:px-6 lg:px-8 first:sm:pl-0 last:lg:pr-0 flex flex-col justify-between transition-colors hover:bg-slate-50/70"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-600 to-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  />

                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 mb-4">
                    <span className="font-mono tabular-nums group-hover:text-cyan-800 transition-colors">
                      {item.index}
                    </span>
                    <span className="text-slate-500">{item.kicker}</span>
                  </div>

                  <div className="flex items-baseline gap-1.5 mb-2.5">
                    <span className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 tabular-nums leading-none">
                      {item.value}
                    </span>
                    {item.unit && (
                      <span className="font-display text-base sm:text-lg font-semibold text-cyan-800">
                        {item.unit}
                      </span>
                    )}
                  </div>

                  <div className="space-y-0.5">
                    <div className="text-sm font-bold text-slate-900">{item.title}</div>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.caption}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 2. ASYMMETRIC PURPOSE MANIFESTO + INFRASTRUCTURE BENTO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Editorial Purpose Manifesto */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-end pb-9 border-b border-slate-200/90"
        >
          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-cyan-900">
              <span className="h-px w-7 bg-gradient-to-r from-cyan-700 to-amber-500 shrink-0" />
              <span>Our Purpose &amp; Mission</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-[1.09] text-balance">
              Advancing Acute Coronary Care &amp; Surgical Precision.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              Founded to bridge the critical divide between world-renowned medical technology innovators and front-line cardiac teams,{' '}
              <strong className="font-bold text-slate-950">SMP Surgitech</strong> ensures hospitals and catheterization laboratories maintain uninterrupted access to life-saving cardiovascular systems.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              As an authorized institutional channel partner for{' '}
              <strong className="font-semibold text-slate-900">Abbott (Vascular Division)</strong>,{' '}
              <strong className="font-semibold text-slate-900">Cordis</strong>,{' '}
              <strong className="font-semibold text-slate-900">Teleflex</strong>,{' '}
              <strong className="font-semibold text-slate-900">St. Jude Medical</strong>,{' '}
              <strong className="font-semibold text-slate-900">J&amp;J MedTech</strong>, and{' '}
              <strong className="font-semibold text-slate-900">Pocket ECG</strong>, we uphold rigorous global standards in cold-chain warehousing, UDI batch traceability, and emergency consignment fulfillment.
            </p>
          </div>
        </motion.div>

        {/* 12-Col Luxury Bento: Unobstructed Cath Lab Monolith + Interactive Supply Chain Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT 7 COLS: Unobstructed Clinical Visual & Logistics Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl sm:rounded-3xl overflow-hidden bg-[#040B16] border border-slate-800/90 flex flex-col justify-between group shadow-xl shadow-slate-950/10"
          >
            {/* 100% Unobstructed Photography Frame */}
            <div className="relative overflow-hidden bg-slate-950 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[340px]">
              <img
                src={CATHLAB_OCT_IMAGE}
                alt="Cardiac catheterization laboratory clinical support and imaging"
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

            {/* Dedicated Obsidian Dossier Cleanly Below Image */}
            <div className="p-6 sm:p-8 lg:p-9 bg-[#040B16] text-white flex-1 flex flex-col justify-between space-y-6 border-t border-white/10">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex items-center gap-2 text-cyan-300 font-semibold">
                    <span>Institutional Supply Chain Architecture</span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="text-amber-300">Zero Stock-Out</span>
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Cath Lab Logistics &amp; Consignment Excellence
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                  Dedicated temperature-controlled warehousing, barcoded lot serialization, and priority express dispatch straight into cardiac catheterization suites and operating rooms.
                </p>
              </div>

              {/* Precision Regulatory Hairline Footer */}
              <div className="pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <div className="text-[11px] text-slate-400">Regulatory License</div>
                  <div className="font-mono text-sm font-bold text-white">CDSCO MD-41</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] text-slate-400">Quality System</div>
                  <div className="font-mono text-sm font-bold text-cyan-300">ISO 13485:2016</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] text-slate-400">Consignment Model</div>
                  <div className="font-mono text-sm font-bold text-emerald-400">Pay-Per-Use</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT 5 COLS: Interactive 4-Pillar Operational Architecture */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 flex flex-col justify-between overflow-hidden"
          >
            <div className="px-6 py-4 sm:py-5 border-b border-slate-200/80 flex items-center justify-between bg-slate-50/70">
              <span className="text-xs font-bold text-slate-900">
                Operational Standards
              </span>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                01 — 04
              </span>
            </div>

            <div className="divide-y divide-slate-200/80 flex-1 flex flex-col">
              {SUPPLY_CHAIN_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const isActive = activePillarId === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onMouseEnter={() => setActivePillarId(pillar.id)}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`relative w-full text-left px-6 py-5 sm:py-6 flex-1 flex flex-col justify-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-700 ${
                      isActive ? 'bg-slate-50/90' : 'bg-white hover:bg-slate-50/50'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="aboutPagePillarActiveRule"
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-cyan-600 via-cyan-500 to-amber-400"
                      />
                    )}

                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-[#040B16] text-cyan-300'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>

                      <div className="space-y-1.5 min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display font-bold text-sm text-slate-950 flex items-center gap-1.5">
                            <span className="font-mono text-[11px] text-slate-400 font-normal tabular-nums">
                              {pillar.index}.
                            </span>
                            <span>{pillar.title}</span>
                          </h4>
                          <span
                            className={`font-mono text-[11px] font-semibold tabular-nums transition-colors ${
                              isActive ? 'text-cyan-800' : 'text-slate-400'
                            }`}
                          >
                            {pillar.metric}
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
      </section>

      {/* 3. CLEANROOM QUALITY ASSURANCE & METALLURGY SECTION */}
      <section className="w-full bg-white border-y border-slate-200/90 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left 6 Cols: Unobstructed Cleanroom QA Photography */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-950 aspect-[16/11]">
                <img
                  src={QUALITY_INSPECTION_IMAGE}
                  alt="SMP Surgitech ISO Class 7 Cleanroom Inspection and Metallurgy Lab"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target && !target.src.includes('data:image')) {
                      target.src = FALLBACK_IMAGE;
                    }
                  }}
                />
              </div>
            </motion.div>

            {/* Right 6 Cols: Quality Governance Dossier */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-cyan-900">
                  <span className="h-px w-7 bg-gradient-to-r from-cyan-700 to-amber-500 shrink-0" />
                  <span>ISO Class 7 Cleanroom Facility</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="font-mono text-amber-700">Audited 2026</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-[1.12] text-balance">
                  100% Pre-Dispatch Verification &amp; Metallurgy Governance
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Every cardiovascular surgical instrument tray and sterile implant consignment passes through multi-stage optical tolerance auditing, corrosion passivation checks, and cold-chain UDI verification before hospital release.
                </p>
              </div>

              {/* Clean 2x2 Calibrated Standards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-slate-200/90">
                {QA_STANDARDS.map((item) => (
                  <div key={item.label} className="space-y-0.5">
                    <div className="text-[11px] text-slate-500">{item.label}</div>
                    <div className="font-mono text-xs sm:text-[13px] font-bold text-slate-950">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Checkpoints */}
              <div className="space-y-2.5">
                {QA_CHECKPOINTS.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-md bg-cyan-50 border border-cyan-200/80 text-cyan-800 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. ARCHITECTURAL GLOBAL OEM PARTNER GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200/90">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-cyan-900">
              <span className="h-px w-7 bg-gradient-to-r from-cyan-700 to-amber-500 shrink-0" />
              <span>Authorized Channel Partnerships</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
              Globally Renowned Brand Portfolios
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="group text-xs sm:text-sm font-bold text-slate-900 hover:text-cyan-800 transition-colors inline-flex items-center gap-1.5 cursor-pointer self-start md:self-auto whitespace-nowrap"
          >
            <span className="border-b border-slate-300 group-hover:border-cyan-700 pb-0.5 transition-colors">
              Browse Full Catalog
            </span>
            <ArrowUpRight className="w-4 h-4 text-cyan-700 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Hairline-Divided 6-Partner Architectural Matrix */}
        <div className="rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0">
            {DEALER_BRANDS.map((brand, idx) => (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="group relative p-6 sm:p-7 flex flex-col justify-between space-y-5 border-slate-200/80 sm:border-b lg:border-r hover:bg-slate-50/70 transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-600 to-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-9 flex items-center">
                      <img
                        src={brand.logoUrl || `/partners/${brand.id}.jpg`}
                        alt={`${brand.name} logo`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="max-h-8 max-w-[120px] object-contain"
                      />
                    </div>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-base text-slate-950">
                      {brand.name}
                    </h3>
                    <div className="text-xs font-semibold text-cyan-800 mt-0.5">
                      {brand.division}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {brand.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('catalog')}
                    className="group/btn text-xs font-bold text-slate-900 hover:text-cyan-800 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>View {brand.name} Devices</span>
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-700 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                  </button>
                  <span className="text-[11px] font-mono text-emerald-700 font-semibold">
                    Authorized
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FLAGSHIP INSTITUTIONAL PARTNERSHIP CTA BANNER */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Connect with SMP Surgitech"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#040B16] border border-slate-800/90 text-white shadow-2xl shadow-slate-950/20"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="relative z-20 h-[2px] w-full bg-gradient-to-r from-cyan-400 via-amber-300/90 to-cyan-500/40"
          />

          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <img
              src="/assets/aistudio/Futuristic_Cardiology_Technology_Banner_8ebda1d9.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-25"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target && !target.src.includes('data:image')) {
                  target.src = FALLBACK_IMAGE;
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#040B16]/96 via-[#040B16]/88 to-[#040B16]/80" />
          </div>

          <div className="relative z-10 p-6 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-cyan-300">
                <span className="h-px w-8 bg-gradient-to-r from-amber-300/90 to-cyan-400 shrink-0" />
                <span>Institutional Partnership Desk</span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.09] text-balance">
                Built for Zero-Downtime Cardiac Care.
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Partner with SMP Surgitech for direct hospital tenders, permanent cath lab stent consignment, and verified global OEM instrumentation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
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
                <span>Open RFQ Portal</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-300 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
