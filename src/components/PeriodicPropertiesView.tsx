import React, { useRef, useState } from 'react';
import { Download, Printer } from 'lucide-react';
import { MASTER_TREND_TABLE, PERIODIC_PROPERTIES, PeriodicPropertyDetail } from '../data/periodicProperties';
import { TrendsOverviewSheetSVG, OVERVIEW_H, OVERVIEW_W } from './TrendsOverviewSheetSVG';

const MiniTrendDiagramSVG: React.FC<{ prop: PeriodicPropertyDetail }> = ({ prop }) => {
  const { acrossDir, downDir, acrossLabel, downLabel, diagonalLabel, highlightNote } = prop.miniDiagram;

  // Determine arrow colour & direction
  const acrossColor =
    acrossDir === 'right-up' ? '#059669' : acrossDir === 'right-down' ? '#DC2626' : '#4F46E5';
  const downColor =
    downDir === 'down-up' ? '#059669' : downDir === 'down-down' ? '#DC2626' : '#4F46E5';

  return (
    <svg
      viewBox="0 0 360 156"
      className="w-full h-auto rounded-lg border border-slate-200 bg-[#FAF9F5]"
      role="img"
      aria-label={`Mini periodic trend diagram for ${prop.title}`}
    >
      {/* Mini periodic table silhouette (Groups 1–18 shape) */}
      <g transform="translate(26, 28)" opacity="0.92">
        {/* s-block */}
        <rect x="0" y="0" width="12" height="58" fill="#FFE4E6" stroke="#94A3B8" strokeWidth="0.8" />
        <rect x="12" y="9" width="12" height="49" fill="#FFEDD5" stroke="#94A3B8" strokeWidth="0.8" />
        {/* d-block */}
        <rect x="24" y="27" width="84" height="31" fill="#FEF3C7" stroke="#94A3B8" strokeWidth="0.8" />
        {/* p-block */}
        <rect x="108" y="9" width="44" height="49" fill="#DBEAFE" stroke="#94A3B8" strokeWidth="0.8" />
        {/* Noble gases */}
        <rect x="152" y="0" width="12" height="58" fill="#F3E8FF" stroke="#94A3B8" strokeWidth="0.8" />
        {/* f-block */}
        <rect x="34" y="65" width="110" height="16" fill="#FCE7F3" stroke="#94A3B8" strokeWidth="0.8" />
      </g>

      {/* Across-Period Arrow (Top) */}
      <g>
        <line x1="26" y1="16" x2="184" y2="16" stroke={acrossColor} strokeWidth="2.4" />
        <polygon points="184,11 194,16 184,21" fill={acrossColor} />
      </g>

      {/* Down-Group Arrow (Left) */}
      <g>
        <line x1="14" y1="28" x2="14" y2="82" stroke={downColor} strokeWidth="2.4" />
        <polygon points="9,82 14,91 19,82" fill={downColor} />
      </g>

      {/* Right-side Trend Callouts */}
      <g style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <rect x="202" y="10" width="148" height="36" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <text x="210" y="24" fontSize="8.5" fontWeight="700" fill={acrossColor}>
          ACROSS PERIOD (→)
        </text>
        <text x="210" y="38" fontSize="8.8" fontWeight="600" fill="#0F172A">
          {acrossLabel.length > 26 ? acrossLabel.slice(0, 26) + '…' : acrossLabel}
        </text>

        <rect x="202" y="52" width="148" height="36" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <text x="210" y="66" fontSize="8.5" fontWeight="700" fill={downColor}>
          DOWN GROUP (↓)
        </text>
        <text x="210" y="80" fontSize="8.8" fontWeight="600" fill="#0F172A">
          {downLabel.length > 26 ? downLabel.slice(0, 26) + '…' : downLabel}
        </text>

        {/* Bottom Highlight Banner */}
        <rect x="14" y="114" width="336" height="32" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
        <text x="22" y="127" fontSize="8.5" fontWeight="700" fill="#334155">
          {diagonalLabel ? diagonalLabel : prop.title}
        </text>
        <text x="22" y="140" fontSize="8.5" fontWeight="600" fill="#475569" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
          Key: {highlightNote}
        </text>
      </g>
    </svg>
  );
};

