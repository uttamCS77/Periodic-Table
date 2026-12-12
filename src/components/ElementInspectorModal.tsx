import React from 'react';
import { X, ChevronLeft, ChevronRight, AlertTriangle, Atom } from 'lucide-react';
import { ALL_ELEMENTS_WITH_HYPOTHETICAL, CATEGORY_META, ChemicalElement } from '../data/elements';

interface ElementInspectorModalProps {
  element: ChemicalElement | null;
  onClose: () => void;
  onSelectElement: (el: ChemicalElement) => void;
}

export const ElementInspectorModal: React.FC<ElementInspectorModalProps> = ({
  element,
  onClose,
  onSelectElement,
}) => {
  if (!element) return null;

  const meta = CATEGORY_META[element.category];
  const currentIndex = ALL_ELEMENTS_WITH_HYPOTHETICAL.findIndex((e) => e.z === element.z);
  const prevEl = currentIndex > 0 ? ALL_ELEMENTS_WITH_HYPOTHETICAL[currentIndex - 1] : null;
  const nextEl =
    currentIndex < ALL_ELEMENTS_WITH_HYPOTHETICAL.length - 1
      ? ALL_ELEMENTS_WITH_HYPOTHETICAL[currentIndex + 1]
      : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px] print:hidden"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="element-inspector-title"
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b border-slate-200"
          style={{ backgroundColor: meta.fill }}
        >
          <div className="flex items-center gap-4">
            <div
              className="flex flex-col items-center justify-center w-16 h-16 rounded-lg border-2 bg-white/85"
              style={{ borderColor: meta.stroke }}
            >
              <span className="text-[11px] font-mono font-semibold text-slate-600 leading-none">
                Z = {element.z}
              </span>
              <span className="text-2xl font-extrabold text-slate-900 leading-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
                {element.symbol}
              </span>
            </div>
            <div>
              <h2
                id="element-inspector-title"
                className="text-xl font-bold text-slate-900"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {element.name}
              </h2>
              <p className="text-xs font-medium text-slate-700 mt-0.5">
                {meta.label} · {element.groupFamily}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => prevEl && onSelectElement(prevEl)}
              disabled={!prevEl}
              className="p-2 rounded-lg border border-slate-300/80 bg-white/80 text-slate-700 hover:bg-white disabled:opacity-35 transition-colors"
              title="Previous element"
              aria-label="Previous element"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => nextEl && onSelectElement(nextEl)}
              disabled={!nextEl}
              className="p-2 rounded-lg border border-slate-300/80 bg-white/80 text-slate-700 hover:bg-white disabled:opacity-35 transition-colors"
              title="Next element"
              aria-label="Next element"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg border border-slate-300/80 bg-white/80 text-slate-700 hover:bg-white transition-colors ml-1"
              aria-label="Close inspector"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {element.isHypothetical && (
            <div className="flex items-start gap-3 p-3.5 rounded-lg border border-amber-300 bg-amber-50 text-amber-950 text-xs leading-relaxed">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Hypothetical / Unconfirmed Element (Z = {element.z})</p>
                <p className="mt-0.5">
                  Not yet synthesized or officially confirmed by IUPAC. Official name, atomic mass, and experimental properties do not exist and are intentionally not fabricated.
                </p>
              </div>
            </div>
          )}

          {/* Core Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
              <div className="text-[11px] text-slate-500 font-medium">Atomic Mass</div>
              <div className="text-sm font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                {element.isHypothetical ? 'Unconfirmed' : `${element.atomicMass} u`}
              </div>
              {element.isMassBracketed && (
                <div className="text-[10px] text-slate-500 mt-0.5">Longest-lived isotope</div>
              )}
            </div>

            <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
              <div className="text-[11px] text-slate-500 font-medium">Position</div>
              <div className="text-sm font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                Grp {element.group} · Per {element.period} · {element.block}-blk
              </div>
            </div>

            <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
              <div className="text-[11px] text-slate-500 font-medium">Valence e⁻</div>
              <div className="text-sm font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                {element.valenceElectrons}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">
                {element.block === 'd'
                  ? 'ns + (n−1)d count'
                  : element.block === 'f'
                  ? 'Common +3 state'
                  : 'ns + np count'}
              </div>
            </div>

            <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
              <div className="text-[11px] text-slate-500 font-medium">State (STP)</div>
              <div className="text-sm font-semibold text-slate-900 mt-0.5">
                {element.stateAtSTP}
                {element.isRadioactive && !element.isHypothetical ? ' · Radioactive' : ''}
              </div>
            </div>
          </div>

          {/* Electron Configuration & Periodic Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-lg border border-slate-200 bg-white">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <Atom className="w-3.5 h-3.5 text-slate-500" />
                Ground-State Electron Configuration
              </div>
              <div className="text-base font-mono font-semibold text-slate-900 mt-1.5">
                {element.electronConfig}
              </div>
              {element.isExceptionalConfig && (
                <div className="text-[11px] font-medium text-amber-800 mt-1">
                  ★ Exceptional Aufbau / relativistic ground-state configuration
                </div>
              )}
            </div>

            <div className="p-3.5 rounded-lg border border-slate-200 bg-white grid grid-cols-2 gap-y-2 gap-x-3 text-xs">
              <div>
                <div className="text-slate-500">1st Ionisation (IE₁)</div>
                <div className="font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  {element.ionizationEnthalpy1 === '—' ? '—' : `${element.ionizationEnthalpy1} kJ/mol`}
                </div>
              </div>
              <div>
                <div className="text-slate-500">Electronegativity (χ)</div>
                <div className="font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  {element.electronegativity}
                </div>
              </div>
              <div>
                <div className="text-slate-500">Covalent Radius</div>
                <div className="font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  {element.covalentRadiusPm === '—' ? '—' : `${element.covalentRadiusPm} pm`}
                </div>
              </div>
              <div>
                <div className="text-slate-500">Oxidation States</div>
                <div className="font-mono font-semibold text-slate-900 mt-0.5">
                  {element.oxidationStates}
                </div>
              </div>
            </div>
          </div>

          {/* Category Explanation & JEE Notes */}
          <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed border-t border-slate-200 pt-4">
            <p>
              <span className="font-semibold text-slate-900">Category Characteristics: </span>
              {meta.description}
            </p>
            {element.jeeNote && (
              <div className="p-3 rounded-lg border border-indigo-200 bg-indigo-50/60 text-indigo-950">
                <span className="font-bold">JEE Key Note: </span>
                {element.jeeNote}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
