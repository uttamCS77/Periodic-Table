/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { Printer, Search, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import {
  ALL_ELEMENTS_WITH_HYPOTHETICAL,
  ChemicalElement,
  ElementCategory,
} from './data/elements';
import { MasterPosterSVG } from './components/MasterPosterSVG';
import { ElementInspectorModal } from './components/ElementInspectorModal';
import { PeriodicPropertiesView } from './components/PeriodicPropertiesView';
import { FamiliesAndExceptionsView } from './components/FamiliesAndExceptionsView';
import { PrintExportStudio, PrintTarget } from './components/PrintExportStudio';
import { TrendsOverviewSheetSVG } from './components/TrendsOverviewSheetSVG';

type ActiveSection = 'chart' | 'properties' | 'families' | 'exceptions' | 'print';

const CATEGORY_FILTER_OPTIONS: { id: ElementCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Categories (118 + 2)' },
  { id: 'hydrogen', label: 'Hydrogen (Special)' },
  { id: 'alkali-metal', label: 'Alkali Metals (Grp 1)' },
  { id: 'alkaline-earth', label: 'Alkaline Earth (Grp 2)' },
  { id: 'transition-metal', label: 'Transition Metals (d)' },
  { id: 'post-transition', label: 'Post-Transition Metals' },
  { id: 'metalloid', label: 'Metalloids' },
  { id: 'reactive-nonmetal', label: 'Other Non-Metals' },
  { id: 'halogen', label: 'Halogens (Grp 17)' },
  { id: 'noble-gas', label: 'Noble Gases (Grp 18)' },
  { id: 'lanthanide', label: 'Lanthanides (4f)' },
  { id: 'actinide', label: 'Actinides (5f)' },
  { id: 'unknown', label: 'Unknown Properties (109–118)' },
  { id: 'hypothetical', label: 'Predicted / Unconfirmed (119–120)' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('chart');
  const [selectedElement, setSelectedElement] = useState<ChemicalElement | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ElementCategory | 'all'>('all');
  const [activeBlock, setActiveBlock] = useState<'all' | 's' | 'p' | 'd' | 'f'>('all');
  const [zoomExpanded, setZoomExpanded] = useState(false);
  const [printTarget, setPrintTarget] = useState<PrintTarget>('single-a4');

  const matchedElements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q && activeCategory === 'all' && activeBlock === 'all') return ALL_ELEMENTS_WITH_HYPOTHETICAL;
    return ALL_ELEMENTS_WITH_HYPOTHETICAL.filter((el) => {
      if (activeCategory !== 'all' && el.category !== activeCategory) return false;
      if (activeBlock !== 'all' && el.block !== activeBlock) return false;
      if (q) {
        return (
          el.name.toLowerCase().includes(q) ||
          el.symbol.toLowerCase().includes(q) ||
          String(el.z) === q
        );
      }
      return true;
    });
  }, [searchQuery, activeCategory, activeBlock]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setActiveBlock('all');
  };

  const handleTriggerPrint = (target: PrintTarget) => {
    setPrintTarget(target);
    setTimeout(() => {
      window.print();
    }, 80);
  };

  const navItems: { id: ActiveSection; label: string }[] = [
    { id: 'chart', label: 'Master Chart' },
    { id: 'properties', label: 'Properties & Trends' },
    { id: 'families', label: 'Groups & Families' },
    { id: 'exceptions', label: 'JEE Exceptions' },
    { id: 'print', label: 'Print & Export' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7] text-slate-900">
      {/* ==================== TOP BAR (3-ZONE CONTRACT) ==================== */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 print:hidden">
        <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setActiveSection('chart')}
            className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Periodic Table Master
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  activeSection === item.id
                    ? 'text-slate-900 border-slate-900 font-semibold'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setActiveSection('print')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
          </div>
        </div>

        {/* Mobile Nav Strip */}
        <div className="md:hidden border-t border-slate-200 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveSection(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
                activeSection === item.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* ==================== MAIN INTERACTIVE WORKSPACE ==================== */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 print:hidden">
        {activeSection === 'chart' && (
          <div className="space-y-4">
            {/* Workspace Toolbar */}
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 flex-1">
                {/* Search */}
                <div className="relative min-w-[220px] flex-1 max-w-xs">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search element, symbol, or Z..."
                    aria-label="Search elements"
                    className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-400"
                  />
                </div>

                {/* Block Segmented Filter */}
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['all', 's', 'p', 'd', 'f'] as const).map((blk) => (
                    <button
                      key={blk}
                      type="button"
                      onClick={() => setActiveBlock(blk)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                        activeBlock === blk
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {blk === 'all' ? 'All Blocks' : `${blk}-block`}
                    </button>
                  ))}
                </div>

                {/* Category Select */}
                <select
                  value={activeCategory}
                  onChange={(e) => setActiveCategory(e.target.value as ElementCategory | 'all')}
                  aria-label="Filter by category"
                  className="px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/15"
                >
                  {CATEGORY_FILTER_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                {(searchQuery || activeCategory !== 'all' || activeBlock !== 'all') && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg border border-slate-200 bg-white"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                )}
              </div>

              {/* Right Controls: Match count & Zoom */}
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {matchedElements.length} / {ALL_ELEMENTS_WITH_HYPOTHETICAL.length} shown · Click any box to inspect
                </span>
                <button
                  type="button"
                  onClick={() => setZoomExpanded((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 whitespace-nowrap"
                >
                  {zoomExpanded ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                  {zoomExpanded ? 'Fit Screen' : 'Inspect 100%'}
                </button>
              </div>
            </div>

            {/* Interactive Vector Master Poster */}
            <div className="rounded-xl border border-slate-200 bg-[#FAF9F5] shadow-xs overflow-x-auto">
              <div className={zoomExpanded ? 'min-w-[2100px] p-2' : 'w-full p-2'}>
                <MasterPosterSVG
                  mode="master"
                  selectedZ={selectedElement?.z ?? null}
                  activeCategory={activeCategory}
                  activeBlock={activeBlock}
                  searchQuery={searchQuery}
                  onSelectElement={(el) => setSelectedElement(el)}
                  showCutoutGuides={false}
                />
              </div>
            </div>

            {/* Quick Category Summary Strip below chart */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
              <div>
                <span className="font-semibold text-slate-900">118 Confirmed Elements (IUPAC)</span>
                <span className="mx-2 text-slate-300">·</span>
                <span>2 Hypothetical Entries (119 Uue, 120 Ubn)</span>
                <span className="mx-2 text-slate-300">·</span>
                <span>Valence e⁻ Convention: (ns+np) for s/p; ns+(n−1)d for d-block</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveSection('properties')}
                  className="font-semibold text-indigo-700 hover:underline whitespace-nowrap"
                >
                  View Periodic Properties &amp; Trends →
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('print')}
                  className="font-semibold text-slate-900 hover:underline whitespace-nowrap"
                >
                  A4 Print &amp; 4-Sheet Cutouts →
                </button>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'properties' && (
          <PeriodicPropertiesView onPrintTrendsOverview={() => handleTriggerPrint('trends-a4')} />
        )}
        {activeSection === 'families' && <FamiliesAndExceptionsView section="families" />}
        {activeSection === 'exceptions' && <FamiliesAndExceptionsView section="exceptions" />}
        {activeSection === 'print' && <PrintExportStudio onTriggerPrint={handleTriggerPrint} />}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-4 px-6 text-xs text-slate-500 print:hidden">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Periodic Table Master Chart · Verified against IUPAC / CIAAW Standard Atomic Weights, NIST Atomic Spectra Database &amp; NCERT Chemistry
          </span>
          <span className="font-mono">Z = 1–118 Confirmed · 119–120 Unconfirmed</span>
        </div>
      </footer>

      {/* Element Detail Inspector Modal */}
      <ElementInspectorModal
        element={selectedElement}
        onClose={() => setSelectedElement(null)}
        onSelectElement={(el) => setSelectedElement(el)}
      />

      {/* ==================== PRINT-ONLY A4 RENDER PIPELINE ==================== */}
      <div className="hidden print:block">
        {printTarget === 'single-a4' && (
          <div className="a4-poster-page">
            <MasterPosterSVG mode="master" showCutoutGuides={false} className="w-full h-full object-contain" />
          </div>
        )}

        {printTarget === 'trends-a4' && (
          <div className="a4-poster-page">
            <TrendsOverviewSheetSVG className="w-full h-full object-contain" />
          </div>
        )}

        {(printTarget === 'tiles-4' || printTarget === 'complete-bundle') && (
          <>
            {(['tile-1', 'tile-2', 'tile-3', 'tile-4'] as const).map((tile) => (
              <div key={tile} className="a4-poster-page">
                <MasterPosterSVG mode={tile} showCutoutGuides={true} className="w-full h-full object-contain" />
              </div>
            ))}
          </>
        )}

        {(printTarget === 'reference-a4' || printTarget === 'complete-bundle') && (
          <div className="space-y-8 p-2">
            <PeriodicPropertiesView isPrintMode={true} />
            <div className="a4-ref-section">
              <FamiliesAndExceptionsView section="all" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