export const PeriodicPropertiesView: React.FC<{
  isPrintMode?: boolean;
  onPrintTrendsOverview?: () => void;
}> = ({ isPrintMode = false, onPrintTrendsOverview }) => {
  const [viewTab, setViewTab] = useState<'detailed' | 'overview'>('detailed');
  const overviewSvgRef = useRef<SVGSVGElement | null>(null);

  const handleDownloadOverviewSVG = () => {
    if (!overviewSvgRef.current) return;
    const clone = overviewSvgRef.current.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', String(OVERVIEW_W));
    clone.setAttribute('height', String(OVERVIEW_H));
    const svgString =
      '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'periodic-trends-a4-overview.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Periodic Properties, Trend Diagrams &amp; JEE Exceptions (A–K)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Complete conceptual definitions, physical reasons (Z_eff &amp; shielding), visual mini-table trend diagrams, and high-yield JEE comparison traps.
          </p>
        </div>

        {!isPrintMode && (
          <div className="flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg shrink-0 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewTab('detailed')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                viewTab === 'detailed'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Detailed Properties &amp; Exceptions
            </button>
            <button
              type="button"
              onClick={() => setViewTab('overview')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                viewTab === 'overview'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              1-Page A4 Trends Overview (A–K)
            </button>
          </div>
        )}
      </div>

      {!isPrintMode && viewTab === 'overview' ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-700">
              <span className="font-bold text-slate-900">Single-Page A4 Overview Revision Sheet: </span>
              Displays only the general Period (→) &amp; Group (↓) trend diagrams for Properties A through K (no definitions, explanations, or exceptions).
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDownloadOverviewSVG}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Download Vector SVG
              </button>
              {onPrintTrendsOverview && (
                <button
                  type="button"
                  onClick={onPrintTrendsOverview}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save 1-Page A4 PDF
                </button>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#E9EBEF] p-4">
            <div className="mx-auto max-w-6xl shadow-md rounded-md overflow-hidden bg-[#FAF9F5] border border-slate-300">
              <TrendsOverviewSheetSVG svgRef={overviewSvgRef} />
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Properties A–K Grid */}
          <div className={isPrintMode ? 'grid grid-cols-2 gap-4' : 'grid grid-cols-1 lg:grid-cols-2 gap-6'}>
            {PERIODIC_PROPERTIES.map((prop) => (
              <article
                key={prop.id}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 break-inside-avoid"
              >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-mono font-semibold text-indigo-700">
                  Property {prop.letter}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {prop.title}
                </h3>
              </div>
              <div className="text-right text-xs font-mono text-slate-600 shrink-0">
                <div>→ {prop.acrossPeriod.summary}</div>
                <div>↓ {prop.downGroup.summary}</div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">Definition: </span>
              {prop.definition}
            </p>

            {/* Visual Mini Periodic Table Diagram */}
            <MiniTrendDiagramSVG prop={prop} />

            {/* Across Period & Down Group */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
                <div className="font-bold text-slate-900">Across a Period (→)</div>
                <p className="text-slate-700 mt-1 leading-relaxed">{prop.acrossPeriod.detail}</p>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
                <div className="font-bold text-slate-900">Down a Group (↓)</div>
                <p className="text-slate-700 mt-1 leading-relaxed">{prop.downGroup.detail}</p>
              </div>
            </div>

            {/* Physical Reason */}
            <div className="text-xs text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">Physical Explanation: </span>
              {prop.physicalReason}
            </div>

            {/* Exceptions & Comparison Traps */}
            <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3.5 space-y-1.5">
              <div className="text-xs font-bold text-amber-950">
                Important Exceptions &amp; JEE Comparison Rules
              </div>
              <ul className="space-y-1 text-xs text-amber-950/90 list-disc pl-4 leading-relaxed">
                {prop.exceptionsAndTraps.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              {prop.jeeRulesAndNotes.length > 0 && (
                <div className="pt-1.5 mt-1.5 border-t border-amber-200/80 text-[11px] text-amber-900 space-y-0.5">
                  {prop.jeeRulesAndNotes.map((note, idx) => (
                    <p key={idx}>• {note}</p>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Master Periodic Trend Summary Table */}
      <section className="rounded-xl border border-slate-200 bg-white overflow-hidden break-inside-avoid">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
          <h3 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Periodic Trend Master Summary Table
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Rapid revision matrix distinguishing general periodic trends (↑ / ↓) from mandatory JEE exceptions.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100/80 border-b border-slate-200 text-slate-900 font-bold">
                <th className="py-3 px-4 w-52">Periodic Property</th>
                <th className="py-3 px-4 w-56">Across a Period (→)</th>
                <th className="py-3 px-4 w-56">Down a Group (↓)</th>
                <th className="py-3 px-4">Key Exceptions &amp; Qualifications</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {MASTER_TREND_TABLE.map((row) => (
                <tr key={row.property} className="hover:bg-slate-50/70">
                  <td className="py-2.5 px-4 font-semibold text-slate-900">{row.property}</td>
                  <td className="py-2.5 px-4 font-mono text-xs font-medium text-slate-800">{row.acrossPeriod}</td>
                  <td className="py-2.5 px-4 font-mono text-xs font-medium text-slate-800">{row.downGroup}</td>
                  <td className="py-2.5 px-4 text-xs text-slate-700 leading-relaxed">{row.exceptionsNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
        </>
      )}
    </div>
  );
};
