import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types/instruments';
import { ProductCard } from '../components/ProductCard';
import { HomeTrustAndAbout } from '../components/HomeTrustAndAbout';
import { HomeTestimonialsAndCta } from '../components/HomeTestimonialsAndCta';
import { 
  DEALER_BRANDS,
  FALLBACK_IMAGE
} from '../data/products';
import { 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  HeartPulse
} from 'lucide-react';

interface BrandHeroSlide {
  id: string;
  indexLabel: string;
  navLabel: string;
  kicker: string;
  headlineTop: string;
  headlineAccent: string;
  subheadline: string;
  image: string;
  imagePosition: string;
  scrimClass: string;
}

const BRAND_HERO_SLIDES: BrandHeroSlide[] = [
  {
    id: 'precision-cardiac',
    indexLabel: '01',
    navLabel: 'Precision Cardiology',
    kicker: 'Interventional Cardiology · Surgical Systems',
    headlineTop: 'Precision Where Every',
    headlineAccent: 'Heartbeat Matters.',
    subheadline:
      'Authorized institutional partner delivering world-class cardiovascular technologies and German-grade surgical instruments to modern hospitals.',
    image: '/assets/aistudio/Advanced_Cardiac_Care_Technology_2922fc1e.png',
    imagePosition: 'object-right lg:object-center',
    scrimClass:
      'bg-gradient-to-t from-[#030914] via-[#030914]/75 to-[#030914]/25 lg:bg-gradient-to-r lg:from-[#030914]/95 lg:via-[#030914]/65 lg:to-transparent'
  },
  {
    id: 'cath-lab-excellence',
    indexLabel: '02',
    navLabel: 'Cath Lab Infrastructure',
    kicker: 'Modern Cath Lab Readiness · ISO 13485:2016',
    headlineTop: 'Engineered for',
    headlineAccent: 'Modern Cath Labs.',
    subheadline:
      'Uninterrupted consignment supply, verified cold-chain integrity, and dedicated clinical engineering support for acute cardiac procedures.',
    image: '/assets/aistudio/Futuristic_Cath_Lab_Heart_Visualization_5304a21a.png',
    imagePosition: 'object-center',
    scrimClass:
      'bg-gradient-to-t from-[#030914] via-[#030914]/75 to-[#030914]/25 lg:bg-gradient-to-r lg:from-[#030914]/95 lg:via-[#030914]/60 lg:to-transparent'
  },
  {
    id: 'global-alliances',
    indexLabel: '03',
    navLabel: 'Global OEM Alliances',
    kicker: 'Authorized Channel Partner · 6 Global Leaders',
    headlineTop: 'Advancing the Future',
    headlineAccent: 'of Cardiac Care.',
    subheadline:
      'Connecting premier cardiac teams directly with Abbott, Cordis, Teleflex, St. Jude Medical, J&J MedTech, and Pocket ECG.',
    image: '/assets/aistudio/Futuristic_Cardiology_Technology_Banner_8ebda1d9.png',
    imagePosition: 'object-center',
    scrimClass:
      'bg-gradient-to-t from-[#030914] via-[#030914]/78 to-[#030914]/30 lg:bg-gradient-to-r lg:from-[#030914]/92 lg:via-[#030914]/70 lg:to-[#030914]/25'
  }
];

const SLIDE_DURATION_MS = 6500;

