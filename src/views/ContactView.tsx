import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TERRITORY_REGIONS, FALLBACK_IMAGE } from '../data/products';
import { generateRfqReference } from '../utils/rfq';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Send,
  CheckCircle2,
  ArrowRight,
  Copy,
  Check,
  Building2
} from 'lucide-react';

const INQUIRY_TYPES = [
  {
    value: 'Cath Lab Emergency Consignment',
    shortLabel: 'Stent Consignment'
  },
  {
    value: 'Standby Console Deployment',
    shortLabel: 'Standby Console'
  },
  {
    value: 'Formal Tender RFQ Pricing',
    shortLabel: 'Hospital Tender RFQ'
  },
  {
    value: 'Product PDF Technical Dossier Request',
    shortLabel: 'Technical Dossier'
  }
];

const PRODUCT_INTEREST_OPTIONS = [
  'XIENCE Stents (Skypoint, Xpedition 48, Sierra, Alpine)',
  'OCT Optical Coherence Tomography & Dragonfly',
  'FFR PressureWire Physiology',
  'CoroFlow Cardiovascular Microvascular System',
  'TAVI Transcatheter Aortic Valve System',
  'IMPELLA Percutaneous Ventricular Assist Device',
  'IABP Pump Console & AutoCAT Catheters',
  'Pocket ECG Mobile Telemetry',
  'SMP Cardiovascular & CABG Surgical Sets'
];

