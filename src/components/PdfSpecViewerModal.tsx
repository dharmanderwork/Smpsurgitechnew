import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Product, PdfDocument } from '../types/instruments';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Download,
  ExternalLink,
  Shield,
  FileCheck,
  Send,
  FileText,
  Printer
} from 'lucide-react';

interface PdfSpecViewerModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: (product: Product) => void;
}

export const PdfSpecViewerModal: React.FC<PdfSpecViewerModalProps> = ({
  product,
  isOpen,
  onClose,
  onRequestQuote
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100);

  // Reset paging & zoom whenever product or modal state changes
  useEffect(() => {
    setCurrentPage(1);
    setZoomLevel(100);
  }, [product, isOpen]);

  // Close cleanly on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const hasOfficialPdf = Boolean(product.pdfUrl);
  const encodedPdfUrl = product.pdfUrl ? encodeURI(product.pdfUrl) : '';

  const pdf: PdfDocument = product.pdfSpec || {
    docNumber: `TDS-${product.sku}`,
    revision: 'Rev 1.0',
    effectiveDate: '2026-01-01',
    totalPages: 1,
    pages: [
      {
        pageNumber: 1,
        title: product.name,
        subtitle: `${product.brand} · ${product.category}`,
        sections: [
          {
            heading: '1.0 Clinical Overview & Application',
            text: product.clinicalApplication,
            bulletPoints: product.keyFeatures
          },
          {
            heading: '2.0 Technical Specifications',
            text: product.shortDesc,
            specs: [
              {
                parameter: 'Profile / Size',
                nominal: product.specs.profileOrSize,
                tolerance: 'Standard',
                standard: 'Manufacturer IFU'
              },
              {
                parameter: 'Compatibility / Sheath',
                nominal: product.specs.compatibilityOrSheath,
                tolerance: 'Nominal',
                standard: 'ISO 10555'
              },
              {
                parameter: 'Material / Coating',
                nominal: product.specs.materialOrCoating,
                tolerance: 'Compliant',
                standard: 'USP Class VI'
              },
              {
                parameter: 'Sterilization / Shelf Life',
                nominal: product.specs.shelfLifeOrSterility,
                tolerance: 'Sterile EO',
                standard: 'ISO 11135'
              }
            ]
          }
        ]
      }
    ]
  };

  const activePageData = pdf.pages.find((p) => p.pageNumber === currentPage) || pdf.pages[0];

  const handleZoom = (delta: number) => {
    setZoomLevel((prev) => Math.min(140, Math.max(80, prev + delta)));
  };

  const handlePrintToPdf = () => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    document.body.classList.add('smp-printing-spec');

    const cleanup = () => {
      document.body.classList.remove('smp-printing-spec');
      window.removeEventListener('afterprint', cleanup);
    };

    window.addEventListener('afterprint', cleanup);

    // Defer slightly so React portal & print styles settle before print dialog opens
    window.setTimeout(() => {
      window.print();
      // Fallback cleanup in case a mobile browser doesn't fire afterprint reliably
      window.setTimeout(cleanup, 1500);
    }, 60);
  };

  const renderSpecPageMarkup = (
    pageData: PdfDocument['pages'][number],
    pageIndex: number,
    isPrintMode = false
  ) => (
    <div
      key={`spec-page-${pageData.pageNumber}-${isPrintMode ? 'print' : 'screen'}`}
      className={
        isPrintMode
          ? `w-full bg-white text-slate-900 ${
              pageIndex < pdf.pages.length - 1 ? 'break-after-page pb-8' : ''
            }`
          : 'w-full'
      }
    >
      {/* Top Formal Letterhead Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 border-b-2 border-slate-900 pb-4 mb-5 sm:mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-extrabold text-base sm:text-xl tracking-tight text-slate-950">
              SMP SURGITECH
            </span>
            <span className="bg-slate-900 text-cyan-300 text-[10px] font-mono px-1.5 py-0.5 rounded font-bold">
              CARDIOLOGY &amp; SURGICAL
            </span>
          </div>
          <p className="text-[11px] text-slate-500 font-sans tracking-wide mt-0.5">
            Authorized Interventional Cardiology &amp; Surgical Medical Device Distributor
          </p>
        </div>

        <div className="sm:text-right font-mono text-[10px] text-slate-600 space-y-0.5">
          <div className="font-bold text-slate-900">DOC: {pdf.docNumber}</div>
          <div>
            REV: {pdf.revision} · {pdf.effectiveDate}
          </div>
          <div className="text-cyan-800 font-semibold">
            PAGE {pageData.pageNumber} OF {pdf.totalPages}
          </div>
        </div>
      </div>

      {/* Page Title & Subtitle */}
      <div className="mb-5 sm:mb-6">
        <h1 className="text-base sm:text-xl font-bold font-display text-slate-950 leading-snug">
          {pageData.title}
        </h1>
        <p className="text-xs text-slate-600 font-medium mt-0.5">{pageData.subtitle}</p>
      </div>

      {/* Key Instrument Metadata Strip */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 sm:p-3.5 mb-5 sm:mb-6 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="min-w-0">
          <span className="text-slate-500 block text-[10px] uppercase font-semibold">
            Authorized Brand
          </span>
          <span className="font-bold text-slate-900 break-words">{product.brand}</span>
        </div>
        <div className="min-w-0">
          <span className="text-slate-500 block text-[10px] uppercase font-semibold">
            Catalog SKU
          </span>
          <span className="font-mono font-bold text-cyan-900">{product.sku}</span>
        </div>
        <div className="min-w-0">
          <span className="text-slate-500 block text-[10px] uppercase font-semibold">
            Sizing / Profile
          </span>
          <span className="font-medium text-slate-900 break-words block">
            {product.specs.profileOrSize}
          </span>
        </div>
        <div className="min-w-0">
          <span className="text-slate-500 block text-[10px] uppercase font-semibold">
            Regulatory Status
          </span>
          <span className="font-semibold text-emerald-800">
            {product.regulatoryStatus[0] || 'Approved'}
          </span>
        </div>
      </div>

      {/* Page Content Sections */}
      <div className="space-y-5 sm:space-y-6">
        {pageData.sections.map((section, idx) => (
          <div key={idx} className="space-y-2.5 sm:space-y-3">
            <h2 className="text-xs sm:text-sm font-bold text-slate-900 border-b border-slate-200 pb-1">
              {section.heading}
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed">{section.text}</p>

            {/* Responsive Technical Tolerances Table */}
            {section.specs && section.specs.length > 0 && (
              <div className="mt-2.5 overflow-x-auto border border-slate-200 rounded-lg text-xs">
                <table className="w-full text-left min-w-[460px] sm:min-w-0">
                  <thead className="bg-slate-100 text-slate-800 text-[11px] font-semibold border-b border-slate-200">
                    <tr>
                      <th className="py-2 px-3">Parameter</th>
                      <th className="py-2 px-3">Nominal Value</th>
                      <th className="py-2 px-3">Tolerance Limit</th>
                      <th className="py-2 px-3">Standard / Method</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-mono text-[11px]">
                    {section.specs.map((spec, sIdx) => (
                      <tr key={sIdx} className={sIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                        <td className="py-2 px-3 font-sans font-medium text-slate-900">
                          {spec.parameter}
                        </td>
                        <td className="py-2 px-3 font-semibold text-slate-800">{spec.nominal}</td>
                        <td className="py-2 px-3 text-slate-600">{spec.tolerance}</td>
                        <td className="py-2 px-3 text-slate-600">{spec.standard}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Bullet Points */}
            {section.bulletPoints && section.bulletPoints.length > 0 && (
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                {section.bulletPoints.map((bp, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2">
                    <span className="text-cyan-800 font-bold shrink-0">✓</span>
                    <span>{bp}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Formal Technical Sheet Footer */}
      <div className="pt-6 sm:pt-8 mt-8 sm:mt-10 border-t border-slate-200 flex flex-col sm:flex-row justify-between sm:items-end text-[10px] text-slate-500 font-mono gap-3">
        <div className="space-y-0.5">
          <div className="font-bold text-slate-700 uppercase">
            SMP Surgitech Distribution Assurance
          </div>
          <div>Cold-Chain Storage &amp; Tamper-Evident Hospital Consignment</div>
          <div>Inquiries: procurement@smpsurgitech.com · +91 94140 88210</div>
        </div>
        <div className="sm:text-right space-y-0.5">
          <div className="flex items-center gap-1 sm:justify-end text-emerald-800 font-sans font-semibold">
            <Shield className="w-3 h-3 text-emerald-600 shrink-0" />
            <span>ISO 13485:2016 Audited &amp; CDSCO Licensed</span>
          </div>
          <div>CDSCO Form MD-41 · Cold-Chain Sterile Distribution</div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
        <div
          className="bg-slate-900 border border-slate-700/80 rounded-2xl sm:rounded-xl w-full max-w-5xl h-[92dvh] sm:h-[90vh] flex flex-col shadow-2xl overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-viewer-title"
        >
          {/* Responsive PDF Viewer Toolbar */}
          <div className="bg-slate-950 border-b border-slate-800 px-3 sm:px-4 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-slate-300 shrink-0">
            {/* Top Row: Badge + Document Title + Close Button (Mobile & Desktop) */}
            <div className="flex items-center justify-between gap-2.5 min-w-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="bg-cyan-950 text-cyan-300 font-mono text-[10px] sm:text-xs px-2 py-1 rounded border border-cyan-800/80 font-bold shrink-0">
                  {hasOfficialPdf ? 'OFFICIAL PDF' : 'TECH SPEC'}
                </span>
                <div className="min-w-0">
                  <h2
                    id="pdf-viewer-title"
                    className="text-xs sm:text-sm font-semibold text-white truncate max-w-[210px] xs:max-w-[280px] sm:max-w-md"
                  >
                    {product.name}
                  </h2>
                  <div className="text-[10px] sm:text-[11px] text-slate-400 font-mono flex items-center gap-1.5 truncate">
                    <span>{pdf.docNumber}</span>
                    <span>·</span>
                    <span className="truncate">{product.brand}</span>
                  </div>
                </div>
              </div>

              {/* Mobile Close Button */}
              <button
                type="button"
                onClick={onClose}
                className="sm:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer shrink-0 min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Close Spec Viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Action Controls Row */}
            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 text-xs">
              {/* Fallback Spec Controls (Only when custom Engineering Spec is active) */}
              {!hasOfficialPdf && (
                <div className="flex items-center gap-2">
                  {pdf.totalPages > 1 && (
                    <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg px-1.5 py-1 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="p-1.5 sm:p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        aria-label="Previous Page"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="font-mono text-slate-200 tabular-nums px-1">
                        {currentPage} / {pdf.totalPages}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCurrentPage((p) => Math.min(pdf.totalPages, p + 1))}
                        disabled={currentPage === pdf.totalPages}
                        className="p-1.5 sm:p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        aria-label="Next Page"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Desktop Zoom Controls */}
                  <div className="hidden md:flex items-center bg-slate-900 border border-slate-700 rounded-lg px-1.5 py-1 gap-1">
                    <button
                      type="button"
                      onClick={() => handleZoom(-10)}
                      className="p-1 text-slate-400 hover:text-white cursor-pointer"
                      title="Zoom Out"
                      aria-label="Zoom Out"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-[11px] text-slate-300 min-w-[36px] text-center tabular-nums">
                      {zoomLevel}%
                    </span>
                    <button
                      type="button"
                      onClick={() => handleZoom(10)}
                      className="p-1 text-slate-400 hover:text-white cursor-pointer"
                      title="Zoom In"
                      aria-label="Zoom In"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Primary Document Action Buttons */}
              {hasOfficialPdf ? (
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <a
                    href={encodedPdfUrl}
                    download={product.pdfFileName || `${product.sku}_Brochure.pdf`}
                    className="flex-1 sm:flex-initial py-2 sm:py-1.5 px-3 bg-cyan-700 hover:bg-cyan-600 text-white font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer text-xs shadow-xs whitespace-nowrap min-h-[38px] sm:min-h-0"
                    title="Download Manufacturer PDF"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href={encodedPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-initial py-2 sm:py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg border border-slate-700 flex items-center justify-center gap-1.5 transition-colors text-xs whitespace-nowrap min-h-[38px] sm:min-h-0"
                    title="Open PDF in new browser tab"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    <span>Open PDF</span>
                  </a>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handlePrintToPdf}
                  className="w-full sm:w-auto py-2 sm:py-1.5 px-3.5 bg-cyan-700 hover:bg-cyan-600 text-white font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer text-xs shadow-xs whitespace-nowrap min-h-[40px] sm:min-h-0"
                  title="Print or Save Spec Sheet as PDF"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" />
                  <span>Print / Save as PDF</span>
                </button>
              )}

              {/* Desktop Close Button */}
              <button
                type="button"
                onClick={onClose}
                className="hidden sm:flex p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer ml-0.5"
                aria-label="Close Spec Viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body: Direct Official PDF (when available) OR Custom Spec Sheet Fallback */}
          {hasOfficialPdf ? (
            <div className="flex-1 bg-slate-950 flex flex-col overflow-hidden relative">
              {/* Desktop Embedded PDF Viewer */}
              <iframe
                src={`${encodedPdfUrl}#toolbar=1&navpanes=0`}
                title={`${product.name} Official Manufacturer PDF`}
                className="hidden sm:block w-full h-full flex-1 border-0 bg-slate-900"
              />

              {/* Mobile Native PDF Launcher (avoids broken mobile iframe PDF scrolling) */}
              <div className="flex sm:hidden flex-1 flex-col justify-between p-5 bg-[#040B16] text-white overflow-y-auto">
                <div className="space-y-5 my-auto max-w-sm mx-auto w-full text-center">
                  <div className="w-16 h-16 rounded-2xl bg-cyan-950/80 border border-cyan-700/50 text-cyan-300 flex items-center justify-center mx-auto">
                    <FileText className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-[11px] text-cyan-300 font-semibold">
                      Official Manufacturer Brochure · PDF
                    </div>
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Open the full multi-page clinical brochure directly in your device PDF reader or save a copy offline.
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 text-left text-xs space-y-1.5">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Brand</span>
                      <span className="font-semibold text-white">{product.brand}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Document</span>
                      <span className="font-mono text-cyan-300 truncate max-w-[180px]">
                        {product.pdfFileName || `${product.sku}.pdf`}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <a
                      href={encodedPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-5 bg-white text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg min-h-[44px]"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Official PDF Brochure</span>
                    </a>

                    <a
                      href={encodedPdfUrl}
                      download={product.pdfFileName || `${product.sku}_Brochure.pdf`}
                      className="w-full py-3.5 px-5 bg-white/10 border border-white/15 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 min-h-[44px]"
                    >
                      <Download className="w-4 h-4 text-cyan-300" />
                      <span>Download PDF to Device</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Custom Technical Spec Sheet Canvas (Fallback for SKUs without an uploaded PDF) */
            <div className="flex-1 bg-slate-950/90 overflow-auto p-3 sm:p-8 flex justify-center items-start">
              <div
                style={
                  zoomLevel !== 100
                    ? { transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }
                    : undefined
                }
                className="w-full max-w-[850px] bg-white text-slate-900 shadow-2xl rounded-lg sm:rounded-sm border border-slate-300 transition-transform duration-200 p-4 sm:p-10 md:p-12"
              >
                {renderSpecPageMarkup(activePageData, currentPage - 1, false)}
              </div>
            </div>
          )}

          {/* Footer Action Strip */}
          <div className="bg-slate-950 border-t border-slate-800 px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col xs:flex-row items-stretch xs:items-center justify-between gap-2.5 text-xs text-slate-300 shrink-0">
            <div className="flex items-center gap-2 justify-center xs:justify-start">
              <FileCheck className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="hidden sm:inline">
                {hasOfficialPdf ? 'Official Manufacturer Dossier' : 'Technical Specification Sheet'}
              </span>
              <span className="font-mono text-cyan-300">[{product.sku}]</span>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(product);
              }}
              className="py-2.5 sm:py-1.5 px-4 bg-cyan-700 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs min-h-[42px] sm:min-h-0"
            >
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span>Enquire for Quote on this Model</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dedicated Print Portal for Clean Multi-Page Save-as-PDF Output */}
      {!hasOfficialPdf &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="smp-spec-print-portal hidden bg-white text-slate-900">
            {pdf.pages.map((page, idx) => renderSpecPageMarkup(page, idx, true))}
          </div>,
          document.body
        )}
    </>
  );
};
