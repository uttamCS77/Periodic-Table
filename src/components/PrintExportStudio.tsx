import React, { useRef, useState } from 'react';
import { Download, Printer, Grid2X2, FileText, Image as ImageIcon, Layers, LayoutGrid } from 'lucide-react';
import { MasterPosterSVG, PosterViewMode, TILE_LABELS } from './MasterPosterSVG';
import { TrendsOverviewSheetSVG, OVERVIEW_H, OVERVIEW_W } from './TrendsOverviewSheetSVG';

export type PrintTarget = 'single-a4' | 'tiles-4' | 'trends-a4' | 'reference-a4' | 'complete-bundle';

type StudioPreviewMode = PosterViewMode | 'trends-a4';

interface PrintExportStudioProps {
  onTriggerPrint: (target: PrintTarget) => void;
}

export const PrintExportStudio: React.FC<PrintExportStudioProps> = ({ onTriggerPrint }) => {
  const [previewMode, setPreviewMode] = useState<StudioPreviewMode>('master');
  const exportSvgRef = useRef<SVGSVGElement | null>(null);
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  const serializeSvg = (svgEl: SVGSVGElement, width: number, height: number): string => {
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', String(width));
    clone.setAttribute('height', String(height));
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
  };

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownloadSVG = () => {
    if (!exportSvgRef.current) return;
    const isMaster = previewMode === 'master';
    const isTrends = previewMode === 'trends-a4';
    const w = isMaster ? 2376 : isTrends ? OVERVIEW_W : 1272;
    const h = isMaster ? 1680 : isTrends ? OVERVIEW_H : 900;
    const svgString = serializeSvg(exportSvgRef.current, w, h);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const filename = isMaster
      ? 'periodic-table-master-poster.svg'
      : isTrends
      ? 'periodic-trends-a4-overview.svg'
      : `periodic-table-a4-${previewMode}.svg`;
    downloadBlob(blob, filename);
    setExportStatus(`Downloaded ${filename} (vector SVG)`);
  };

  const handleDownloadPNG = () => {
    if (!exportSvgRef.current) return;
    const isMaster = previewMode === 'master';
    const isTrends = previewMode === 'trends-a4';
    const w = isMaster ? 4752 : isTrends ? OVERVIEW_W * 2 : 2544; // 2x high-resolution rasterization
    const h = isMaster ? 3360 : isTrends ? OVERVIEW_H * 2 : 1800;
    const svgString = serializeSvg(exportSvgRef.current, w, h);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#FAF9F5';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob((pngBlob) => {
          if (pngBlob) {
            const filename = isMaster
              ? 'periodic-table-master-poster-4k.png'
              : isTrends
              ? 'periodic-trends-a4-overview-hd.png'
              : `periodic-table-a4-${previewMode}.png`;
            downloadBlob(pngBlob, filename);
            setExportStatus(`Downloaded ${filename} (${w}×${h}px)`);
          }
          URL.revokeObjectURL(url);
        }, 'image/png');
      } else {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setExportStatus('PNG conversion unavailable in this browser; use Vector SVG or Save as PDF.');
    };
    img.src = url;
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
            A4 Printable PDF &amp; Vector Poster Studio
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Print a 1-page A4 overview, a 4-sheet A4 cutout wall poster (exact 2×2 cropped assembly with alignment crosshairs), or download crisp vector SVG &amp; 4K PNG files.
          </p>
        </div>
        {exportStatus && (
          <div className="text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
            {exportStatus}
          </div>
        )}
      </div>

      {/* Print Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <button
          type="button"
          onClick={() => onTriggerPrint('single-a4')}
          className="text-left p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-400 transition-colors space-y-2"
        >
          <div className="flex items-center justify-between">
            <Printer className="w-5 h-5 text-slate-700" />
            <span className="text-[11px] font-mono text-slate-500">1 Page · A4</span>
          </div>
          <div className="text-sm font-bold text-slate-900">1-Page A4 Master Table</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Fits all 118 confirmed + 119–120 hypothetical elements on a single A4 landscape sheet.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onTriggerPrint('tiles-4')}
          className="text-left p-4 rounded-xl border border-indigo-300 bg-indigo-50/40 hover:border-indigo-500 transition-colors space-y-2"
        >
          <div className="flex items-center justify-between">
            <Grid2X2 className="w-5 h-5 text-indigo-700" />
            <span className="text-[11px] font-mono font-semibold text-indigo-700">4 Sheets · A2 Wall</span>
          </div>
          <div className="text-sm font-bold text-slate-900">4-Sheet A4 Cutout Poster</div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Prints 4 exact cropped A4 sheets with + alignment marks &amp; overlap seams for maximum wall legibility.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onTriggerPrint('trends-a4')}
          className="text-left p-4 rounded-xl border border-emerald-300 bg-emerald-50/40 hover:border-emerald-500 transition-colors space-y-2"
        >
          <div className="flex items-center justify-between">
            <LayoutGrid className="w-5 h-5 text-emerald-700" />
            <span className="text-[11px] font-mono font-semibold text-emerald-700">1 Page · A4</span>
          </div>
          <div className="text-sm font-bold text-slate-900">A4 Trends Overview (A–K)</div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Single-page revision sheet merging only the general Period &amp; Group trend diagrams for A–K.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onTriggerPrint('reference-a4')}
          className="text-left p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-400 transition-colors space-y-2"
        >
          <div className="flex items-center justify-between">
            <FileText className="w-5 h-5 text-slate-700" />
            <span className="text-[11px] font-mono text-slate-500">Multi-Page · A4</span>
          </div>
          <div className="text-sm font-bold text-slate-900">Properties &amp; JEE Reference</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Prints Properties A–K diagrams, Master Trend Table, Groups/Families &amp; JEE Exceptions.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onTriggerPrint('complete-bundle')}
          className="text-left p-4 rounded-xl border border-slate-900 bg-slate-900 text-white hover:bg-slate-800 transition-colors space-y-2"
        >
          <div className="flex items-center justify-between">
            <Layers className="w-5 h-5 text-white" />
            <span className="text-[11px] font-mono text-slate-300">Full PDF Pack</span>
          </div>
          <div className="text-sm font-bold">Complete Master Bundle</div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Saves all 4 A4 poster cutout sheets plus the complete JEE properties &amp; exceptions pack.
          </p>
        </button>
      </div>

      {/* Interactive Cutout Preview & Vector Downloads */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['master', 'Full Master Poster'],
                ['tile-1', 'Sheet 1 (Top-Left)'],
                ['tile-2', 'Sheet 2 (Top-Right)'],
                ['tile-3', 'Sheet 3 (Bottom-Left)'],
                ['tile-4', 'Sheet 4 (Bottom-Right)'],
                ['trends-a4', 'A4 Trends Overview (A–K)'],
              ] as [StudioPreviewMode, string][]
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setPreviewMode(mode)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  previewMode === mode
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadSVG}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Download Vector SVG
            </button>
            <button
              type="button"
              onClick={handleDownloadPNG}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              Download High-Res PNG
            </button>
          </div>
        </div>

        {/* Active Sheet Info */}
        <div className="px-5 py-2.5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            {previewMode === 'master'
              ? 'Full Master Poster (594mm × 420mm A2 Landscape · Exact 2×2 A4 Grid)'
              : previewMode === 'trends-a4'
              ? 'Single-Page A4 Trends Overview Sheet (297mm × 210mm A4 Landscape · General Period & Group Diagrams A–K)'
              : `${TILE_LABELS[previewMode].title} — ${TILE_LABELS[previewMode].subtitle}`}
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            {previewMode === 'trends-a4'
              ? 'General trends only · Optimized for 1-page A4 revision'
              : 'Seams sit in clean gutters between Grp 9/10 and Per 5/6 (zero sliced elements)'}
          </span>
        </div>

        <div className="p-4 bg-[#E9EBEF]">
          <div className="mx-auto max-w-6xl shadow-md rounded-md overflow-hidden bg-[#FAF9F5] border border-slate-300">
            {previewMode === 'trends-a4' ? (
              <TrendsOverviewSheetSVG svgRef={exportSvgRef} />
            ) : (
              <MasterPosterSVG
                svgRef={exportSvgRef}
                mode={previewMode}
                showCutoutGuides={previewMode !== 'master'}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