export const ContactView: React.FC = () => {
  const formSectionRef = useRef<HTMLDivElement | null>(null);
  const [selectedHubState, setSelectedHubState] = useState<string>(TERRITORY_REGIONS[0].state);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    territoryState: TERRITORY_REGIONS[0].state,
    inquiryType: INQUIRY_TYPES[0].value,
    productInterest: PRODUCT_INTEREST_OPTIONS[0],
    message: ''
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [inquiryRef, setInquiryRef] = useState<string>('');

  const activeHub =
    TERRITORY_REGIONS.find((region) => region.state === selectedHubState) || TERRITORY_REGIONS[0];

  const assignedRegion =
    TERRITORY_REGIONS.find((region) => region.state === form.territoryState) || TERRITORY_REGIONS[0];

  const handleSelectRegion = (stateName: string, shouldScroll = false) => {
    setSelectedHubState(stateName);
    setForm((prev) => ({ ...prev, territoryState: stateName }));
    if (shouldScroll && formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmergencyPhone = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText('+91 94140 88210');
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
      }
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = generateRfqReference();
    setInquiryRef(ref);
    setSubmitted(true);
  };

  return (
    <div className="pb-20 sm:pb-24 space-y-16 sm:space-y-24">
      {/* 1. FULL-BLEED OBSIDIAN HERO + FLUSH DIRECT DESK LEDGER */}
      <div>
        <section
          className="relative w-full overflow-hidden bg-[#030914] text-white min-h-[380px] sm:min-h-[430px] lg:min-h-[460px] flex items-center"
          aria-label="Hospital Procurement and Territory Support"
        >
          {/* Atmospheric Medical Banner Backdrop */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <motion.img
              src="/assets/aistudio/Futuristic_Cardiology_Technology_Banner_8ebda1d9.png"
              alt="SMP Surgitech institutional healthcare procurement network"
              referrerPolicy="no-referrer"
              initial={{ scale: 1.06, opacity: 0.35 }}
              animate={{ scale: 1, opacity: 0.44 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target && !target.src.includes('data:image')) {
                  target.src = FALLBACK_IMAGE;
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030914] via-[#030914]/78 to-[#030914]/35 lg:bg-gradient-to-r lg:from-[#030914]/96 lg:via-[#030914]/78 lg:to-[#030914]/30" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030914] to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl space-y-4 sm:space-y-5"
            >
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-medium text-cyan-200/90">
                <span className="h-px w-8 bg-gradient-to-r from-amber-300/90 to-cyan-400 shrink-0" />
                <span>Institutional Healthcare Inquiries</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="font-mono text-slate-300">CDSCO Form MD-41</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.08] text-balance">
                Hospital Procurement &amp;{' '}
                <span className="bg-gradient-to-r from-white via-cyan-100 to-amber-200 bg-clip-text text-transparent">
                  Regional Support Desk.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-xl">
                Connect directly with SMP Surgitech regional logistics coordinators across South Rajasthan, Madhya Pradesh, Chhattisgarh, and Uttar Pradesh for tenders, consignments, and emergency cath lab dispatch.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Flush 3-Column Direct Contact Action Ledger */}
        <section
          className="w-full bg-white border-b border-slate-200/90"
          aria-label="Direct Communication Channels"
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
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/90">
              {/* Channel 01: 24/7 Emergency Hotline */}
              <div className="group relative py-7 sm:py-8 md:pr-8 flex flex-col justify-between transition-colors hover:bg-slate-50/70">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-600 to-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 mb-3">
                  <span className="font-mono tabular-nums group-hover:text-cyan-800 transition-colors">01</span>
                  <span className="text-slate-500">24/7 Emergency Hotline</span>
                </div>
                <a
                  href="tel:+919414088210"
                  className="font-mono text-xl sm:text-2xl font-bold text-slate-950 hover:text-cyan-800 transition-colors tabular-nums tracking-tight"
                >
                  +91 94140 88210
                </a>
                <p className="text-xs text-slate-500 mt-1.5">
                  Direct acute coronary dispatch &amp; standby console coordination
                </p>
              </div>

              {/* Channel 02: Institutional Tenders Email */}
              <div className="group relative py-7 sm:py-8 md:px-8 flex flex-col justify-between transition-colors hover:bg-slate-50/70">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-600 to-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 mb-3">
                  <span className="font-mono tabular-nums group-hover:text-cyan-800 transition-colors">02</span>
                  <span className="text-slate-500">Hospital Tender Desk</span>
                </div>
                <a
                  href="mailto:procurement@smpsurgitech.com"
                  className="font-display text-lg sm:text-xl font-bold text-slate-950 hover:text-cyan-800 transition-colors break-all"
                >
                  procurement@smpsurgitech.com
                </a>
                <p className="text-xs text-slate-500 mt-1.5">
                  Formal B2B quotations &amp; technical dossiers within 2 business hours
                </p>
              </div>

              {/* Channel 03: Active Territory Network */}
              <div className="group relative py-7 sm:py-8 md:pl-8 flex flex-col justify-between transition-colors hover:bg-slate-50/70">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-600 to-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 mb-3">
                  <span className="font-mono tabular-nums group-hover:text-cyan-800 transition-colors">03</span>
                  <span className="text-slate-500">Regional Distribution</span>
                </div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
                  4 Territory Hubs
                </div>
                <p className="text-xs text-slate-500 mt-1.5">
                  South Rajasthan · Madhya Pradesh · Chhattisgarh · Uttar Pradesh
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 2. PRIMARY 12-COLUMN PROCUREMENT DESK & EMERGENCY DISPATCH */}
      <section
        ref={formSectionRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT 5 COLS: 24/7 Emergency Dispatch + Interactive Regional Hub Inspector */}
          <div className="lg:col-span-5 space-y-6">
            {/* Obsidian 24/7 Acute Coronary Dispatch Panel */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl sm:rounded-3xl bg-[#040B16] text-white border border-slate-800/90 overflow-hidden shadow-xl shadow-slate-950/15"
            >
              <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-amber-300/90 to-cyan-500/30" />

              <div className="p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-cyan-300">
                  <span>24/7 Cath Lab Emergency Line</span>
                  <span className="text-amber-300">1–3 Hr SLA</span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Acute Coronary Procedure Dispatch
                  </h2>
                  <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                    Immediate cold-chain courier release for emergency XIENCE stent matrices, OCT/FFR pressure wires, IABP balloon catheters, and standby hemodynamic consoles.
                  </p>
                </div>

                {/* Direct Click-to-Call + Copy Bar */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <a
                      href="tel:+919414088210"
                      className="font-mono text-xl sm:text-2xl font-bold text-cyan-300 hover:text-white transition-colors tabular-nums block"
                    >
                      +91 94140 88210
                    </a>
                    <span className="text-[11px] text-slate-400">
                      Direct Cath Lab Coordinator Desk
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmergencyPhone}
                    className="px-3.5 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-medium text-slate-200 hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer min-h-[40px]"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-cyan-300" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Interactive Regional Hub Inspector (Synced with Form Territory) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-200/80 flex items-center justify-between bg-slate-50/70">
                <span className="text-xs font-bold text-slate-900">
                  Regional Logistics Desk
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  Select territory
                </span>
              </div>

              {/* Clean Segmented Territory Selector */}
              <div className="p-4 border-b border-slate-200/80 bg-white">
                <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Select regional hub">
                  {TERRITORY_REGIONS.map((region) => {
                    const isSelected = region.state === activeHub.state;
                    return (
                      <button
                        key={region.state}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleSelectRegion(region.state)}
                        className={`px-3 py-2.5 rounded-xl text-left text-xs font-semibold transition-colors cursor-pointer min-h-[44px] border ${
                          isSelected
                            ? 'bg-[#040B16] text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:border-slate-300 hover:bg-slate-100/70'
                        }`}
                      >
                        <span className="block truncate">{region.state}</span>
                        <span
                          className={`block text-[10px] font-mono mt-0.5 truncate ${
                            isSelected ? 'text-cyan-300' : 'text-slate-400'
                          }`}
                        >
                          {region.hqCity}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Regional Desk Details */}
              <div className="p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHub.state}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-cyan-800">
                        {activeHub.repContact.title}
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-950">
                        {activeHub.state} · {activeHub.hqCity}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {activeHub.tagline}
                      </p>
                    </div>

                    {/* Key Hub Metrics */}
                    <div className="grid grid-cols-2 gap-4 py-3.5 border-y border-slate-200/80 text-xs">
                      <div>
                        <div className="text-[11px] text-slate-500">Dispatch Turnaround</div>
                        <div className="font-mono font-bold text-slate-950 mt-0.5">
                          {activeHub.emergencyCourierHours}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500">Partner Hospitals</div>
                        <div className="font-mono font-bold text-cyan-900 mt-0.5 tabular-nums">
                          {activeHub.activeHospitals}+ Active Labs
                        </div>
                      </div>
                    </div>

                    {/* Served Cities (Unboxed clean metadata) */}
                    <div className="space-y-1">
                      <div className="text-[11px] font-semibold text-slate-500">
                        Coverage Corridor
                      </div>
                      <div className="text-xs text-slate-700 leading-relaxed">
                        {activeHub.cities.join(' · ')}
                      </div>
                    </div>

                    {/* Direct Hub Phone & Email */}
                    <div className="pt-2 space-y-2 text-xs">
                      <a
                        href={`tel:${activeHub.repContact.phone.split('/')[0].replace(/[^+\d]/g, '')}`}
                        className="flex items-center gap-2.5 text-slate-800 hover:text-cyan-800 transition-colors font-mono font-semibold"
                      >
                        <Phone className="w-3.5 h-3.5 text-cyan-700 shrink-0" />
                        <span>{activeHub.repContact.phone}</span>
                      </a>
                      <a
                        href={`mailto:${activeHub.repContact.email}`}
                        className="flex items-center gap-2.5 text-slate-700 hover:text-cyan-800 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 text-cyan-700 shrink-0" />
                        <span>{activeHub.repContact.email}</span>
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* RIGHT 7 COLS: Refined Institutional Procurement Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm"
          >
            {/* Form Header Strip */}
            <div className="px-6 sm:px-9 py-6 border-b border-slate-200/80 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-900">
                  <span className="h-px w-6 bg-gradient-to-r from-cyan-700 to-amber-500 shrink-0" />
                  <span>Direct B2B Requisition</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
                  Submit Institutional Procurement Inquiry
                </h2>
              </div>

              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 shrink-0">
                <Clock className="w-3.5 h-3.5 text-cyan-700" />
                <span>&lt; 2 Hr Business Response</span>
              </div>
            </div>

            <div className="p-6 sm:p-9">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="py-8 sm:py-12 text-center space-y-6 max-w-md mx-auto"
                >
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-xs text-cyan-800 font-bold">
                      REF · {inquiryRef}
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-slate-950">
                      Institutional Inquiry Registered
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Your requisition has been routed to the{' '}
                      <strong className="text-slate-900">{assignedRegion.repContact.title}</strong>. Expect formal correspondence within 2 business hours.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 text-left space-y-1.5 text-xs">
                    <div className="text-[11px] text-slate-500 font-medium">
                      Assigned Regional Coordinator
                    </div>
                    <div className="font-bold text-slate-950">{assignedRegion.repContact.title}</div>
                    <div className="font-mono text-cyan-900">{assignedRegion.repContact.phone}</div>
                    <div className="text-slate-600">{assignedRegion.repContact.email}</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 bg-[#040B16] hover:bg-cyan-950 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors cursor-pointer min-h-[44px]"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Interactive Inquiry Nature Selector */}
                  <div className="space-y-2.5">
                    <label className="block text-xs font-bold text-slate-900">
                      Nature of Inquiry *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {INQUIRY_TYPES.map((type) => {
                        const isSelected = form.inquiryType === type.value;
                        return (
                          <button
                            key={type.value}
                            type="button"
                            onClick={() => setForm({ ...form, inquiryType: type.value })}
                            className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer min-h-[44px] text-center ${
                              isSelected
                                ? 'bg-[#040B16] text-white border-slate-900 shadow-sm'
                                : 'bg-slate-50/80 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-white'
                            }`}
                          >
                            {type.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Contact Identity Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-xs font-bold text-slate-800">
                        Full Name &amp; Title *
                      </label>
                      <input
                        id="contact-name"
                        required
                        type="text"
                        placeholder="Dr. / Mr. / Ms."
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-700/15 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-xs font-bold text-slate-800">
                        Institutional Email *
                      </label>
                      <input
                        id="contact-email"
                        required
                        type="email"
                        placeholder="name@hospital.org"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-700/15 transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone & Organization Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-800">
                        Direct Phone / Mobile *
                      </label>
                      <input
                        id="contact-phone"
                        required
                        type="tel"
                        placeholder="+91 94140 12345"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-700/15 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-org" className="block text-xs font-bold text-slate-800">
                        Hospital / Cath Lab Name *
                      </label>
                      <input
                        id="contact-org"
                        required
                        type="text"
                        placeholder="e.g. Pacific Medical College"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-700/15 transition-all"
                      />
                    </div>
                  </div>

                  {/* Territory & Product Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-territory" className="block text-xs font-bold text-slate-800">
                        Territory State *
                      </label>
                      <select
                        id="contact-territory"
                        value={form.territoryState}
                        onChange={(e) => {
                          const value = e.target.value;
                          setForm({ ...form, territoryState: value });
                          if (TERRITORY_REGIONS.some((r) => r.state === value)) {
                            setSelectedHubState(value);
                          }
                        }}
                        className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-700/15 transition-all"
                      >
                        <option value="South Rajasthan">South Rajasthan (Udaipur Hub)</option>
                        <option value="Madhya Pradesh">Madhya Pradesh (Indore / Bhopal Hubs)</option>
                        <option value="Chhattisgarh">Chhattisgarh (Raipur / Bhilai Hubs)</option>
                        <option value="Uttar Pradesh">Uttar Pradesh (Agra / Kanpur Corridor)</option>
                        <option value="Other">Other Region</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-product" className="block text-xs font-bold text-slate-800">
                        Product Line of Interest
                      </label>
                      <select
                        id="contact-product"
                        value={form.productInterest}
                        onChange={(e) => setForm({ ...form, productInterest: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-700/15 transition-all"
                      >
                        {PRODUCT_INTEREST_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message / Technical Notes */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-xs font-bold text-slate-800">
                      Clinical Requirements &amp; Timeline
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Share projected monthly stent volumes, catheter sizing requirements, tender schedules, or urgent procedure delivery windows..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-700/15 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Footer */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Strictly B2B institutional correspondence</span>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="group px-7 py-3.5 bg-[#040B16] hover:bg-cyan-950 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer shadow-md shadow-slate-950/15 whitespace-nowrap min-h-[44px]"
                    >
                      <Send className="w-4 h-4 text-cyan-300" />
                      <span>Submit Procurement Inquiry</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. COMPLETE REGIONAL DISTRIBUTION NETWORK DIRECTORY */}
      <section
        className="w-full bg-white border-y border-slate-200/90 py-14 sm:py-20"
        aria-label="Regional Branch Operations"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200/90">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-cyan-900">
                <span className="h-px w-7 bg-gradient-to-r from-cyan-700 to-amber-500 shrink-0" />
                <span>Regional Branch Operations</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
                Dedicated Cold-Chain Warehousing &amp; Territory Hubs
              </h2>
            </div>

            <div className="text-xs font-mono text-slate-500 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-cyan-800 shrink-0" />
              <span>389+ Direct Regional Cath Labs Served</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200/90">
            {TERRITORY_REGIONS.map((region, idx) => {
              const isSelected = region.state === selectedHubState;
              return (
                <motion.div
                  key={region.state}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.07,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="group relative py-6 sm:p-6 first:pt-0 first:sm:pl-0 last:pb-0 last:lg:pr-0 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-cyan-800 font-bold tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-slate-500 tabular-nums">
                        {region.activeHospitals}+ Hospitals
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-lg text-slate-950 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-cyan-700 shrink-0" />
                        <span>{region.state}</span>
                      </h3>
                      <div className="text-xs font-semibold text-cyan-900 mt-0.5">
                        {region.hqCity}
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {region.cities.join(' · ')}
                    </p>

                    <div className="pt-2 space-y-1 text-xs">
                      <div className="font-mono text-[11px] font-semibold text-slate-900">
                        {region.repContact.phone}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {region.emergencyCourierHours}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectRegion(region.state, true)}
                    className={`pt-4 border-t border-slate-200/80 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer text-left ${
                      isSelected
                        ? 'text-cyan-800'
                        : 'text-slate-900 hover:text-cyan-800'
                    }`}
                  >
                    <span>{isSelected ? 'Selected in Inquiry Form' : `Route Inquiry to ${region.state}`}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-700" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