interface HomeViewProps {
  products: Product[];
  onNavigate: (view: string, categoryFilter?: string) => void;
  onOpenProductDetail: (product: Product, defaultTab?: 'overview' | 'inquiry') => void;
  onOpenPdf: (product: Product) => void;
  onAddToRfq: (product: Product) => void;
  isItemInRfq: (productId: string) => boolean;
  onOpenAiAssistant: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  products,
  onNavigate,
  onOpenProductDetail,
  onOpenPdf,
  onAddToRfq,
  isItemInRfq
}) => {
  const [selectedProductCategory, setSelectedProductCategory] = useState<string>('All');

  // Motion hero state
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BRAND_HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeSlide = BRAND_HERO_SLIDES[currentSlide];

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % BRAND_HERO_SLIDES.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + BRAND_HERO_SLIDES.length) % BRAND_HERO_SLIDES.length);
  };

  // Filtered products for homepage spotlight
  const filteredProducts = products.filter((p) => {
    if (selectedProductCategory === 'All') return true;
    if (selectedProductCategory === 'XIENCE') return p.category === 'Coronary Stents (XIENCE)';
    if (selectedProductCategory === 'Imaging')
      return (
        p.category === 'Diagnostic Physiology & Imaging (OCT / FFR)' ||
        p.category === 'Cardiovascular Physiology Systems (CoroFlow)'
      );
    if (selectedProductCategory === 'Support')
      return (
        p.category === 'Mechanical Circulatory Support (Impella & IABP)' ||
        p.category === 'Structural Heart (TAVI)'
      );
    if (selectedProductCategory === 'Surgical')
      return p.category === 'Cardiovascular Surgical Instruments';
    return true;
  });

  return (
    <div className="space-y-16 sm:space-y-20 pb-20">
      {/* HERO + SEAMLESS AUTHORITY LEDGER & ICONIC ABOUT SHOWCASE */}
      <div>
      {/* 1. HERO SECTION: FULL-WIDTH EDITORIAL MOTION BANNER */}
      <section
        className="w-full relative overflow-hidden bg-[#030914] text-white flex flex-col justify-between min-h-[540px] sm:min-h-[600px] lg:min-h-[670px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-label="SMP Surgitech Showcase"
      >
        {/* Full-Bleed Animated Background Visuals */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <AnimatePresence mode="sync" initial={false}>
            <motion.img
              key={activeSlide.id}
              src={activeSlide.image}
              alt={`${activeSlide.headlineTop} ${activeSlide.headlineAccent}`}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute inset-0 w-full h-full object-cover ${activeSlide.imagePosition}`}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target && !target.src.includes('data:image')) {
                  target.src = FALLBACK_IMAGE;
                }
              }}
            />
          </AnimatePresence>

          {/* Measured Editorial Contrast Scrim */}
          <div className={`absolute inset-0 transition-opacity duration-700 ${activeSlide.scrimClass}`} />

          {/* Subtle bottom vignette for crisp control rail legibility */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030914] via-[#030914]/60 to-transparent pointer-events-none" />
        </div>

        {/* Center Editorial Stage */}
        <div className="relative z-10 flex-1 flex items-center w-full px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:py-16">
          <div className="max-w-7xl mx-auto w-full">
            <div className="max-w-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5 sm:space-y-6"
                >
                  {/* Quiet Unboxed Editorial Kicker */}
                  <div className="flex items-center gap-3 text-xs sm:text-[13px] font-medium tracking-wide text-cyan-200/90">
                    <span className="h-px w-8 bg-gradient-to-r from-amber-300/90 to-cyan-400/80 shrink-0" />
                    <span>{activeSlide.kicker}</span>
                  </div>

                  {/* Balanced Display Headline */}
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-bold text-white tracking-tight leading-[1.06] text-balance">
                    <span className="block">{activeSlide.headlineTop}</span>
                    <span className="block bg-gradient-to-r from-white via-cyan-100 to-amber-200 bg-clip-text text-transparent">
                      {activeSlide.headlineAccent}
                    </span>
                  </h1>

                  {/* Concise Value Statement */}
                  <p className="text-sm sm:text-base lg:text-lg text-slate-200/90 leading-relaxed max-w-xl font-normal">
                    {activeSlide.subheadline}
                  </p>

                  {/* Focused Action Pair */}
                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <button
                      onClick={() => onNavigate('catalog')}
                      className="group px-6 py-3.5 bg-white hover:bg-cyan-50 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-all duration-200 shadow-lg shadow-slate-950/40 inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
                    >
                      <span>Explore Product Catalog</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>

                    <button
                      onClick={() => onNavigate('contact')}
                      className="px-6 py-3.5 bg-white/10 hover:bg-white/15 backdrop-blur-md text-white font-semibold text-xs sm:text-sm rounded-xl border border-white/20 hover:border-white/35 transition-all duration-200 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <span>Contact Procurement</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Minimalist Bottom Editorial Rail */}
        <div className="relative z-10 w-full border-t border-white/10 bg-[#030914]/55 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-6">
            {/* Chapter Progress Indicators */}
            <div className="flex items-center gap-5 sm:gap-8 overflow-x-auto scrollbar-none">
              {BRAND_HERO_SLIDES.map((slide, idx) => {
                const isActive = currentSlide === idx;
                return (
                  <button
                    key={slide.id}
                    onClick={() => setCurrentSlide(idx)}
                    className="group text-left cursor-pointer py-1 shrink-0 focus:outline-none"
                    aria-label={`View slide ${slide.indexLabel}: ${slide.navLabel}`}
                  >
                    <div className="flex items-center gap-2 text-xs transition-colors">
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-amber-300 font-bold' : 'text-slate-500 group-hover:text-slate-300'
                        }`}
                      >
                        {slide.indexLabel}
                      </span>
                      <span
                        className={`font-medium whitespace-nowrap ${
                          isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                        }`}
                      >
                        {slide.navLabel}
                      </span>
                    </div>
                    <div className="mt-2 h-[2px] w-28 sm:w-36 bg-white/15 overflow-hidden rounded-full">
                      {isActive ? (
                        <motion.div
                          key={`${slide.id}-${isPaused ? 'paused' : 'play'}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: isPaused ? 0.35 : 1 }}
                          transition={{
                            duration: isPaused ? 0.2 : SLIDE_DURATION_MS / 1000,
                            ease: 'linear'
                          }}
                          style={{ transformOrigin: 'left' }}
                          className="h-full w-full bg-gradient-to-r from-cyan-400 to-amber-300"
                        />
                      ) : (
                        <div className="h-full w-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Quiet Assurance & Minimal Controls */}
            <div className="hidden md:flex items-center gap-5 shrink-0">
              <div className="hidden xl:flex items-center gap-2 text-[11px] text-slate-400">
                <span>ISO 13485:2016</span>
                <span aria-hidden="true">·</span>
                <span>CDSCO Licensed</span>
                <span aria-hidden="true">·</span>
                <span>100% Cold-Chain</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrevSlide}
                  aria-label="Previous slide"
                  className="w-9 h-9 rounded-lg border border-white/15 hover:border-white/35 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextSlide}
                  aria-label="Next slide"
                  className="w-9 h-9 rounded-lg border border-white/15 hover:border-white/35 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL AUTHORITY METRICS & ICONIC ABOUT SMP SURGITECH SHOWCASE */}
      <HomeTrustAndAbout onNavigate={onNavigate} />
      </div>

      {/* 3. AUTHORIZED DEALER FOR SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto space-y-2.5 mb-10">
          <div className="text-xs font-semibold text-cyan-800 tracking-wide">
            Authorized Channel Partnerships
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
            Authorized Dealer For
          </h2>
          <p className="text-slate-600 text-sm font-medium">
            Proudly associated with globally renowned brands for better patient outcomes.
          </p>
        </div>

        {/* Authorized Dealer Logos - Responsive Showcase Above Cards */}
        <div className="mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {DEALER_BRANDS.map((brand) => (
              <div
                key={`dealer-logo-${brand.id}`}
                onClick={() => onNavigate('catalog')}
                title={`Authorized Distributor for ${brand.name} - ${brand.division}`}
                className="bg-white rounded-xl border border-slate-200/90 hover:shadow-md hover:border-cyan-300 transition-all p-3 sm:p-4 flex flex-col items-center justify-center text-center group cursor-pointer h-20 sm:h-24"
              >
                <div className="h-10 sm:h-12 w-full flex items-center justify-center">
                  <img
                    src={brand.logoUrl || `/partners/${brand.id}.jpg`}
                    alt={`${brand.name} Authorized Dealer`}
                    referrerPolicy="no-referrer"
                    className="max-h-9 sm:max-h-11 max-w-[90%] object-contain filter group-hover:scale-105 transition-transform duration-200"
                    loading="lazy"
                  />
                </div>
                <span className="text-[10px] font-bold text-slate-500 group-hover:text-cyan-950 transition-colors mt-1.5 truncate max-w-full">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEALER_BRANDS.map((brand) => (
            <div
              key={brand.id}
              className="group bg-white rounded-2xl border border-slate-200/90 p-6 hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header Strip */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950 group-hover:text-cyan-900 transition-colors">
                      {brand.name}
                    </h3>
                    <div className="text-xs font-semibold text-cyan-800 mt-0.5">
                      {brand.division}
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-slate-500 text-right">
                    {brand.badgeText}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {brand.description}
                </p>

                {/* Featured Product List */}
                <div className="pt-2">
                  <span className="text-[11px] font-semibold text-slate-400 block mb-1.5">
                    Distributed Equipment & Lines
                  </span>
                  <div className="text-[11px] text-slate-700 leading-relaxed">
                    {brand.featuredProducts.join(' · ')}
                  </div>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => onNavigate('catalog')}
                  className="text-xs font-bold text-cyan-900 hover:text-cyan-700 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Browse {brand.name} Catalog</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Channel</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CARDIOLOGY & SURGICAL PRODUCT CATALOG SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-cyan-900 text-xs font-semibold mb-1">
              <HeartPulse className="w-3.5 h-3.5 text-cyan-700" />
              <span>Interventional Catalog Spotlight</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Focus on Cardiology & Surgical Instruments
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Drug-eluting coronary stents, intracoronary imaging, mechanical circulatory systems, and precision surgical sets.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            {[
              { id: 'All', label: 'All Featured' },
              { id: 'XIENCE', label: 'XIENCE Stents' },
              { id: 'Imaging', label: 'OCT & CoroFlow' },
              { id: 'Support', label: 'TAVI, Impella & IABP' },
              { id: 'Surgical', label: 'Surgical Instruments' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedProductCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  selectedProductCategory === tab.id
                    ? 'bg-slate-900 text-white border-slate-900 font-bold'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.slice(0, 6).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetail={onOpenProductDetail}
              onOpenPdf={onOpenPdf}
              onAddToRfq={onAddToRfq}
              isInRfq={isItemInRfq(product.id)}
            />
          ))}
        </div>

        {/* Full Catalog Navigation Callout */}
        <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-display font-bold text-base text-slate-900">
              Looking for Complete Sizing Matrices or Dedicated Tenders?
            </h3>
            <p className="text-xs text-slate-600">
              Browse all authorized products, filter by manufacturer brand, and review full multi-page PDF technical specifications.
            </p>
          </div>
          <button
            onClick={() => onNavigate('catalog')}
            className="px-5 py-2.5 bg-slate-900 hover:bg-cyan-900 text-white text-xs font-bold rounded-xl transition-colors shrink-0 flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <span>Open Complete Product Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 5 & 6. CLINICAL EVALUATIONS SPOTLIGHT & INSTITUTIONAL PROCUREMENT CTA */}
      <HomeTestimonialsAndCta onNavigate={onNavigate} />
    </div>
  );
};
