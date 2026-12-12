import React from 'react';
import { IMPORTANT_FAMILIES, JEE_EXCEPTIONS, SCIENTIFIC_SOURCES } from '../data/periodicProperties';

export const FamiliesAndExceptionsView: React.FC<{ section?: 'all' | 'families' | 'exceptions' }> = ({
  section = 'all',
}) => {
  return (
    <div className="space-y-10">
      {(section === 'all' || section === 'families') && (
        <section className="space-y-5">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Important Groups &amp; Element Families
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Group numbers, family names, member elements, general valence configurations, and characteristic chemical behaviour.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {IMPORTANT_FAMILIES.map((fam) => (
              <div
                key={fam.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col break-inside-avoid"
              >
                <div
                  className="px-4 py-3 border-b flex items-center justify-between gap-2"
                  style={{ backgroundColor: fam.colorHex, borderColor: fam.borderHex }}
                >
                  <div>
                    <div className="text-[11px] font-mono font-bold text-slate-700">{fam.groupLabel}</div>
                    <h3 className="text-sm font-bold text-slate-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      {fam.name}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-slate-800 whitespace-nowrap">
                    {fam.generalConfig}
                  </span>
                </div>

                <div className="p-4 space-y-2.5 flex-1 text-xs">
                  <div>
                    <span className="font-semibold text-slate-900">Members: </span>
                    <span className="font-mono text-slate-800">{fam.members}</span>
                  </div>
                  <ul className="space-y-1 text-slate-700 list-disc pl-4 leading-relaxed">
                    {fam.characteristics.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500">
            * Superheavy Period 7 members (Nh, Fl, Mc, Lv, Ts, Og) belong to their respective IUPAC groups by electron shell structure, though bulk chemical properties remain unconfirmed.
          </p>
        </section>
      )}

      {(section === 'all' || section === 'exceptions') && (
        <>
          <section className="space-y-5">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Special JEE Exceptions &amp; High-Yield Facts
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Verified ground-state anomalies, enthalpy inversions, diagonal partners, contractions, and NCERT/JEE Main &amp; Advanced rules.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {JEE_EXCEPTIONS.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5 break-inside-avoid"
                >
                  <div className="text-[11px] font-mono font-semibold text-indigo-700">
                    {String(idx + 1).padStart(2, '0')} · {ex.category}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {ex.title}
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{ex.fact}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Scientific Sources */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 break-inside-avoid">
            <h3 className="text-lg font-bold text-slate-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Scientific Data Sources &amp; Verification Standards
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {SCIENTIFIC_SOURCES.map((src, i) => (
                <div key={i} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
                  <div className="font-bold text-slate-900">{src.title}</div>
                  <p className="text-slate-700 mt-1 leading-relaxed">{src.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
};
