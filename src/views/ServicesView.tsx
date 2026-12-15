import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types/instruments';
import {
  HERO_IMAGE,
  CATHLAB_OCT_IMAGE,
  IMPELLA_IABP_IMAGE,
  SURGICAL_SET_IMAGE,
  FALLBACK_IMAGE
} from '../data/products';
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  Clock,
  Layers,
  ShieldCheck,
  Stethoscope,
  Wrench,
  Check,
  Sparkles
} from 'lucide-react';

interface ServicesViewProps {
  products: Product[];
  onNavigate: (view: string, categoryFilter?: string) => void;
  onOpenAiAssistant: () => void;
}

interface ClinicalServiceProgram {
  id: string;
  index: string;
  shortTitle: string;
  name: string;
  kicker: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: React.ComponentType<{ className?: string }>;
  specs: { label: string; value: string }[];
  deliverables: string[];
  catalogFilter?: string;
}

const SLA_LEDGER = [
  {
    index: '01',
    kicker: 'Express Restocking',
    value: '1–3',
    unit: 'Hrs',
    title: 'Emergency Cath Lab Dispatch',
    caption: 'Direct priority courier from cold-chain hubs'
  },
  {
    index: '02',
    kicker: 'Procedural Coverage',
    value: '24/7',
    unit: '',
    title: 'Clinical Applications Standby',
    caption: 'Factory-trained OCT, FFR & IABP engineers'
  },
  {
    index: '03',
    kicker: 'Thermal Governance',
    value: '15–25',
    unit: '°C',
    title: 'UDI & Expiry Surveillance',
    caption: 'Continuous datalogged batch traceability'
  },
  {
    index: '04',
    kicker: 'Hospital Economics',
    value: 'Zero',
    unit: 'CapEx',
    title: 'Pay-Per-Use Consignment',
    caption: 'Invoiced strictly on verified sticker logs'
  }
];

