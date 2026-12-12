import React from 'react';
import { PERIODIC_PROPERTIES } from '../data/periodicProperties';

export const OVERVIEW_W = 1188;
export const OVERVIEW_H = 840;

interface OverviewTrendEntry {
  letter: string;
  shortTitle: string;
  acrossText: string;
  downText: string;
  acrossDir: 'right-up' | 'right-down' | 'varies';
  downDir: 'down-up' | 'down-down' | 'varies';
}

const OVERVIEW_ENTRIES: OverviewTrendEntry[] = [
  {
    letter: 'A',
    shortTitle: 'Atomic Radius',
    acrossText: 'Decreases (→)',
    downText: 'Increases (↓)',
    acrossDir: 'right-down',
    downDir: 'down-up',
  },
  {
    letter: 'B',
    shortTitle: 'Ionic Radius',
    acrossText: 'Cations ↓ then Anions ↓',
    downText: 'Increases (↓)',
    acrossDir: 'right-down',
    downDir: 'down-up',
  },
  {
    letter: 'C',
    shortTitle: 'Ionisation Enthalpy (ΔiH)',
    acrossText: 'Generally Increases (→)',
    downText: 'Generally Decreases (↓)',
    acrossDir: 'right-up',
    downDir: 'down-down',
  },
  {
    letter: 'D',
    shortTitle: 'Electron Gain Enthalpy',
    acrossText: 'More Negative (→ Grp 17)',
    downText: 'Less Negative (↓)',
    acrossDir: 'right-up',
    downDir: 'down-down',
  },
  {
    letter: 'E',
    shortTitle: 'Electronegativity (χ)',
    acrossText: 'Increases (→ Grp 17)',
    downText: 'Decreases (↓)',
    acrossDir: 'right-up',
    downDir: 'down-down',
  },
  {
    letter: 'F',
    shortTitle: 'Metallic / Non-Metallic',
    acrossText: 'Metal ↓ · Non-Metal ↑',
    downText: 'Metal ↑ · Non-Metal ↓',
    acrossDir: 'right-down',
    downDir: 'down-up',
  },
  {
    letter: 'G',
    shortTitle: 'Valency & Oxidation State',
    acrossText: '1 → 4 → 1 → 0 (w.r.t. H)',
    downText: 'Group Valency Constant',
    acrossDir: 'varies',
    downDir: 'varies',
  },
  {
    letter: 'H',
    shortTitle: 'Chemical Reactivity',
    acrossText: 'High → Low → High (Grp 17)',
    downText: 'Metals ↑ · Non-Metals ↓',
    acrossDir: 'varies',
    downDir: 'varies',
  },
  {
    letter: 'I',
    shortTitle: 'Effective Nuclear Charge',
    acrossText: 'Z_eff ↑ · σ ↑ Slightly',
    downText: 'σ ↑ Strongly · Z_eff Mild ↑',
    acrossDir: 'right-up',
    downDir: 'down-up',
  },
  {
    letter: 'J',
    shortTitle: 'Oxide Acidic / Basic Nature',
    acrossText: 'Basic → Amph. → Acidic',
    downText: 'Basicity ↑ · Acidity ↓',
    acrossDir: 'right-up',
    downDir: 'down-down',
  },
  {
    letter: 'K',
    shortTitle: 'Redox & Atomic Volume',
    acrossText: 'Oxidising ↑ · Reducing ↓',
    downText: 'Atomic Vol ↑ · Red. ↑',
    acrossDir: 'right-up',
    downDir: 'down-up',
  },
];

// Keep synced with PERIODIC_PROPERTIES count (A–K = 11)
void PERIODIC_PROPERTIES;

function getTrendColor(dir: 'right-up' | 'right-down' | 'down-up' | 'down-down' | 'varies'): string {
  if (dir === 'right-up' || dir === 'down-up') return '#059669'; // Increases / rises
  if (dir === 'right-down' || dir === 'down-down') return '#DC2626'; // Decreases / drops
  return '#4F46E5'; // Varies / dual
}

interface TrendsOverviewSheetSVGProps {
  svgRef?: React.RefObject<SVGSVGElement | null>;
  className?: string;
}

