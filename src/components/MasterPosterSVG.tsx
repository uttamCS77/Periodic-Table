import React from 'react';
import {
  ALL_ELEMENTS_WITH_HYPOTHETICAL,
  CATEGORY_META,
  ChemicalElement,
  ElementCategory,
  getElementGridPosition,
} from '../data/elements';

export type PosterViewMode =
  | 'master'
  | 'tile-1' // Top-Left: Groups 1-9, Periods 1-5
  | 'tile-2' // Top-Right: Groups 10-18, Periods 1-5
  | 'tile-3' // Bottom-Left: Groups 1-9, Periods 6-8 + f-block left
  | 'tile-4'; // Bottom-Right: Groups 10-18, Periods 6-8 + f-block right

export const MASTER_W = 2376;
export const MASTER_H = 1680;
export const SEAM_X = 1188;
export const SEAM_Y = 840;

// Exact A4 Landscape aspect ratio (1.41428) crop boxes with generous overlap around seams
export const POSTER_VIEWBOXES: Record<PosterViewMode, string> = {
  master: `0 0 ${MASTER_W} ${MASTER_H}`,
  'tile-1': `-42 -30 1272 900`, // x: -42..1230 (42 overlap past 1188), y: -30..870 (30 overlap past 840)
  'tile-2': `${SEAM_X - 42} -30 1272 900`, // x: 1146..2418
  'tile-3': `-42 ${SEAM_Y - 30} 1272 900`, // y: 810..1710
  'tile-4': `${SEAM_X - 42} ${SEAM_Y - 30} 1272 900`,
};

export const TILE_LABELS: Record<Exclude<PosterViewMode, 'master'>, { title: string; subtitle: string }> = {
  'tile-1': {
    title: 'Sheet 1 of 4 · Top-Left',
    subtitle: 'Groups 1–9 · Periods 1–5 · Legend & Atomic Key',
  },
  'tile-2': {
    title: 'Sheet 2 of 4 · Top-Right',
    subtitle: 'Groups 10–18 · Periods 1–5 · Metalloid Staircase & H/He Notes',
  },
  'tile-3': {
    title: 'Sheet 3 of 4 · Bottom-Left',
    subtitle: 'Groups 1–9 · Periods 6–7, Hypothetical 119–120 & f-Block (La–Sm, Ac–Pu)',
  },
  'tile-4': {
    title: 'Sheet 4 of 4 · Bottom-Right',
    subtitle: 'Groups 10–18 · Periods 6–7, f-Block (Eu–Lu, Am–Lr) & Conventions',
  },
};

const CELL_W = 114;
const CELL_H = 120;
const GAP_X = 8;
const GAP_Y = 8;

function getColX(col: number): number {
  // Cols 1..9 end at 1180; Cols 10..18 start at 1196
  if (col <= 9) {
    return 90 + (col - 1) * (CELL_W + GAP_X);
  }
  return 1196 + (col - 10) * (CELL_W + GAP_X);
}

function getRowY(row: number): number {
  // Rows 1..5 in top half (198..830); Seam at 840; Rows 6..7 start at 850; Row 8 at 1114; f-block rows 9,10 at 1278, 1406
  if (row >= 1 && row <= 5) {
    return 198 + (row - 1) * (CELL_H + GAP_Y);
  }
  if (row === 6) return 850;
  if (row === 7) return 850 + CELL_H + GAP_Y; // 978
  if (row === 8) return 1114; // Hypothetical Period 8 (119, 120)
  if (row === 9) return 1278; // Lanthanides
  return 1406; // Actinides (row === 10)
}

const GROUP_OLD_NUMBERS: Record<number, string> = {
  1: 'IA',
  2: 'IIA',
  3: 'IIIB',
  4: 'IVB',
  5: 'VB',
  6: 'VIB',
  7: 'VIIB',
  8: 'VIII',
  9: 'VIII',
  10: 'VIII',
  11: 'IB',
  12: 'IIB',
  13: 'IIIA',
  14: 'IVA',
  15: 'VA',
  16: 'VIA',
  17: 'VIIA',
  18: '0 / VIIIA',
};

const LEGEND_ORDER: ElementCategory[] = [
  'hydrogen',
  'alkali-metal',
  'alkaline-earth',
  'transition-metal',
  'post-transition',
  'metalloid',
  'reactive-nonmetal',
  'halogen',
  'noble-gas',
  'lanthanide',
  'actinide',
  'unknown',
  'hypothetical',
];

interface MasterPosterSVGProps {
  mode?: PosterViewMode;
  selectedZ?: number | null;
  activeCategory?: ElementCategory | 'all';
  activeBlock?: 'all' | 's' | 'p' | 'd' | 'f';
  searchQuery?: string;
  onSelectElement?: (el: ChemicalElement) => void;
  svgRef?: React.RefObject<SVGSVGElement | null>;
  className?: string;
  showCutoutGuides?: boolean;
}