const SERVICE_PROGRAMS: ClinicalServiceProgram[] = [
  {
    id: 'cathlab-consignment',
    index: '01',
    shortTitle: 'Stent Consignment',
    name: 'Cath Lab Emergency Stent Consignment',
    kicker: 'Zero-Capital In-Hospital Inventory · Pay-Per-Use',
    headline: 'Permanent In-Hospital Matrix of XIENCE Stents & Coronary Balloons',
    description:
      'Eliminate procedure delays during acute coronary syndromes. SMP Surgitech places pre-consigned full size matrices of XIENCE Skypoint, Xpedition 48, Sierra, and Alpine stents directly inside your catheterization lab with automated monthly replenishment.',
    image: HERO_IMAGE,
    imageAlt: 'XIENCE drug-eluting coronary stent consignment matrix',
    icon: Layers,
    specs: [
      { label: 'Diameter Matrix', value: '2.25 – 4.0 mm' },
      { label: 'Length Coverage', value: 'Up to 48 mm' },
      { label: 'Billing Protocol', value: 'Sticker-Log Pay-Per-Use' }
    ],
    deliverables: [
      'Hospital invoiced strictly upon verified clinical consumption and UDI sticker log',
      'Guaranteed uninterrupted size matrix across complex bifurcations and diffuse lesions',
      'Emergency 1–3 hour priority replenishment from temperature-controlled storage',
      'Proactive monthly batch expiry audits managed by dedicated SMP inventory officers'
    ],
    catalogFilter: 'Coronary Stents (XIENCE)'
  },
  {
    id: 'standby-consoles',
    index: '02',
    shortTitle: 'Hemodynamic Consoles',
    name: 'Standby Hemodynamic Console Deployment',
    kicker: 'Acute Circulatory Readiness · Biomedical Certified',
    headline: 'Rapid Deployment of IABP & CoroFlow Cardiovascular Platforms',
    description:
      'Ensure your ICU and Cath Lab never encounter equipment shortfalls during cardiogenic shock or high-risk PCI. We maintain calibrated standby consoles for Intra-Aortic Balloon Pumps and CoroFlow microvascular systems ready for immediate deployment.',
    image: IMPELLA_IABP_IMAGE,
    imageAlt: 'Mechanical circulatory support and standby hemodynamic console platform',
    icon: Activity,
    specs: [
      { label: 'Console Platforms', value: 'IABP · CoroFlow' },
      { label: 'Biomedical QA', value: 'Annual Recertified' },
      { label: 'Technical Hotline', value: '24/7 Direct Dispatch' }
    ],
    deliverables: [
      'Dedicated standby IABP consoles maintained for rapid institutional deployment',
      '24/7 clinical hotline with factory-certified biomedical and applications specialists',
      'Guaranteed sterile supply of single-use balloon catheters and pressure sensors',
      'Preventative calibration, safety inspection, and biomedical compliance logs included'
    ],
    catalogFilter: 'Mechanical Circulatory Support (Impella & IABP)'
  },
  {
    id: 'cathlab-support',
    index: '03',
    shortTitle: 'Clinical Specialists',
    name: 'Clinical Specialist Technical Support',
    kicker: 'Live Procedural Assistance · OCT & Coronary Physiology',
    headline: 'Certified Applications Engineers for OCT, FFR & Complex PCI',
    description:
      'Our factory-trained clinical applications specialists work directly alongside interventional cardiologists during high-complexity cases—ensuring seamless OCT co-registration, zero-drift FFR physiology, and accurate CoroFlow microvascular indices.',
    image: CATHLAB_OCT_IMAGE,
    imageAlt: 'Intracoronary OCT imaging and CoroFlow physiology workstation',
    icon: Stethoscope,
    specs: [
      { label: 'Imaging Workflow', value: 'OCT · MLD MAX' },
      { label: 'Physiology Indices', value: 'FFR · IMR · CFR' },
      { label: 'Case Support', value: 'On-Site Cath Lab' }
    ],
    deliverables: [
      'Live procedural support during OCT pullback imaging and MLD MAX sizing protocols',
      'Structured physician and cath lab technician workshops on IMR, CFR, and RRR indices',
      'Zero-drift PressureWire equalization and catheter calibration prior to lesion crossing',
      'Structured procedural recording assistance and hospital clinical registry documentation'
    ],
    catalogFilter: 'Diagnostic Physiology & Imaging (OCT / FFR)'
  },
  {
    id: 'surgical-sets',
    index: '04',
    shortTitle: 'Surgical Trays',
    name: 'Cardiovascular Surgical Tray Management',
    kicker: 'German DIN 1.4021 Metallurgy · ASTM A967 Passivation',
    headline: 'Complete Lifecycle Audits, Laser UDI Marking & Tray Restoration',
    description:
      'End-to-end instrumentation stewardship for cardiothoracic and vascular operating suites. We audit, refurbish, laser-serialize, and replenish open-heart clamping sets, CABG sternotomy retractors, and titanium micro-vascular instruments.',
    image: SURGICAL_SET_IMAGE,
    imageAlt: 'Precision German-grade cardiovascular surgical instrument tray',
    icon: Wrench,
    specs: [
      { label: 'Alloy Standard', value: 'DIN 1.4021 / Ti-5' },
      { label: 'Passivation', value: 'ASTM A967 Certified' },
      { label: 'Serialization', value: 'GS1 2D Datamatrix' }
    ],
    deliverables: [
      'Precision Tungsten Carbide jaw refurbishment on micro-needle holders and Potts scissors',
      'Permanent GS1 2D Datamatrix laser annealing with hospital department identification',
      'Certified ASTM A967 electro-satin repassivation for autoclave corrosion immunity',
      'Zero-capital tray consignment programs tailored for expanding CTVS departments'
    ],
    catalogFilter: 'Cardiovascular Surgical Instruments'
  }
];

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Case-Volume & Matrix Audit',
    detail:
      'Our institutional team maps your monthly PCI, structural heart, and CTVS case volume to specify an exact zero-stockout size matrix.'
  },
  {
    step: '02',
    title: 'Zero-Capital Consignment Setup',
    detail:
      'Pre-consigned stents, OCT catheters, and standby consoles are installed in your cath lab with verified cold-chain and UDI logs.'
  },
  {
    step: '03',
    title: 'Sticker-Log Auto-Replenishment',
    detail:
      'Your hospital pays strictly upon consumption. Barcode consumption logs trigger automatic 1–3 hour priority courier restocking.'
  },
  {
    step: '04',
    title: 'Continuous Clinical Governance',
    detail:
      'Field clinical engineers assist live complex cases while monthly batch audits guarantee zero expired inventory on hospital shelves.'
  }
];