export const TrendsOverviewSheetSVG: React.FC<TrendsOverviewSheetSVGProps> = ({
  svgRef,
  className = 'w-full h-auto block',
}) => {
  const colW = 270;
  const rowH = 228;
  const gapX = 14.66;
  const gapY = 16;
  const startX = 32;
  const startY = 90;

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${OVERVIEW_W} ${OVERVIEW_H}`}
      className={className}
      role="img"
      aria-label="Single-Page A4 Periodic Properties and General Trends Overview (A to K)"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Paper Background */}
      <rect x="0" y="0" width={OVERVIEW_W} height={OVERVIEW_H} fill="#FAF9F5" />
      <rect
        x="16"
        y="16"
        width={OVERVIEW_W - 32}
        height={OVERVIEW_H - 32}
        rx="8"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />

      {/* Header */}
      <text
        x="32"
        y="48"
        fontSize="20"
        fontWeight="800"
        fill="#0F172A"
        style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: '-0.01em' }}
      >
        PERIODIC PROPERTIES &amp; GENERAL TRENDS — A4 OVERVIEW (A–K)
      </text>
      <text x="32" y="67" fontSize="11" fontWeight="500" fill="#475569">
        Basic Revision Sheet · General Trends Across Period (→) &amp; Down Group (↓) Only
      </text>

      {/* Top-Right Arrow Colour Key */}
      <g style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
        <circle cx="806" cy="52" r="4.5" fill="#059669" />
        <text x="816" y="56" fontSize="10" fontWeight="600" fill="#0F172A">
          Increases / More −ve
        </text>
        <circle cx="964" cy="52" r="4.5" fill="#DC2626" />
        <text x="974" y="56" fontSize="10" fontWeight="600" fill="#0F172A">
          Decreases
        </text>
        <circle cx="1056" cy="52" r="4.5" fill="#4F46E5" />
        <text x="1066" y="56" fontSize="10" fontWeight="600" fill="#0F172A">
          Varies / Dual
        </text>
      </g>

      <line x1="32" y1="78" x2={OVERVIEW_W - 32} y2="78" stroke="#E2E8F0" strokeWidth="1.2" />

      {/* 4x3 Grid: Properties A–K (11 cells) */}
      {OVERVIEW_ENTRIES.map((item, idx) => {
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        const x = startX + col * (colW + gapX);
        const y = startY + row * (rowH + gapY);

        const acrossColor = getTrendColor(item.acrossDir);
        const downColor = getTrendColor(item.downDir);

        return (
          <g key={item.letter} transform={`translate(${x}, ${y})`}>
            {/* Card Container */}
            <rect
              x="0"
              y="0"
              width={colW}
              height={rowH}
              rx="6"
              fill="#FAF9F5"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />

            {/* Card Header Strip */}
            <path
              d={`M 0,6 Q 0,0 6,0 L ${colW - 6},0 Q ${colW},0 ${colW},6 L ${colW},32 L 0,32 Z`}
              fill="#F1F5F9"
            />
            <line x1="0" y1="32" x2={colW} y2="32" stroke="#E2E8F0" strokeWidth="1" />

            <text
              x="12"
              y="21"
              fontSize="12"
              fontWeight="800"
              fill="#4F46E5"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {item.letter}.
            </text>
            <text
              x="32"
              y="21"
              fontSize="12.5"
              fontWeight="700"
              fill="#0F172A"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {item.shortTitle}
            </text>

            {/* Mini Periodic Table Diagram + Arrows */}
            <g transform="translate(0, 0)">
              {/* Across Period Arrow (Top) */}
              <line x1="48" y1="46" x2="236" y2="46" stroke={acrossColor} strokeWidth="2.8" />
              <polygon points="236,41 247,46 236,51" fill={acrossColor} />

              {/* Down Group Arrow (Left) */}
              <line x1="26" y1="58" x2="26" y2="122" stroke={downColor} strokeWidth="2.8" />
              <polygon points="21,122 26,133 31,122" fill={downColor} />

              {/* Mini Periodic Table Silhouette */}
              <g transform="translate(48, 58)">
                {/* s-block (Grp 1 & 2) */}
                <rect x="0" y="0" width="14" height="72" fill="#FFE4E6" stroke="#94A3B8" strokeWidth="0.9" />
                <rect x="14" y="11" width="14" height="61" fill="#FFEDD5" stroke="#94A3B8" strokeWidth="0.9" />
                {/* d-block (Grp 3–12) */}
                <rect x="28" y="34" width="98" height="38" fill="#FEF3C7" stroke="#94A3B8" strokeWidth="0.9" />
                {/* p-block (Grp 13–17) */}
                <rect x="126" y="11" width="56" height="61" fill="#DBEAFE" stroke="#94A3B8" strokeWidth="0.9" />
                {/* Noble Gases (Grp 18) */}
                <rect x="182" y="0" width="16" height="72" fill="#F3E8FF" stroke="#94A3B8" strokeWidth="0.9" />
                {/* f-block (Lanthanides & Actinides) */}
                <rect x="38" y="78" width="140" height="17" fill="#FCE7F3" stroke="#94A3B8" strokeWidth="0.9" />

                {/* Subtle block markers */}
                <text x="14" y="52" textAnchor="middle" fontSize="8" fontWeight="700" fill="#881337">
                  s
                </text>
                <text x="77" y="56" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#78350F">
                  d
                </text>
                <text x="154" y="45" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1E3A8A">
                  p
                </text>
                <text x="108" y="89.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#831843">
                  f-block
                </text>
              </g>
            </g>

            {/* General Trend Labels (Period & Group only) */}
            <rect x="10" y="162" width={colW - 20} height="26" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <text x="18" y="179" fontSize="9.5" fontWeight="700" fill={acrossColor}>
              Period (→):
            </text>
            <text
              x="82"
              y="179"
              fontSize="9.8"
              fontWeight="600"
              fill="#0F172A"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {item.acrossText}
            </text>

            <rect x="10" y="193" width={colW - 20} height="26" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <text x="18" y="210" fontSize="9.5" fontWeight="700" fill={downColor}>
              Group (↓):
            </text>
            <text
              x="82"
              y="210"
              fontSize="9.8"
              fontWeight="600"
              fill="#0F172A"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {item.downText}
            </text>
          </g>
        );
      })}

      {/* 12th Slot: Quick Block & Reading Guide Card */}
      <g transform={`translate(${startX + 3 * (colW + gapX)}, ${startY + 2 * (rowH + gapY)})`}>
        <rect
          x="0"
          y="0"
          width={colW}
          height={rowH}
          rx="6"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
        <path
          d={`M 0,6 Q 0,0 6,0 L ${colW - 6},0 Q ${colW},0 ${colW},6 L ${colW},32 L 0,32 Z`}
          fill="#0F172A"
        />
        <text
          x="14"
          y="21"
          fontSize="12"
          fontWeight="700"
          fill="#FFFFFF"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          HOW TO READ THIS SHEET
        </text>

        <text x="14" y="54" fontSize="10.5" fontWeight="700" fill="#0F172A">
          1. Directional Arrows
        </text>
        <text x="14" y="70" fontSize="9.5" fill="#334155">
          • Top arrow (→): Left to Right across Period
        </text>
        <text x="14" y="85" fontSize="9.5" fill="#334155">
          • Left arrow (↓): Top to Bottom down Group
        </text>

        <text x="14" y="110" fontSize="10.5" fontWeight="700" fill="#0F172A">
          2. Arrow Colour Meaning
        </text>
        <text x="14" y="126" fontSize="9.5" fontWeight="600" fill="#059669">
          • Green: Increases / More Negative / ↑
        </text>
        <text x="14" y="141" fontSize="9.5" fontWeight="600" fill="#DC2626">
          • Red: Decreases / Less Negative / ↓
        </text>
        <text x="14" y="156" fontSize="9.5" fontWeight="600" fill="#4F46E5">
          • Indigo: Varies / Opposite Metal vs Non-Metal
        </text>

        <rect x="12" y="172" width={colW - 24} height="44" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
        <text x="20" y="190" fontSize="9.2" fontWeight="700" fill="#0F172A">
          Overview Scope
        </text>
        <text x="20" y="205" fontSize="8.8" fill="#475569">
          General trends only. See detailed A–K sheet for exceptions.
        </text>
      </g>
    </svg>
  );
};