export const MasterPosterSVG: React.FC<MasterPosterSVGProps> = ({
  mode = 'master',
  selectedZ = null,
  activeCategory = 'all',
  activeBlock = 'all',
  searchQuery = '',
  onSelectElement,
  svgRef,
  className = 'w-full h-auto block',
  showCutoutGuides,
}) => {
  const isTile = mode !== 'master';
  const renderGuides = showCutoutGuides ?? isTile;
  const q = searchQuery.trim().toLowerCase();

  const isHighlighted = (el: ChemicalElement): boolean => {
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
  };

  // Metalloid staircase coordinates separating metals (left/below) & non-metals (right/above)
  const col13X = getColX(13);
  const col14X = getColX(14);
  const col15X = getColX(15);
  const col16X = getColX(16);
  const col17X = getColX(17);

  const row2Y = getRowY(2);
  const row3Y = getRowY(3);
  const row4Y = getRowY(4);
  const row5Y = getRowY(5);
  const row6Y = getRowY(6);

  const stairPoints = [
    `${col13X - 4},${row2Y - 4}`,
    `${col13X - 4},${row2Y + CELL_H + 4}`,
    `${col14X - 4},${row2Y + CELL_H + 4}`,
    `${col14X - 4},${row3Y + CELL_H + 4}`,
    `${col15X - 4},${row3Y + CELL_H + 4}`,
    `${col15X - 4},${row4Y + CELL_H + 4}`,
    `${col16X - 4},${row4Y + CELL_H + 4}`,
    `${col16X - 4},${row5Y + CELL_H + 4}`,
    `${col17X - 4},${row5Y + CELL_H + 4}`,
    `${col17X - 4},${row6Y + CELL_H + 4}`,
  ].join(' ');

  const col3X = getColX(3);
  const col4X = getColX(4);
  const col18X = getColX(18);
  const row7Y = getRowY(7);
  const row9Y = getRowY(9);
  const row10Y = getRowY(10);

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={POSTER_VIEWBOXES[mode]}
      className={className}
      role="img"
      aria-label="Master Periodic Table of Elements — 118 Confirmed Elements plus Hypothetical 119 and 120"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Crisp Ivory Paper Canvas */}
      <rect x="-120" y="-120" width={MASTER_W + 240} height={MASTER_H + 240} fill="#FAF9F5" />

      {/* Outer Poster Frame (drawn strictly inside master bounds) */}
      <rect
        x="24"
        y="20"
        width={MASTER_W - 48}
        height={MASTER_H - 40}
        rx="8"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="2"
      />

      {/* ==================== HEADER ZONE (Left of SEAM_X = 1188) ==================== */}
      <g>
        <text
          x="90"
          y="72"
          fontSize="36"
          fontWeight="800"
          fill="#0F172A"
          style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: '-0.02em' }}
        >
          PERIODIC TABLE OF THE ELEMENTS
        </text>
        <text x="90" y="99" fontSize="14" fontWeight="600" fill="#475569">
          JEE Master Reference Chart · 118 IUPAC Confirmed Elements + Hypothetical 119–120 · Groups 1–18 · Periods 1–7 · s, p, d, f Blocks
        </text>
      </g>

      {/* ==================== HEADER ZONE (Right of SEAM_X = 1188) ==================== */}
      <g>
        <rect x="1212" y="38" width="1074" height="72" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="1232" y="61" fontSize="12.5" fontWeight="700" fill="#0F172A">
          QUICK PERIODIC TRENDS ACROSS PERIOD (→) &amp; DOWN GROUP (↓)
        </text>
        <text x="1232" y="81" fontSize="11.5" fill="#334155" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
          Atomic Radius: ↓ (→) · ↑ (↓)  |  IE₁: ↑ (→) · ↓ (↓)  |  Electronegativity: ↑ (→) · ↓ (↓)
        </text>
        <text x="1232" y="99" fontSize="11.5" fill="#334155" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
          Metallic Char.: ↓ (→) · ↑ (↓) |  |ΔegH|: ↑ (→ to Grp 17) [Cl &gt; F, S &gt; O]  |  Z_eff: ↑ (→)
        </text>
      </g>

      {/* ==================== BLOCK DIVISIONS & LABELS ==================== */}
      {/* s-block (Groups 1–2) */}
      <g>
        <path
          d={`M ${getColX(1)},142 L ${getColX(1)},130 L ${getColX(2) + CELL_W},130 L ${getColX(2) + CELL_W},142`}
          fill="none"
          stroke="#E11D48"
          strokeWidth="2.5"
        />
        <text x={(getColX(1) + getColX(2) + CELL_W) / 2} y="124" textAnchor="middle" fontSize="13" fontWeight="700" fill="#9F1239">
          s-BLOCK (ns¹⁻²) · Representative
        </text>
      </g>

      {/* d-block (Groups 3–12) — split cleanly around SEAM_X */}
      <g>
        <path
          d={`M ${getColX(3)},142 L ${getColX(3)},130 L 1172,130`}
          fill="none"
          stroke="#D97706"
          strokeWidth="2.5"
        />
        <text x={(getColX(3) + 1172) / 2} y="124" textAnchor="middle" fontSize="13" fontWeight="700" fill="#92400E">
          d-BLOCK (Groups 3–9) · Transition Elements
        </text>
        <path
          d={`M 1204,130 L ${getColX(12) + CELL_W},130 L ${getColX(12) + CELL_W},142`}
          fill="none"
          stroke="#D97706"
          strokeWidth="2.5"
        />
        <text x={(1204 + getColX(12) + CELL_W) / 2} y="124" textAnchor="middle" fontSize="13" fontWeight="700" fill="#92400E">
          d-BLOCK (Groups 10–12)*
        </text>
      </g>

      {/* p-block (Groups 13–18) */}
      <g>
        <path
          d={`M ${getColX(13)},142 L ${getColX(13)},130 L ${getColX(18) + CELL_W},130 L ${getColX(18) + CELL_W},142`}
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.5"
        />
        <text x={(getColX(13) + getColX(18) + CELL_W) / 2} y="124" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E40AF">
          p-BLOCK (ns² np¹⁻⁶) · Representative Metals, Metalloids, Non-Metals, Halogens &amp; Noble Gases
        </text>
      </g>

      {/* ==================== GROUP HEADERS (1–18) ==================== */}
      {Array.from({ length: 18 }, (_, i) => i + 1).map((grp) => {
        const gx = getColX(grp) + CELL_W / 2;
        const gy = grp === 1 || grp === 18 ? 168 : grp === 2 || grp >= 13 ? 168 : 168;
        const blockTag = grp <= 2 ? 's' : grp <= 12 ? 'd' : 'p';
        return (
          <g key={`grp-${grp}`}>
            <rect
              x={getColX(grp)}
              y={148}
              width={CELL_W}
              height={40}
              rx="4"
              fill="#F1F5F9"
              stroke="#CBD5E1"
              strokeWidth="1"
            />
            <text
              x={gx}
              y={gy - 2}
              textAnchor="middle"
              fontSize="14"
              fontWeight="800"
              fill="#0F172A"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Group {grp}
            </text>
            <text
              x={gx}
              y={gy + 13}
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#475569"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {GROUP_OLD_NUMBERS[grp]} · {blockTag}
            </text>
          </g>
        );
      })}

      {/* ==================== PERIOD LABELS (1–7 + 8*) ==================== */}
      {[1, 2, 3, 4, 5, 6, 7].map((period) => {
        const py = getRowY(period) + CELL_H / 2;
        const shellMap: Record<number, string> = {
          1: 'n=1 (K)',
          2: 'n=2 (L)',
          3: 'n=3 (M)',
          4: 'n=4 (N)',
          5: 'n=5 (O)',
          6: 'n=6 (P)',
          7: 'n=7 (Q)',
        };
        return (
          <g key={`period-${period}`}>
            <rect x="34" y={getRowY(period)} width="48" height={CELL_H} rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
            <text
              x="58"
              y={py - 4}
              textAnchor="middle"
              fontSize="18"
              fontWeight="800"
              fill="#0F172A"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {period}
            </text>
            <text
              x="58"
              y={py + 14}
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fill="#475569"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {shellMap[period]}
            </text>
          </g>
        );
      })}

      {/* Period 8 Hypothetical Label */}
      <g>
        <rect
          x="34"
          y={getRowY(8)}
          width="48"
          height={CELL_H}
          rx="4"
          fill="#F8FAFC"
          stroke="#94A3B8"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <text x="58" y={getRowY(8) + 54} textAnchor="middle" fontSize="16" fontWeight="800" fill="#475569">
          8*
        </text>
        <text x="58" y={getRowY(8) + 70} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#64748B">
          Pred.
        </text>
      </g>

      {/* ==================== OPEN POCKET PANELS (Periods 1–3, Groups 3–12) ==================== */}
      {/* Left Pocket Panel (Cols 3–9, x = 334..1174, y = 202..570) -> Category Legend + Anatomy Key */}
      <g>
        <rect x="334" y="202" width="840" height="368" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="354" y="228" fontSize="14" fontWeight="800" fill="#0F172A" style={{ fontFamily: "'Outfit', sans-serif" }}>
          ELEMENT CLASSIFICATION &amp; COLOUR LEGEND
        </text>

        {/* 13 categories in 2 clean columns */}
        {LEGEND_ORDER.map((catId, idx) => {
          const meta = CATEGORY_META[catId];
          const colIdx = idx < 7 ? 0 : 1;
          const rowIdx = idx < 7 ? idx : idx - 7;
          const lx = 354 + colIdx * 286;
          const ly = 244 + rowIdx * 43;
          return (
            <g key={catId}>
              <rect
                x={lx}
                y={ly}
                width="26"
                height="26"
                rx="4"
                fill={meta.fill}
                stroke={meta.stroke}
                strokeWidth="1.5"
                strokeDasharray={catId === 'hypothetical' ? '3 2' : undefined}
              />
              <text x={lx + 34} y={ly + 11} fontSize="11" fontWeight="700" fill="#0F172A">
                {meta.label}
              </text>
              <text x={lx + 34} y={ly + 24} fontSize="8.8" fill="#475569">
                {meta.description.slice(0, 50)}{meta.description.length > 50 ? '…' : ''}
              </text>
            </g>
          );
        })}

        {/* Anatomy of an Element Box (right side of Left Pocket, x = 934..1156) */}
        <g>
          <text x="1045" y="228" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F172A">
            ELEMENT BOX KEY
          </text>
          <rect x="978" y="246" width="134" height="142" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="986" y="266" fontSize="16" fontWeight="800" fill="#0F172A" style={{ fontFamily: "'Outfit', sans-serif" }}>
            26
          </text>
          <text x="1104" y="264" textAnchor="end" fontSize="9.5" fontWeight="600" fill="#78350F" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            G8·P4·d
          </text>
          <text x="1045" y="308" textAnchor="middle" fontSize="38" fontWeight="800" fill="#0F172A" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Fe
          </text>
          <text x="1045" y="328" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0F172A">
            Iron
          </text>
          <text x="1045" y="346" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            55.845 u
          </text>
          <text x="1045" y="363" textAnchor="middle" fontSize="10" fontWeight="500" fill="#475569" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            [Ar] 3d⁶ 4s²
          </text>
          <text x="986" y="380" fontSize="9" fontWeight="700" fill="#78350F">
            Transition
          </text>
          <text x="1104" y="380" textAnchor="end" fontSize="9" fontWeight="700" fill="#78350F" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            VE: 8
          </text>

          {/* Annotations below sample box */}
          <text x="944" y="408" fontSize="9.5" fontWeight="600" fill="#1E293B">
            • Top-Left: Atomic No. (Z) · ★ Exceptional Config
          </text>
          <text x="944" y="424" fontSize="9.5" fontWeight="600" fill="#1E293B">
            • Top-Right: Group · Period · Block (s/p/d/f)
          </text>
          <text x="944" y="440" fontSize="9.5" fontWeight="600" fill="#1E293B">
            • Mass in [A]: Radioactive / no stable isotope
          </text>
          <text x="944" y="456" fontSize="9.5" fontWeight="600" fill="#1E293B">
            • ☢: Radioactive element (incl. Th, Pa, U, Bi*)
          </text>
          <text x="944" y="472" fontSize="9.5" fontWeight="600" fill="#1E293B">
            • VE (Valence e⁻): ns+np (s/p); ns+(n−1)d (d)
          </text>
          <text x="944" y="488" fontSize="9.5" fontWeight="600" fill="#1E293B">
            • 12* (Zn/Cd/Hg): d¹⁰ non-typical transition
          </text>
          <text x="944" y="504" fontSize="9.5" fontWeight="600" fill="#1E293B">
            • 3* (f-block): common +3 valence electrons
          </text>
          <text x="944" y="520" fontSize="9.5" fontWeight="600" fill="#1E293B">
            • Dashed Staircase: Metals | Metalloids | Non-Metals
          </text>
        </g>
      </g>

      {/* Right Pocket Panel (Cols 10–12, x = 1198..1554, y = 202..570) -> Special Positions H, He, Grp 12 */}
      <g>
        <rect x="1198" y="202" width="356" height="368" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="1214" y="228" fontSize="13.5" fontWeight="800" fill="#0F172A" style={{ fontFamily: "'Outfit', sans-serif" }}>
          SPECIAL POSITIONS &amp; IUPAC NOTES
        </text>

        {/* Hydrogen note */}
        <rect x="1214" y="242" width="324" height="92" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.2" />
        <text x="1226" y="261" fontSize="11.5" fontWeight="800" fill="#0C4A6E">
          1. HYDROGEN (Z = 1, 1s¹) — NOT an Alkali Metal
        </text>
        <text x="1226" y="278" fontSize="10" fill="#0F172A">
          • Placed in Group 1 by ns¹ config, yet is a diatomic
        </text>
        <text x="1226" y="293" fontSize="10" fill="#0F172A">
          non-metal. High IE₁ (1312 kJ/mol) &amp; H⁻ hydride
        </text>
        <text x="1226" y="308" fontSize="10" fill="#0F172A">
          resemble Group 17 Halogens (1e⁻ short of He).
        </text>
        <text x="1226" y="323" fontSize="10" fontWeight="700" fill="#0369A1">
          • Treated as a unique Period 1 non-metal.
        </text>

        {/* Helium note */}
        <rect x="1214" y="344" width="324" height="78" rx="6" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.2" />
        <text x="1226" y="363" fontSize="11.5" fontWeight="800" fill="#581C87">
          2. HELIUM (Z = 2, 1s²) — s-Block in Group 18
        </text>
        <text x="1226" y="380" fontSize="10" fill="#0F172A">
          • Last electron enters 1s (s-block), but placed above
        </text>
        <text x="1226" y="395" fontSize="10" fill="#0F172A">
          Ne in Group 18 due to closed duplet shell &amp; inertness.
        </text>
        <text x="1226" y="410" fontSize="10" fontWeight="700" fill="#6B21A8">
          • Highest IE₁ of all 118 elements (2372 kJ/mol).
        </text>

        {/* d-block vs Transition note */}
        <rect x="1214" y="432" width="324" height="122" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
        <text x="1226" y="451" fontSize="11.5" fontWeight="800" fill="#78350F">
          3. d-BLOCK vs TRANSITION METALS (IUPAC)
        </text>
        <text x="1226" y="468" fontSize="10" fill="#0F172A">
          • Transition metal = incomplete d-subshell in atom
        </text>
        <text x="1226" y="483" fontSize="10" fill="#0F172A">
          or common ion. Group 12 (Zn, Cd, Hg, Cn) have full
        </text>
        <text x="1226" y="498" fontSize="10" fill="#0F172A">
          d¹⁰ in M &amp; M²⁺ ⇒ d-block, NOT transition metals.
        </text>
        <text x="1226" y="516" fontSize="10" fontWeight="700" fill="#92400E">
          • La (5d¹6s²) &amp; Ac (6d¹7s²) are Group 3 d-block leaders
        </text>
        <text x="1226" y="531" fontSize="10" fontWeight="700" fill="#92400E">
          of the 4f (Ce–Lu) &amp; 5f (Th–Lr) inner transition series.
        </text>
      </g>

      {/* ==================== LANTHANIDE & ACTINIDE BRIDGE PLACEHOLDERS IN GROUP 3 ==================== */}
      {/* Period 6, Group 3 -> 57–71 */}
      <g>
        <rect
          x={col3X}
          y={row6Y}
          width={CELL_W}
          height={CELL_H}
          rx="5"
          fill="#FCE7F3"
          stroke="#DB2777"
          strokeWidth="1.8"
          strokeDasharray="5 3"
        />
        <text x={col3X + CELL_W / 2} y={row6Y + 26} textAnchor="middle" fontSize="12" fontWeight="800" fill="#831843">
          57 – 71
        </text>
        <text x={col3X + CELL_W / 2} y={row6Y + 56} textAnchor="middle" fontSize="22" fontWeight="800" fill="#9D174D" style={{ fontFamily: "'Outfit', sans-serif" }}>
          La–Lu
        </text>
        <text x={col3X + CELL_W / 2} y={row6Y + 76} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#831843">
          Lanthanides
        </text>
        <text x={col3X + CELL_W / 2} y={row6Y + 94} textAnchor="middle" fontSize="9.5" fill="#9D174D" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
          G3 · P6 · f-series
        </text>
        <text x={col3X + CELL_W / 2} y={row6Y + 110} textAnchor="middle" fontSize="9" fontWeight="700" fill="#DB2777">
          ↓ See 4f Row
        </text>
      </g>

      {/* Period 7, Group 3 -> 89–103 */}
      <g>
        <rect
          x={col3X}
          y={row7Y}
          width={CELL_W}
          height={CELL_H}
          rx="5"
          fill="#FEE2E2"
          stroke="#DC2626"
          strokeWidth="1.8"
          strokeDasharray="5 3"
        />
        <text x={col3X + CELL_W / 2} y={row7Y + 26} textAnchor="middle" fontSize="12" fontWeight="800" fill="#7F1D1D">
          89 – 103
        </text>
        <text x={col3X + CELL_W / 2} y={row7Y + 56} textAnchor="middle" fontSize="22" fontWeight="800" fill="#991B1B" style={{ fontFamily: "'Outfit', sans-serif" }}>
          Ac–Lr
        </text>
        <text x={col3X + CELL_W / 2} y={row7Y + 76} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7F1D1D">
          Actinides
        </text>
        <text x={col3X + CELL_W / 2} y={row7Y + 94} textAnchor="middle" fontSize="9.5" fill="#991B1B" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
          G3 · P7 · f-series
        </text>
        <text x={col3X + CELL_W / 2} y={row7Y + 110} textAnchor="middle" fontSize="9" fontWeight="700" fill="#DC2626">
          ↓ See 5f Row
        </text>
      </g>

      {/* Connector arrows from Group 3 placeholders down into f-block */}
      <path
        d={`M ${col3X + 56},${row7Y + CELL_H} L ${col3X + 56},${row9Y + CELL_H / 2} L ${col4X - 6},${row9Y + CELL_H / 2}`}
        fill="none"
        stroke="#DB2777"
        strokeWidth="2.2"
        strokeDasharray="4 3"
      />
      <path
        d={`M ${col3X + 82},${row7Y + CELL_H} L ${col3X + 82},${row10Y + CELL_H / 2} L ${col4X - 6},${row10Y + CELL_H / 2}`}
        fill="none"
        stroke="#DC2626"
        strokeWidth="2.2"
        strokeDasharray="4 3"
      />

      {/* ==================== HYPOTHETICAL PERIOD 8 INFO BOX (Row 8, Cols 3–9 & 10–18) ==================== */}
      <g>
        <rect
          x={col3X}
          y={getRowY(8)}
          width={1172 - col3X}
          height={CELL_H}
          rx="6"
          fill="#F8FAFC"
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        <text x={col3X + 18} y={getRowY(8) + 28} fontSize="13" fontWeight="800" fill="#1E293B">
          HYPOTHETICAL / UNCONFIRMED ELEMENTS (Z = 119, 120)
        </text>
        <text x={col3X + 18} y={getRowY(8) + 50} fontSize="11" fill="#334155">
          • Elements 119 (Uue) and 120 (Ubn) have NOT been synthesized or confirmed by IUPAC.
        </text>
        <text x={col3X + 18} y={getRowY(8) + 70} fontSize="11" fill="#334155">
          • Names shown are provisional IUPAC systematic placeholders; atomic masses &amp; empirical
        </text>
        <text x={col3X + 18} y={getRowY(8) + 89} fontSize="11" fill="#334155">
          properties are intentionally omitted (never invented). Predicted Period 8 s-block positions.
        </text>
        <text x={col3X + 18} y={getRowY(8) + 108} fontSize="10" fontWeight="700" fill="#475569" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
          Confirmed IUPAC Elements: Z = 1 to 118 · Hypothetical Entries: Z = 119, 120
        </text>
      </g>

      {/* Right side of Row 8 (Cols 10–18) -> Block & Metal/Non-Metal Distribution Box */}
      <g>
        <rect
          x="1196"
          y={getRowY(8)}
          width={getColX(18) + CELL_W - 1196}
          height={CELL_H}
          rx="6"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <text x="1214" y={getRowY(8) + 26} fontSize="13" fontWeight="800" fill="#0F172A">
          BLOCK &amp; CLASSIFICATION BREAKDOWN (118 CONFIRMED ELEMENTS)
        </text>
        <text x="1214" y={getRowY(8) + 49} fontSize="11" fill="#1E293B" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
          s-block: 14 (Grp 1–2 + He)   |  p-block: 36 (Grp 13–18 excl. He)
        </text>
        <text x="1214" y={getRowY(8) + 69} fontSize="11" fill="#1E293B" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
          d-block: 40 (Grp 3–12, incl. La, Ac) |  f-block: 28 (Ce–Lu, Th–Lr)
        </text>
        <text x="1214" y={getRowY(8) + 90} fontSize="11" fill="#334155">
          • Representative (Main Group) = s + p blocks · Transition = d-block · Inner Transition = f-block
        </text>
        <text x="1214" y={getRowY(8) + 108} fontSize="10.5" fontWeight="600" fill="#475569">
          • Liquids at 298 K: Hg (metal), Br (non-metal) · Gases (11): H, He, N, O, F, Ne, Cl, Ar, Kr, Xe, Rn
        </text>
      </g>

      {/* ==================== f-BLOCK SECTION HEADER & LABELS ==================== */}
      <g>
        <text x="1172" y={row9Y - 10} textAnchor="end" fontSize="12" fontWeight="800" fill="#831843">
          f-BLOCK · INNER TRANSITION ELEMENTS (Belong to Group 3, Periods 6 &amp; 7)
        </text>
        {/* Left f-block row headers (x = 90..368, leaving channel 368..456 for Group 3 connector lines) */}
        <rect x="90" y={row9Y} width="278" height={CELL_H} rx="6" fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.5" />
        <text x="104" y={row9Y + 30} fontSize="14.5" fontWeight="800" fill="#831843" style={{ fontFamily: "'Outfit', sans-serif" }}>
          LANTHANIDE SERIES (4f)
        </text>
        <text x="104" y={row9Y + 50} fontSize="10.5" fontWeight="700" fill="#9D174D">
          Z = 57–71 (La–Lu) · Period 6 · Grp 3
        </text>
        <text x="104" y={row9Y + 70} fontSize="9.8" fill="#831843">
          La [Xe]5d¹6s² leads; Gd [Xe]4f⁷5d¹6s².
        </text>
        <text x="104" y={row9Y + 89} fontSize="9.8" fontWeight="700" fill="#9D174D">
          Lanthanide Contraction · +3 state.
        </text>

        <rect x="90" y={row10Y} width="278" height={CELL_H} rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
        <text x="104" y={row10Y + 30} fontSize="14.5" fontWeight="800" fill="#7F1D1D" style={{ fontFamily: "'Outfit', sans-serif" }}>
          ACTINIDE SERIES (5f)
        </text>
        <text x="104" y={row10Y + 50} fontSize="10.5" fontWeight="700" fill="#991B1B">
          Z = 89–103 (Ac–Lr) · Period 7 · Grp 3
        </text>
        <text x="104" y={row10Y + 70} fontSize="9.8" fill="#7F1D1D">
          All radioactive · Ac 6d¹7s², Lr 7p¹.
        </text>
        <text x="104" y={row10Y + 89} fontSize="9.8" fontWeight="700" fill="#991B1B">
          Wider OS (+3 to +7) · 5f contraction.
        </text>
      </g>

      {/* ==================== METALLOID STAIRCASE LINE ==================== */}
      <polyline
        points={stairPoints}
        fill="none"
        stroke="#0F172A"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* ==================== RENDER ALL 118 + 2 ELEMENT BOXES ==================== */}
      {ALL_ELEMENTS_WITH_HYPOTHETICAL.map((el) => {
        const { col, row } = getElementGridPosition(el);
        const x = getColX(col);
        const y = getRowY(row);
        const meta = CATEGORY_META[el.category];
        const highlighted = isHighlighted(el);
        const isSelected = selectedZ === el.z;

        const nameFontSize = el.name.length >= 12 ? 9.3 : el.name.length >= 10 ? 10.2 : 11.2;
        const cfgFontSize = el.electronConfig.length >= 20 ? 7.6 : el.electronConfig.length >= 15 ? 8.3 : 9.2;
        const symFontSize = el.symbol.length >= 3 ? 27 : 33;

        return (
          <g
            key={el.z}
            transform={`translate(${x}, ${y})`}
            onClick={onSelectElement ? () => onSelectElement(el) : undefined}
            style={{
              cursor: onSelectElement ? 'pointer' : 'default',
              opacity: highlighted ? 1 : 0.22,
              transition: 'opacity 160ms ease',
            }}
          >
            <rect
              x="0"
              y="0"
              width={CELL_W}
              height={CELL_H}
              rx="5"
              fill={meta.fill}
              stroke={isSelected ? '#0F172A' : meta.stroke}
              strokeWidth={isSelected ? '3' : '1.4'}
              strokeDasharray={el.isHypothetical ? '5 3' : undefined}
            />

            {/* Top-left: Atomic Number + Radioactive / Exceptional badges */}
            <text
              x="6"
              y="17"
              fontSize="14.5"
              fontWeight="800"
              fill={meta.text}
              style={{ fontFamily: "'Outfit', sans-serif", fontVariantNumeric: 'tabular-nums' }}
            >
              {el.z}
              {el.isExceptionalConfig ? '★' : ''}
            </text>

            {/* Radioactive indicator next to Z */}
            {el.isRadioactive && !el.isHypothetical && (
              <text x="6" y="30" fontSize="9" fontWeight="700" fill="#B91C1C">
                ☢ Rad
              </text>
            )}

            {/* Top-right: Group · Period · Block */}
            <text
              x={CELL_W - 6}
              y="15"
              textAnchor="end"
              fontSize="8.8"
              fontWeight="600"
              fill={meta.text}
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              G{el.group}·P{el.period}·{el.block}
            </text>

            {/* Center: Large Chemical Symbol */}
            <text
              x={CELL_W / 2}
              y="55"
              textAnchor="middle"
              fontSize={symFontSize}
              fontWeight="800"
              fill="#0F172A"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {el.symbol}
            </text>

            {/* Full Element Name */}
            <text
              x={CELL_W / 2}
              y="73"
              textAnchor="middle"
              fontSize={nameFontSize}
              fontWeight="700"
              fill="#0F172A"
            >
              {el.isHypothetical ? el.name.replace(' (Unconfirmed)', '') : el.name}
            </text>

            {/* Standard Atomic Mass */}
            <text
              x={CELL_W / 2}
              y="88"
              textAnchor="middle"
              fontSize="9.8"
              fontWeight="600"
              fill="#1E293B"
              style={{ fontFamily: "'IBM Plex Mono', monospace", fontVariantNumeric: 'tabular-nums' }}
            >
              {el.isHypothetical ? 'Unconfirmed' : `${el.atomicMass} u`}
            </text>

            {/* Electron Configuration */}
            <text
              x={CELL_W / 2}
              y="102"
              textAnchor="middle"
              fontSize={cfgFontSize}
              fontWeight="500"
              fill="#334155"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {el.electronConfig}
            </text>

            {/* Bottom bar: Category Short Label & Valence Electrons */}
            <text x="6" y="114" fontSize="8.2" fontWeight="700" fill={meta.text}>
              {meta.shortLabel}
            </text>
            <text
              x={CELL_W - 6}
              y="114"
              textAnchor="end"
              fontSize="8.2"
              fontWeight="700"
              fill={meta.text}
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {el.isHypothetical ? 'Pred.' : `VE:${el.valenceElectrons}`}
            </text>
          </g>
        );
      })}

      {/* ==================== BOTTOM FOOTER STRIP (Split cleanly around SEAM_X = 1188) ==================== */}
      <g>
        <rect x="90" y="1544" width="1084" height="96" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="108" y="1566" fontSize="11.5" fontWeight="800" fill="#0F172A">
          MASS, VALENCE &amp; CONFIGURATION CONVENTIONS
        </text>
        <text x="108" y="1585" fontSize="10" fill="#334155">
          • Atomic Mass Unit (u = Da): 1/12 mass of a ¹²C atom. Bracketed values [A] indicate mass number of longest-lived isotope (no stable isotope).
        </text>
        <text x="108" y="1603" fontSize="10" fill="#334155">
          • Valence Electrons (VE): Counted as (ns + np) for s/p blocks; (ns + (n−1)d) for d-block (12* in Grp 12 = filled d¹⁰); 3* = common +3 in f-block.
        </text>
        <text x="108" y="1621" fontSize="10" fill="#334155">
          • ★ Marks ground-state electron configuration exceptions (Cr, Cu, Nb, Mo, Ru, Rh, Pd, Ag, La, Ce, Gd, Pt, Au, Ac, Th, Pa, U, Np, Cm, Lr).
        </text>
      </g>

      <g>
        <rect x="1202" y="1544" width="1084" height="96" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="1220" y="1566" fontSize="11.5" fontWeight="800" fill="#0F172A">
          HIGH-YIELD JEE EXCEPTIONS &amp; DATA SOURCES
        </text>
        <text x="1220" y="1585" fontSize="10" fill="#334155">
          • IE₁ Exceptions: Be &gt; B, Mg &gt; Al (full ns²); N &gt; O, P &gt; S (half-filled np³); Grp 13: B &gt; Tl &gt; Ga &gt; Al &gt; In; Grp 14: Pb &gt; Sn.
        </text>
        <text x="1220" y="1603" fontSize="10" fill="#334155">
          • |ΔegH| Exceptions: Cl (−349) &gt; F (−328 kJ/mol); S (−200) &gt; O (−141 kJ/mol) · Diagonals: Li–Mg, Be–Al, B–Si · Inert Pair: Tl⁺, Pb²⁺, Bi³⁺.
        </text>
        <text x="1220" y="1621" fontSize="10" fontWeight="600" fill="#475569">
          • Verified against IUPAC Periodic Table / CIAAW Standard Atomic Weights, NIST Atomic Spectra Database &amp; NCERT Class XI–XII Chemistry.
        </text>
      </g>

      {/* ==================== A4 CUTOUT REGISTRATION & OVERLAP GUIDES ==================== */}
      {renderGuides && (
        <g pointerEvents="none">
          {/* Dashed Trim / Assembly Seam Lines */}
          <line
            x1={SEAM_X}
            y1="-20"
            x2={SEAM_X}
            y2={MASTER_H + 20}
            stroke="#0F172A"
            strokeWidth="1.2"
            strokeDasharray="8 6"
          />
          <line
            x1="-20"
            y1={SEAM_Y}
            x2={MASTER_W + 20}
            y2={SEAM_Y}
            stroke="#0F172A"
            strokeWidth="1.2"
            strokeDasharray="8 6"
          />

          {/* Registration Crosshairs (+) at Seam Intersections */}
          {[
            [SEAM_X, SEAM_Y],
            [SEAM_X, 20],
            [SEAM_X, MASTER_H - 20],
            [24, SEAM_Y],
            [MASTER_W - 24, SEAM_Y],
          ].map(([cx, cy], i) => (
            <g key={`cross-${i}`} transform={`translate(${cx}, ${cy})`}>
              <circle cx="0" cy="0" r="10" fill="#FFFFFF" fillOpacity="0.85" stroke="#0F172A" strokeWidth="1.2" />
              <line x1="-14" y1="0" x2="14" y2="0" stroke="#0F172A" strokeWidth="1.4" />
              <line x1="0" y1="-14" x2="0" y2="14" stroke="#0F172A" strokeWidth="1.4" />
            </g>
          ))}

          {/* Sheet Identifier Stamp in Corner Margin when viewing an individual tile */}
          {isTile && (
            <g>
              <rect
                x={mode === 'tile-1' || mode === 'tile-3' ? 26 : SEAM_X + 14}
                y={mode === 'tile-1' || mode === 'tile-2' ? -22 : SEAM_Y + 6}
                width="440"
                height="24"
                rx="4"
                fill="#0F172A"
              />
              <text
                x={mode === 'tile-1' || mode === 'tile-3' ? 38 : SEAM_X + 26}
                y={mode === 'tile-1' || mode === 'tile-2' ? -6 : SEAM_Y + 22}
                fontSize="11"
                fontWeight="700"
                fill="#FFFFFF"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {TILE_LABELS[mode].title.toUpperCase()} · ALIGN AT + MARKS &amp; DASHED SEAM
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
};