export const ServicesView: React.FC<ServicesViewProps> = ({
  onNavigate,
  onOpenAiAssistant
}) => {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICE_PROGRAMS[0].id);

  const currentService =
    SERVICE_PROGRAMS.find((svc) => svc.id === activeServiceId) || SERVICE_PROGRAMS[0];
  const ActiveIcon = currentService.icon;

  return (
    <div className="pb-20 sm:pb-24 space-y-16 sm:space-y-24">
      {/* 1. FULL-BLEED CINEMATIC HERO + FLUSH ARCHITECTURAL SLA LEDGER */}
      <div>
        <section
          className="relative w-full overflow-hidden bg-[#030914] text-white min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] flex items-center"
          aria-label="Cath Lab Services Overview"
        >
          {/* Full-bleed Cath Lab Visual */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <motion.img
              src="/assets/aistudio/Futuristic_Cath_Lab_Heart_Visualization_5304a21a.png"
              alt="Modern cardiac catheterization laboratory visualization"
              referrerPolicy="no-referrer"
              initial={{ scale: 1.06, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 0.48 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target && !target.src.includes('data:image')) {
                  target.src = FALLBACK_IMAGE;
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030914] via-[#030914]/75 to-[#030914]/35 lg:bg-gradient-to-r lg:from-[#030914]/96 lg:via-[#030914]/78 lg:to-[#030914]/30" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030914] to-transparent" />
          </div>

          {/* Editorial Hero Stage */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl space-y-5 sm:space-y-6"
            >
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-medium text-cyan-200/90">
                <span className="h-px w-8 bg-gradient-to-r from-amber-300/90 to-cyan-400 shrink-0" />
                <span>Cath Lab Services &amp; Hospital Consignment</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="font-mono text-slate-300">ISO 13485:2016</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.7rem] font-extrabold text-white tracking-tight leading-[1.07] text-balance">
                Zero-Downtime{' '}
                <span className="bg-gradient-to-r from-white via-cyan-100 to-amber-200 bg-clip-text text-transparent">
                  Cath Lab Readiness.
                </span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-200/90 leading-relaxed max-w-xl">
                Beyond authorized device distribution, SMP Surgitech embeds permanent stent consignments, standby hemodynamic consoles, and on-site clinical engineering directly into hospital cardiac suites.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="group px-6 py-3.5 bg-white hover:bg-cyan-50 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-colors shadow-lg shadow-slate-950/40 inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap min-h-[44px]"
                >
                  <span>Schedule Consignment Audit</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/15 backdrop-blur-md text-white font-semibold text-xs sm:text-sm rounded-xl border border-white/20 hover:border-white/35 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap min-h-[44px]"
                >
                  <span>Explore Device Catalog</span>
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Flush Architectural Operational SLA Ledger */}
        <section
          className="w-full bg-white border-b border-slate-200/90"
          aria-label="Cath Lab Service Level Benchmarks"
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
              {SLA_LEDGER.map((item, idx) => (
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

      {/* 2. INTERACTIVE CLINICAL SERVICE WORKBENCH (4 FLAGSHIP PROGRAMS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Asymmetric Editorial Manifesto */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-8 border-b border-slate-200/90"
        >
          <div className="lg:col-span-6 space-y-3.5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-cyan-900">
              <span className="h-px w-7 bg-gradient-to-r from-cyan-700 to-amber-500 shrink-0" />
              <span>Core Institutional Programs</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono text-slate-500 font-medium tabular-nums">01 — 04</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-[1.1] text-balance">
              Engineered Around Acute Cardiac Workflows
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Select a clinical program below to inspect consignment models, standby biomedical coverage, on-site cath lab engineering support, and surgical metallurgy stewardship.
            </p>
          </div>
        </motion.div>

        {/* Mobile & Tablet Horizontal Program Switcher */}
        <div className="lg:hidden -mx-4 px-4 overflow-x-auto scrollbar-none">
          <div
            className="flex items-stretch gap-2 w-max pb-1"
            role="tablist"
            aria-label="Cath lab service programs"
          >
            {SERVICE_PROGRAMS.map((svc) => {
              const isActive = svc.id === activeServiceId;
              return (
                <button
                  key={`mobile-svc-${svc.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveServiceId(svc.id)}
                  className={`px-4 py-2.5 rounded-xl border text-left transition-colors cursor-pointer shrink-0 min-h-[44px] flex items-center gap-2.5 ${
                    isActive
                      ? 'bg-[#040B16] text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-cyan-300 font-bold' : 'text-slate-400'
                    }`}
                  >
                    {svc.index}
                  </span>
                  <span className="text-xs font-semibold whitespace-nowrap">{svc.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop 12-Col Asymmetric Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT 4 COLS: Editorial Program Index (Desktop) */}
          <div className="hidden lg:flex lg:col-span-4 rounded-3xl bg-white border border-slate-200/90 flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200/80 flex items-center justify-between bg-slate-50/70">
              <span className="text-xs font-bold text-slate-900">Service Programs</span>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">Select to inspect</span>
            </div>

            <div className="divide-y divide-slate-200/80 flex-1 flex flex-col">
              {SERVICE_PROGRAMS.map((svc) => {
                const Icon = svc.icon;
                const isActive = svc.id === activeServiceId;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setActiveServiceId(svc.id)}
                    className={`relative w-full text-left px-6 py-6 flex-1 flex flex-col justify-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-700 ${
                      isActive ? 'bg-slate-50' : 'bg-white hover:bg-slate-50/60'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cathLabActiveServiceRule"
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

                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[11px] tabular-nums ${
                              isActive ? 'text-cyan-800 font-bold' : 'text-slate-400'
                            }`}
                          >
                            {svc.index}
                          </span>
                          <ArrowRight
                            className={`w-3.5 h-3.5 transition-all ${
                              isActive
                                ? 'text-cyan-700 translate-x-0 opacity-100'
                                : 'text-slate-300 -translate-x-1 opacity-50'
                            }`}
                          />
                        </div>
                        <h3 className="font-display font-bold text-sm text-slate-950 leading-snug">
                          {svc.name}
                        </h3>
                        <p className="text-[11px] text-slate-500 line-clamp-1">
                          {svc.kicker}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT 8 COLS: Active Program Visual & Clinical Dossier */}
          <div className="lg:col-span-8 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 overflow-hidden flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentService.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 flex flex-col"
              >
                {/* Unobstructed High-Res Clinical Visual Stage */}
                <div className="relative bg-slate-950 aspect-[16/9] sm:aspect-[21/9] overflow-hidden">
                  <img
                    src={currentService.image}
                    alt={currentService.imageAlt}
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

                {/* Dossier Content Body */}
                <div className="p-6 sm:p-8 lg:p-10 flex-1 flex flex-col justify-between space-y-7">
                  <div className="space-y-4">
                    {/* Unboxed Metadata Line */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 text-cyan-900 font-semibold">
                        <ActiveIcon className="w-4 h-4 text-cyan-700 shrink-0" />
                        <span>{currentService.kicker}</span>
                      </div>
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                        Program {currentService.index} / 04
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-extrabold text-slate-950 tracking-tight leading-snug text-balance">
                      {currentService.headline}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {currentService.description}
                    </p>
                  </div>

                  {/* 3-Column Calibrated Specs Ledger */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-y border-slate-200 py-4 sm:py-5">
                    {currentService.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-2.5 sm:py-0 sm:px-5 first:pt-0 first:sm:pl-0 last:pb-0 last:sm:pr-0 space-y-1"
                      >
                        <div className="text-[11px] text-slate-500">{spec.label}</div>
                        <div className="font-mono text-sm font-bold text-slate-950 tabular-nums">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 4 Key Deliverables (Clean Hairline Rows, Zero Nested Cards) */}
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-slate-900">
                      Institutional Deliverables
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                      {currentService.deliverables.map((point, idx) => (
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
                  </div>

                  {/* Action Footer */}
                  <div className="pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="group px-5 py-3 bg-[#040B16] hover:bg-cyan-950 text-white font-bold text-xs rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap min-h-[44px]"
                    >
                      <span>Request Program Proposal</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('catalog', currentService.catalogFilter)}
                      className="group text-xs font-bold text-slate-800 hover:text-cyan-800 transition-colors inline-flex items-center justify-center sm:justify-end gap-1.5 cursor-pointer whitespace-nowrap py-2"
                    >
                      <span className="border-b border-slate-300 group-hover:border-cyan-700 pb-0.5 transition-colors">
                        View Related Devices in Catalog
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-cyan-700 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. HOSPITAL CONSIGNMENT ONBOARDING PROTOCOL (CLEAN ARCHITECTURAL TIMELINE) */}
      <section className="w-full bg-white border-y border-slate-200/90 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200/90">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-cyan-900">
                <span className="h-px w-7 bg-gradient-to-r from-cyan-700 to-amber-500 shrink-0" />
                <span>Deployment Protocol</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
                How Institutional Consignment Works
              </h2>
            </div>

            <div className="text-xs font-mono text-slate-500">
              Audit → Placement → Auto-Replenish → Governance
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200/90">
            {ONBOARDING_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="py-6 sm:py-4 lg:py-2 sm:px-5 lg:px-7 first:pt-0 first:sm:pl-0 last:pb-0 last:lg:pr-0 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 ml-4 bg-gradient-to-r from-cyan-600/50 to-transparent" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-950 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FLAGSHIP INSTITUTIONAL CONSIGNMENT CTA BANNER (NO REDUNDANT FORM) */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Initiate Consignment Agreement"
      >
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#040B16] border border-slate-800/90 text-white shadow-2xl shadow-slate-950/20"
        >
          {/* Top Champagne-Cyan Architectural Hairline */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="relative z-20 h-[2px] w-full bg-gradient-to-r from-cyan-400 via-amber-300/90 to-cyan-500/40"
          />

          {/* Atmospheric Background */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <img
              src="/assets/aistudio/Advanced_Cardiac_Care_Technology_2922fc1e.png"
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

          <div className="relative z-10 p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Editorial Callout (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-cyan-300">
                <span className="h-px w-8 bg-gradient-to-r from-amber-300/90 to-cyan-400 shrink-0" />
                <span>Institutional Consignment &amp; Standby Desk</span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.1] text-balance">
                Eliminate Intra-Operative Stock-Outs in Your Cath Lab.
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Connect directly with our institutional operations team to establish a zero-capital stent consignment matrix, standby IABP coverage, or surgical tray management agreement.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('contact')}
                  className="group px-6 sm:px-7 py-3.5 sm:py-4 bg-white hover:bg-cyan-50 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-slate-950/50 transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap min-h-[44px]"
                >
                  <span>Initiate Service Agreement</span>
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

            {/* Right Assurance & Spec Assistant Panel (5 cols) */}
            <div className="lg:col-span-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 divide-y divide-white/10 overflow-hidden">
              <div className="p-5 sm:p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/10 text-cyan-300 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-sm text-white">
                    CDSCO Form MD-41 Compliant
                  </h3>
                  <p className="text-xs text-slate-300/90 leading-relaxed">
                    Full batch traceability, hospital tender invoicing, and ISO 13485:2016 verified cold-chain handling.
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/10 text-cyan-300 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-sm text-white">
                    Under 2-Hour Operations Response
                  </h3>
                  <p className="text-xs text-slate-300/90 leading-relaxed">
                    Dedicated hospital materials management liaison for urgent consignment and standby console setup.
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex items-center justify-between gap-4 bg-white/[0.02]">
                <div className="space-y-0.5 min-w-0">
                  <div className="text-xs font-bold text-white">Need Rapid Tray &amp; Device Matching?</div>
                  <div className="text-[11px] text-slate-400">
                    Compare XIENCE sizes, OCT catheters &amp; surgical sets
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenAiAssistant}
                  className="px-3.5 py-2.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-200 hover:text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Spec Matcher</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
