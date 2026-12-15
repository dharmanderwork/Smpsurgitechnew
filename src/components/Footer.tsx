import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion
} from 'motion/react';
import { ArrowUp, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { SmpLogo } from './SmpLogo';

interface FooterProps {
  onNavigate: (view: string) => void;
}

const AUTHORIZED_PARTNERS = [
  'Abbott',
  'Cordis',
  'Teleflex',
  'St. Jude Medical',
  'J&J MedTech',
  'Pocket ECG'
];

const FOOTER_NAVIGATION = [
  { label: 'Product Catalog', view: 'catalog' },
  { label: 'Clinical Services', view: 'services' },
  { label: 'Technical Specs', view: 'spec-sheets' },
  { label: 'About Us', view: 'about' },
  { label: 'RFQ Portal', view: 'rfq' },
  { label: 'Contact Desk', view: 'contact' }
];

interface KineticLetter {
  char: string;
  x: number;
  y: number;
  rotate: number;
  isSpacer?: boolean;
}

// Curated artistic scatter offsets that smoothly snap into crisp surgical alignment on hover/tap
const KINETIC_WORDMARK: KineticLetter[] = [
  { char: 'S', x: -8, y: -14, rotate: -7 },
  { char: 'M', x: -3, y: 12, rotate: 5 },
  { char: 'P', x: 4, y: -10, rotate: -5 },
  { char: ' ', x: 0, y: 0, rotate: 0, isSpacer: true },
  { char: 'S', x: -6, y: 14, rotate: 6 },
  { char: 'U', x: 2, y: -12, rotate: -6 },
  { char: 'R', x: -4, y: 10, rotate: 7 },
  { char: 'G', x: 5, y: -14, rotate: -5 },
  { char: 'I', x: -2, y: 11, rotate: 4 },
  { char: 'T', x: 6, y: -11, rotate: -6 },
  { char: 'E', x: -5, y: 13, rotate: 5 },
  { char: 'C', x: 3, y: -13, rotate: -7 },
  { char: 'H', x: 8, y: 11, rotate: 6 }
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const footerRef = useRef<HTMLElement | null>(null);
  const [isWordmarkAligned, setIsWordmarkAligned] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();

  // Smooth scroll-linked reveal & depth choreography as the user enters the footer
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45
  });

  const directoryY = useTransform(smoothProgress, [0, 1], [28, 0]);
  const directoryOpacity = useTransform(smoothProgress, [0, 0.55], [0.45, 1]);
  const wordmarkY = useTransform(smoothProgress, [0, 1], [48, 0]);
  const wordmarkScale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const topRuleScale = useTransform(smoothProgress, [0, 0.75], [0.15, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#030914] text-slate-400 border-t border-white/10 overflow-hidden"
    >
      {/* Scroll-driven Champagne-to-Cyan Top Hairline */}
      <motion.div
        style={
          prefersReducedMotion
            ? { transformOrigin: 'left' }
            : { scaleX: topRuleScale, transformOrigin: 'left' }
        }
        className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-amber-300/85 to-cyan-500/30"
      />

      {/* Subtle atmospheric radial glow behind wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_at_bottom,rgba(34,211,238,0.08),transparent_68%)]"
      />

      {/* Upper Minimal Architectural Directory */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: directoryY, opacity: directoryOpacity }
        }
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-10 sm:pb-12"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column (4 cols) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center cursor-pointer focus:outline-none"
              aria-label="SMP Surgitech Home"
            >
              <SmpLogo className="h-8 w-auto object-contain" variant="light" />
            </button>

            <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed max-w-xs">
              Authorized institutional healthcare partner for interventional cardiology, structural heart, and precision surgical systems.
            </p>

            <div className="space-y-2 pt-1 text-xs">
              <a
                href="tel:+919414088210"
                className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-300 transition-colors w-fit"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="font-mono tabular-nums">+91 94140 88210</span>
              </a>
              <a
                href="mailto:procurement@smpsurgitech.com"
                className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-300 transition-colors w-fit"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>procurement@smpsurgitech.com</span>
              </a>
            </div>
          </div>

          {/* Authorized Partners — Clean Names Only (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-semibold text-white tracking-wide">
              Authorized Dealers
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2.5 text-xs">
              {AUTHORIZED_PARTNERS.map((partner) => (
                <li key={partner}>
                  <button
                    type="button"
                    onClick={() => onNavigate('catalog')}
                    className="group inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    <span>{partner}</span>
                    <ArrowUpRight className="w-3 h-3 text-cyan-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Navigation (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-semibold text-white tracking-wide">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2.5 text-xs">
              {FOOTER_NAVIGATION.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.view)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quality Standards & Back to Top (2 cols) */}
          <div className="sm:col-span-2 lg:col-span-2 flex flex-row sm:flex-row lg:flex-col justify-between items-start gap-6">
            <div className="space-y-3">
              <h3 className="font-display text-xs font-semibold text-white tracking-wide">
                Compliance
              </h3>
              <ul className="space-y-2 text-xs text-slate-400 font-mono">
                <li className="text-slate-300">ISO 13485:2016</li>
                <li>CDSCO MD-41</li>
                <li>100% Cold-Chain</li>
              </ul>
            </div>

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Scroll back to top"
              className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/15 hover:border-cyan-400/50 bg-white/[0.03] hover:bg-white/[0.07] text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-cyan-300 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Centerpiece: Interactive Kinetic "SMP SURGITECH" Sculptural Wordmark */}
      <div className="relative z-10 border-t border-white/[0.08]">
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: wordmarkY, scale: wordmarkScale }
          }
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-6 sm:pb-10"
        >
          {/* Quiet Interaction Cue */}
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 mb-3 sm:mb-4">
            <span>Precision Cardiac &amp; Surgical Distribution</span>
            <span
              className={`transition-colors duration-300 ${
                isWordmarkAligned ? 'text-cyan-300' : 'text-slate-500'
              }`}
            >
              {isWordmarkAligned ? 'Precision Aligned' : 'Hover or tap to align'}
            </span>
          </div>

          {/* Interactive Wordmark Stage */}
          <div
            role="button"
            tabIndex={0}
            aria-label="SMP Surgitech interactive brand wordmark — hover or press to align letters"
            onMouseEnter={() => setIsWordmarkAligned(true)}
            onMouseLeave={() => setIsWordmarkAligned(false)}
            onFocus={() => setIsWordmarkAligned(true)}
            onBlur={() => setIsWordmarkAligned(false)}
            onClick={() => setIsWordmarkAligned((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsWordmarkAligned((prev) => !prev);
              }
            }}
            className="relative py-5 sm:py-8 select-none cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400/50 rounded-2xl overflow-hidden"
          >
            {/* Subtle alignment horizon hairline that illuminates when letters snap into place */}
            <motion.div
              aria-hidden="true"
              animate={{
                scaleX: isWordmarkAligned ? 1 : 0.18,
                opacity: isWordmarkAligned ? 0.85 : 0.15
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 bottom-2 sm:bottom-3 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
            />

            <div className="flex items-center justify-center whitespace-nowrap font-display font-extrabold leading-none text-[clamp(1.75rem,8.4vw,7.4rem)]">
              {KINETIC_WORDMARK.map((item, idx) => {
                if (item.isSpacer) {
                  return (
                    <span
                      key={`spacer-${idx}`}
                      className="inline-block w-[0.28em]"
                      aria-hidden="true"
                    />
                  );
                }

                const shouldAlign = isWordmarkAligned || Boolean(prefersReducedMotion);

                return (
                  <motion.span
                    key={`${item.char}-${idx}`}
                    initial={false}
                    animate={
                      shouldAlign
                        ? {
                            x: 0,
                            y: 0,
                            rotate: 0,
                            scale: 1
                          }
                        : {
                            x: item.x,
                            y: item.y,
                            rotate: item.rotate,
                            scale: 0.96
                          }
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 240,
                      damping: 20,
                      mass: 0.7,
                      delay: shouldAlign ? idx * 0.018 : (KINETIC_WORDMARK.length - idx) * 0.012
                    }}
                    className={`inline-block tracking-[-0.03em] transition-colors duration-500 ${
                      shouldAlign
                        ? idx < 3
                          ? 'text-cyan-300'
                          : 'bg-gradient-to-b from-white via-slate-100 to-amber-200/90 bg-clip-text text-transparent'
                        : 'text-white/25'
                    }`}
                  >
                    {item.char}
                  </motion.span>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quiet Bottom Legal Bar */}
      <div className="relative z-10 border-t border-white/[0.08] py-4 px-4 sm:px-6 lg:px-8 text-[11px] text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} SMP Surgitech. Institutional B2B healthcare distributor only.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-slate-400">
            <span>ISO 13485:2016</span>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <span>CDSCO Form MD-41</span>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <span>UDI Verified Supply</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
