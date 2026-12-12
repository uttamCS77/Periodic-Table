export interface PeriodicPropertyDetail {
  id: string;
  letter: string;
  title: string;
  definition: string;
  acrossPeriod: {
    direction: 'increase' | 'decrease' | 'varies';
    summary: string;
    detail: string;
  };
  downGroup: {
    direction: 'increase' | 'decrease' | 'varies';
    summary: string;
    detail: string;
  };
  physicalReason: string;
  exceptionsAndTraps: string[];
  jeeRulesAndNotes: string[];
  miniDiagram: {
    acrossLabel: string;
    downLabel: string;
    diagonalLabel?: string;
    acrossDir: 'right-up' | 'right-down' | 'varies';
    downDir: 'down-up' | 'down-down' | 'varies';
    highlightNote: string;
  };
}

export const PERIODIC_PROPERTIES: PeriodicPropertyDetail[] = [
  {
    id: 'atomic-radius',
    letter: 'A',
    title: 'Atomic Radius',
    definition:
      'Distance from the centre of the nucleus to the outermost electron shell (measured practically as covalent radius for non-metals, metallic radius for metals, and van der Waals radius for noble gases).',
    acrossPeriod: {
      direction: 'decrease',
      summary: 'Decreases (→)',
      detail: 'Radius decreases from Group 1 to Group 17 across a period, then jumps sharply at Group 18 (van der Waals radius).',
    },
    downGroup: {
      direction: 'increase',
      summary: 'Increases (↓)',
      detail: 'Addition of a new principal shell (n) outweighs the increase in nuclear charge.',
    },
    physicalReason:
      'Across a period, electrons enter the same valence shell while nuclear charge (Z) increases by +1 per step; effective nuclear charge (Z_eff) rises and pulls the electron cloud closer. Down a group, principal quantum number n increases, placing valence electrons farther out.',
    exceptionsAndTraps: [
      'Noble gas jump: van der Waals radius (Group 18) > covalent radius (Group 17) in the same period (e.g. Ne > F).',
      'Scandide Contraction (Group 13): r(Ga) ≈ 135 pm < r(Al) ≈ 143 pm due to poor shielding of 10 inner 3d electrons.',
      'Lanthanide Contraction (4d vs 5d): Zr ≈ Hf, Nb ≈ Ta, Mo ≈ W have nearly identical radii due to poor shielding of 14 4f electrons.',
      '3d series trend: Decreases from Sc → Mn, remains nearly constant Fe ≈ Co ≈ Ni, then increases slightly at Cu < Zn due to d¹⁰ inter-electronic repulsion.',
      'Radius type order: van der Waals radius > Metallic radius > Covalent radius.',
    ],
    jeeRulesAndNotes: [
      'Lanthanide contraction across 4f series: Ce → Lu decreases steadily, except Eu (large metallic radius due to divalent Eu²⁺ metallic bonding) and Yb.',
      'H (31 pm cov) vs He (28 pm cov / 140 pm vdW): distinguish covalent vs van der Waals values.',
    ],
    miniDiagram: {
      acrossLabel: 'Decreases (→) [except Noble Gas vdW]',
      downLabel: 'Increases (↓)',
      diagonalLabel: 'Largest: Cs / Fr · Smallest: H / F (cov)',
      acrossDir: 'right-down',
      downDir: 'down-up',
      highlightNote: 'Z_eff ↑ across period; n ↑ down group',
    },
  },
  {
    id: 'ionic-radius',
    letter: 'B',
    title: 'Ionic Radius & Isoelectronic Species',
    definition:
      'Effective radius of a monoatomic cation or anion in an ionic crystal lattice.',
    acrossPeriod: {
      direction: 'varies',
      summary: 'Cations ↓ then Anions ↓',
      detail: 'Among isoelectronic ions in adjacent periods, cations shrink strongly as positive charge increases; anions are much larger and shrink as negative charge decreases.',
    },
    downGroup: {
      direction: 'increase',
      summary: 'Increases (↓)',
      detail: 'Ions with the same charge increase in radius down a group as principal shell n increases (e.g., Li⁺ < Na⁺ < K⁺ < Rb⁺ < Cs⁺).',
    },
    physicalReason:
      'Cation < Parent Atom: loss of outer shell and/or higher Z_eff/electron ratio pulls remaining electrons inward. Anion > Parent Atom: added electron(s) increase e⁻–e⁻ repulsion while nuclear charge Z stays constant, reducing Z_eff per electron.',
    exceptionsAndTraps: [
      'General order for same element: r(Anion) > r(Neutral Atom) > r(Cation), e.g., I⁻ > I > I⁺; Fe > Fe²⁺ > Fe³⁺.',
      'Isoelectronic series rule (same e⁻ count): Radius ∝ 1 / Z (higher nuclear charge = smaller ion).',
      'Classic 10-electron isoelectronic order: N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺.',
      'H⁻ (Hydride ion, 208 pm) is unusually large for a 2e⁻ species (Z = 1 holding 2 electrons) — larger than F⁻ (133 pm) and comparable to Br⁻!',
    ],
    jeeRulesAndNotes: [
      'Lanthanide ions M³⁺: La³⁺ (103 pm) → Lu³⁺ (86 pm) contracts smoothly across 4f series.',
      'Compare Z/e ratio first when species are isoelectronic; compare shell number n first when in different periods.',
    ],
    miniDiagram: {
      acrossLabel: 'Isoelectronic: Z ↑ ⇒ Radius ↓',
      downLabel: 'Same-charge ions: Radius ↑ (↓)',
      diagonalLabel: 'Anion > Atom > Cation',
      acrossDir: 'right-down',
      downDir: 'down-up',
      highlightNote: 'N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺',
    },
  },
  {
    id: 'ionisation-enthalpy',
    letter: 'C',
    title: 'Ionisation Enthalpy (ΔiH)',
    definition:
      'Minimum energy required to remove the most loosely bound electron from an isolated gaseous atom in its ground state: X(g) → X⁺(g) + e⁻ (always endothermic, ΔiH > 0, in kJ/mol).',
    acrossPeriod: {
      direction: 'increase',
      summary: 'Generally Increases (→)',
      detail: 'Increases across a period due to rising Z_eff and decreasing atomic radius, peaking at Group 18 (Noble Gases).',
    },
    downGroup: {
      direction: 'decrease',
      summary: 'Generally Decreases (↓)',
      detail: 'Decreases down a group as atomic radius and inner-shell shielding increase.',
    },
    physicalReason:
      'Governed by: (1) Atomic size (IE ∝ 1/r), (2) Effective nuclear charge (IE ∝ Z_eff), (3) Penetration power (s > p > d > f), and (4) Stability of half-filled (p³, d⁵, f⁷) and fully-filled (s², p⁶, d¹⁰, f¹⁴) subshells.',
    exceptionsAndTraps: [
      'Be > B (899 > 801 kJ/mol) and Mg > Al (738 > 578 kJ/mol): ns² has higher penetration & full-subshell stability than ns² np¹.',
      'N > O (1402 > 1314 kJ/mol) and P > S (1012 > 1000 kJ/mol): Half-filled np³ stability vs paired e⁻ repulsion in np⁴.',
      'Group 13 anomaly: B > Tl > Ga > Al > In! (Ga > Al due to 3d¹⁰ poor shielding; Tl > In due to 4f¹⁴ lanthanide contraction).',
      'Group 14 anomaly: Pb > Sn (716 > 709 kJ/mol) due to 4f¹⁴ lanthanide contraction.',
      'Successive IE order: IE₁ < IE₂ < IE₃ < ... Removing e⁻ from a cation faces higher Z_eff. A massive jump between IE_n and IE_(n+1) indicates core noble-gas shell reached (e.g., Na has huge jump IE₁ → IE₂; Mg has huge jump IE₂ → IE₃).',
      'IE₂ anomaly in Period 2: O⁺ (2p³) > N⁺ (2p²), and F⁺ (2p⁴) < Ne⁺ (2p⁵) < O⁺? Actually IE₂(O) = 3388 > IE₂(N) = 2856; IE₂(B) > IE₂(C); IE₂(Li) = 7298 (highest!).',
    ],
    jeeRulesAndNotes: [
      'Highest IE₁ overall: Helium (2372 kJ/mol). Lowest IE₁ (stable): Cesium (376 kJ/mol).',
      'Alkali metals have lowest IE₁ in each period; Noble gases have highest IE₁ in each period.',
    ],
    miniDiagram: {
      acrossLabel: 'Generally Increases (→) [Be>B, N>O]',
      downLabel: 'Generally Decreases (↓) [Ga>Al, Tl>In]',
      diagonalLabel: 'Max: He (2372) · Min: Cs (376 kJ/mol)',
      acrossDir: 'right-up',
      downDir: 'down-down',
      highlightNote: 'Penetration s>p>d>f & half/full shells',
    },
  },
  {
    id: 'electron-gain-enthalpy',
    letter: 'D',
    title: 'Electron Gain Enthalpy (ΔegH)',
    definition:
      'Enthalpy change when an isolated gaseous atom accepts an electron: X(g) + e⁻ → X⁻(g). Negative ΔegH means exothermic release of energy; positive ΔegH means endothermic absorption.',
    acrossPeriod: {
      direction: 'increase',
      summary: 'More Negative (→) to Grp 17',
      detail: 'Becomes progressively more negative from Group 1 to Group 17 as Z_eff increases and size shrinks; turns large positive at Group 18.',
    },
    downGroup: {
      direction: 'decrease',
      summary: 'Less Negative (↓) [after Period 3]',
      detail: 'Generally becomes less negative down a group due to larger radius, EXCEPT Period 2 < Period 3 for p-block non-metals.',
    },
    physicalReason:
      'Sign Convention (IUPAC/NCERT): ΔegH = −EA − (5/2)RT ≈ −EA (at 0 K, ΔegH = −Electron Affinity). Adding a second electron (X⁻ + e⁻ → X²⁻) is ALWAYS endothermic (positive ΔegH₂) due to electrostatic repulsion.',
    exceptionsAndTraps: [
      'Cl > F in |ΔegH|: Cl (−349 kJ/mol) is MORE negative than F (−328 kJ/mol) because F has a very compact 2p subshell causing strong e⁻–e⁻ repulsion.',
      'S > O in |ΔegH|: S (−200 kJ/mol) is MORE negative than O (−141 kJ/mol); in fact O has the LEAST negative ΔegH in Group 16 (S > Se > Te > Po > O)!',
      'Positive ΔegH elements: Noble gases (He +48, Ne +116 kJ/mol), Be/Mg (full ns²), and N (+31 kJ/mol, half-filled 2p³).',
      'Halogen order of negative ΔegH: Cl > F > Br > I.',
      'Group 17 has the most negative ΔegH; Group 18 has the largest positive ΔegH.',
    ],
    jeeRulesAndNotes: [
      'Do NOT confuse Electron Gain Enthalpy (ΔegH, signed enthalpy change) with Electron Affinity (EA = energy released, positive when favourable: EA ≈ −ΔegH).',
      'Cl has the most negative ΔegH of all elements in the Periodic Table.',
    ],
    miniDiagram: {
      acrossLabel: 'More Negative (→) to Grp 17 [Grp 18 +ve]',
      downLabel: 'Less Negative (↓) [Cl>F, S>O, P>N]',
      diagonalLabel: 'Most −ve: Cl (−349 kJ/mol)',
      acrossDir: 'right-up',
      downDir: 'down-down',
      highlightNote: '2p compactness reduces |ΔegH| for N, O, F',
    },
  },
  {
    id: 'electronegativity',
    letter: 'E',
    title: 'Electronegativity (χ)',
    definition:
      'Qualitative measure of the tendency of an atom in a covalent bond to attract the shared pair of electrons towards itself (dimensionless; Pauling scale most common).',
    acrossPeriod: {
      direction: 'increase',
      summary: 'Increases (→) to Grp 17',
      detail: 'Increases steadily across a period as atomic radius shrinks and Z_eff rises (Noble gases excluded/undefined on standard bond scales).',
    },
    downGroup: {
      direction: 'decrease',
      summary: 'Decreases (↓)',
      detail: 'Decreases down a group as bonding electrons lie farther from the nucleus and shielding increases.',
    },
    physicalReason:
      'Electronegativity is NOT a property of an isolated atom (unlike IE and ΔegH); it depends on oxidation state and hybridisation: χ(sp) > χ(sp²) > χ(sp³) (higher s-character = higher χ), and χ increases with higher positive oxidation state (Fe³⁺ > Fe²⁺).',
    exceptionsAndTraps: [
      'Most electronegative element: Fluorine (χ = 3.98 / ~4.0), followed by O (3.44), Cl (3.16), N (3.04). Note: F > O > Cl ≈ N!',
      'Group 13 anomaly: B (2.04) > Tl (1.62) ≈ Al (1.61) < In (1.78) < Ga (1.81) due to poor d/f shielding.',
      '5d metals (e.g., Au = 2.54) show higher χ than 4d/3d congeners due to lanthanide contraction & relativistic effects.',
      'Allred-Rochow (χ ∝ Z_eff / r²) & Mulliken (χ_M = (IE + EA)/2; χ_P ≈ χ_M / 2.8 in eV).',
    ],
    jeeRulesAndNotes: [
      'FONCl order on Pauling scale: F (3.98) > O (3.44) > Cl (3.16) > N (3.04) > Br (2.96) > I (2.66) > S (2.58) ≈ C (2.55) > H (2.20).',
      'Difference |Δχ| predicts ionic character (Hannay-Smith equation; Δχ ≥ 1.7 ≈ 50% ionic).',
    ],
    miniDiagram: {
      acrossLabel: 'Increases (→) [exclude Grp 18]',
      downLabel: 'Decreases (↓)',
      diagonalLabel: 'Highest: F (3.98) · Lowest: Cs (0.79) / Fr',
      acrossDir: 'right-up',
      downDir: 'down-down',
      highlightNote: 'F (3.98) > O (3.44) > Cl (3.16) > N (3.04)',
    },
  },
  {
    id: 'metallic-nonmetallic',
    letter: 'F',
    title: 'Metallic & Non-Metallic Character',
    definition:
      'Metallic character (electropositivity) is the tendency to lose electrons and form positive ions; non-metallic character is the tendency to gain/share electrons to form anions or covalent bonds.',
    acrossPeriod: {
      direction: 'decrease',
      summary: 'Metallic ↓ · Non-Metallic ↑ (→)',
      detail: 'Shifts from strong metals (left) → metalloids (staircase) → non-metals & halogens (right).',
    },
    downGroup: {
      direction: 'increase',
      summary: 'Metallic ↑ · Non-Metallic ↓ (↓)',
      detail: 'Increases in metallic character down a group as IE decreases (e.g., Group 14: C non-metal → Si, Ge metalloids → Sn, Pb metals).',
    },
    physicalReason:
      'Directly tied to Ionisation Enthalpy and Electronegativity: Low IE + Low χ ⇒ high metallic character; High IE + High χ + negative ΔegH ⇒ high non-metallic character.',
    exceptionsAndTraps: [
      'Metalloid staircase separates metals (left/below) from non-metals (right/above): B, Si, Ge, As, Sb, Te.',
      'Hydrogen is a non-metal even though it sits above Group 1.',
      'Carbon (non-metal) in graphite form conducts electricity via delocalised π-electrons.',
    ],
    jeeRulesAndNotes: [
      'Most metallic stable element: Cesium (Cs). Most non-metallic element: Fluorine (F).',
      'Liquid elements at 298 K: Hg (metal) and Br (non-metal). (Ga, Cs melt just above 298 K: ~30 °C / 28.5 °C).',
    ],
    miniDiagram: {
      acrossLabel: 'Metallic ↓ · Non-Metallic ↑ (→)',
      downLabel: 'Metallic ↑ · Non-Metallic ↓ (↓)',
      diagonalLabel: 'Top-Right: Non-Metals · Bottom-Left: Metals',
      acrossDir: 'right-down',
      downDir: 'down-up',
      highlightNote: 'Inverse to IE₁ & Electronegativity',
    },
  },
  {
    id: 'valency-oxidation',
    letter: 'G',
    title: 'Valency & Oxidation States',
    definition:
      'Valency is the combining capacity of an element (number of H/Cl atoms or twice the O atoms combining with 1 atom). Oxidation state is the formal charge assigned by electronegativity rules.',
    acrossPeriod: {
      direction: 'varies',
      summary: 'Valency 1 → 4 → 1 → 0 (→)',
      detail: 'Representative valency w.r.t. H rises 1, 2, 3, 4 then drops 3, 2, 1, 0; max oxidation state w.r.t. O rises +1 to +7 (or +8 in Os/Ru/Xe).',
    },
    downGroup: {
      direction: 'varies',
      summary: 'Group Valency Constant (↓) [Inert Pair in Grp 13–15]',
      detail: 'Main-group elements share the same valence shell configuration, but heavier p-block elements (Period 6) stabilize oxidation states lower by 2.',
    },
    physicalReason:
      'Valency equals number of valence electrons (n) for Groups 1–2, 13–14, or (8 − n) / n for Groups 15–18. Period 2 elements (C, N, O, F) have maximum covalency 4 (no vacant d-orbitals); Period 3+ expand octet.',
    exceptionsAndTraps: [
      'Fluorine NEVER shows positive oxidation state (only −1 in compounds; 0 in F₂).',
      'Oxygen shows +2 in OF₂ and +1 in O₂F₂ (because F is more electronegative than O).',
      'Transition metals show variable oxidation states because (n−1)d and ns energies are very close (e.g., Mn: +2 to +7).',
      'Inert pair effect: Tl⁺ > Tl³⁺; Pb²⁺ > Pb⁴⁺; Bi³⁺ > Bi⁵⁺.',
    ],
    jeeRulesAndNotes: [
      'Highest known oxidation state: +8 (OsO₄, RuO₄, XeO₄).',
      'Period 2 max covalency = 4 (e.g., BF₄⁻, NH₄⁺; NCl₅ and OF₆ do NOT exist!).',
    ],
    miniDiagram: {
      acrossLabel: 'Valency (H): 1→2→3→4→3→2→1→0',
      downLabel: 'Same group valency (Heavier p-block: n−2)',
      diagonalLabel: 'd-block: variable OS ((n−1)d + ns)',
      acrossDir: 'varies',
      downDir: 'varies',
      highlightNote: 'Max covalency of Period 2 = 4',
    },
  },
  {
    id: 'chemical-reactivity',
    letter: 'H',
    title: 'Chemical Reactivity',
    definition:
      'Ease with which an element undergoes chemical reaction (electron loss for metals, electron gain for non-metals).',
    acrossPeriod: {
      direction: 'varies',
      summary: 'High (Grp 1) → Low (Centre) → High (Grp 17)',
      detail: 'Reactivity is highest at the two extremes (alkali metals & halogens) and lowest in the middle and at Group 18.',
    },
    downGroup: {
      direction: 'varies',
      summary: 'Metals ↑ (↓) · Non-Metals ↓ (↓)',
      detail: 'Alkali & alkaline earth reactivity INCREASES down the group (Li < Na < K < Rb < Cs), whereas halogen reactivity DECREASES down the group (F₂ > Cl₂ > Br₂ > I₂).',
    },
    physicalReason:
      'Metals react by losing electrons (low IE drives higher reactivity down a group). Non-metals react by gaining electrons (high electronegativity & oxidising power drive higher reactivity at the top of Group 17).',
    exceptionsAndTraps: [
      'Alkali metals with water: Although Li has the most negative E° (−3.04 V, thermodynamics), Li reacts gently with water while K/Rb/Cs react explosively (kinetics & low melting point)!',
      'Noble gases: Inert due to ns² np⁶ closed shell and positive ΔegH; only heavier Kr/Xe form fluorides/oxides (XeF₂, XeF₄, XeF₆, XeO₃).',
      'Nitrogen (N₂) is kinetically inert at room temperature due to high N≡N triple bond enthalpy (945 kJ/mol).',
    ],
    jeeRulesAndNotes: [
      'Oxidising power of halogens in aqueous solution: F₂ > Cl₂ > Br₂ > I₂ (despite Cl having more negative ΔegH, F₂ wins via low F–F bond energy & high hydration enthalpy of F⁻!).',
    ],
    miniDiagram: {
      acrossLabel: 'High (Left) → Low (Mid) → High (Grp 17)',
      downLabel: 'Metals ↑ (↓) · Non-Metals ↓ (↓)',
      diagonalLabel: 'Grp 18: Minimal reactivity',
      acrossDir: 'varies',
      downDir: 'varies',
      highlightNote: 'Opposite group trends for metals vs non-metals',
    },
  },
  {
    id: 'zeff-shielding',
    letter: 'I',
    title: 'Effective Nuclear Charge (Z_eff) & Shielding (σ)',
    definition:
      'Z_eff = Z − σ, the net positive nuclear charge experienced by a valence electron after subtracting the screening/shielding constant σ caused by inner and same-shell electrons.',
    acrossPeriod: {
      direction: 'increase',
      summary: 'Z_eff ↑ Strongly (→) · σ ↑ Slightly',
      detail: 'By Slater’s rules, Z increases by +1 per proton while each added same-shell s/p electron adds only +0.35 to σ ⇒ ΔZ_eff ≈ +0.65 per step!',
    },
    downGroup: {
      direction: 'varies',
      summary: 'σ ↑ Strongly (↓) · Z_eff ↑ Slightly then levels',
      detail: 'Inner shells screen effectively; Z_eff increases mildly from Period 2 to 3 and changes slowly thereafter (except post-d/post-f blocks).',
    },
    physicalReason:
      'Penetration order of orbitals towards the nucleus determines screening ability: s > p > d > f. Core s/p electrons shield efficiently; d and especially f electrons shield poorly.',
    exceptionsAndTraps: [
      'Penetration & Screening Order: s > p > d > f (for same n).',
      'Poor 3d shielding causes Scandide contraction (Ga < Al radius; IE₁(Ga) > IE₁(Al)).',
      'Poor 4f shielding causes Lanthanide contraction (Zr ≈ Hf; IE₁ of 5d > 4d, e.g., Pt > Pd, Au > Ag).',
    ],
    jeeRulesAndNotes: [
      'Slater’s rules quick check (same ns/np electron): σ contribution = 0.35 (0.30 for 1s); (n−1) shell = 0.85; (n−2) or deeper = 1.00.',
    ],
    miniDiagram: {
      acrossLabel: 'Z_eff ↑ (+0.65/step) · σ ↑ (+0.35/step)',
      downLabel: 'σ ↑ strongly (new shell) · Z_eff mild ↑',
      diagonalLabel: 'Shielding: s > p > d > f',
      acrossDir: 'right-up',
      downDir: 'down-up',
      highlightNote: 'Poor d/f shielding causes contractions',
    },
  },
  {
    id: 'oxide-character',
    letter: 'J',
    title: 'Acidic, Basic, Amphoteric & Neutral Oxides',
    definition:
      'Acid–base behaviour of element oxides determined by element electronegativity and central-atom oxidation state.',
    acrossPeriod: {
      direction: 'increase',
      summary: 'Basic → Amphoteric → Acidic (→)',
      detail: 'Period 3 example: Na₂O (strongly basic) → MgO (basic) → Al₂O₃ (amphoteric) → SiO₂ (weakly acidic) → P₄O₁₀ → SO₃ → Cl₂O₇ (strongly acidic).',
    },
    downGroup: {
      direction: 'decrease',
      summary: 'Basicity ↑ · Acidity ↓ (↓)',
      detail: 'As metallic character increases down a group, oxides become more basic (e.g., Group 15: N₂O₅, P₄O₁₀ acidic → As₂O₃, Sb₂O₃ amphoteric → Bi₂O₃ basic).',
    },
    physicalReason:
      'Higher electronegativity difference (metal–O) favours ionic O²⁻ release (basic). Higher central-atom oxidation state (+6, +7) & covalent character polarise O–H in oxyacids (acidic).',
    exceptionsAndTraps: [
      'Neutral Oxides (neither acidic nor basic): CO, NO, N₂O (and H₂O).',
      'Amphoteric Oxides (react with both acids & bases): BeO, Al₂O₃, Ga₂O₃, ZnO, SnO, SnO₂, PbO, PbO₂, Cr₂O₃, Sb₂O₃, As₂O₃, V₂O₅.',
      'Same element, higher oxidation state = MORE acidic: MnO (basic) < Mn₃O₄ < Mn₂O₃ < MnO₂ (amphoteric) < Mn₂O₇ (strongly acidic)! Similarly CrO (basic) < Cr₂O₃ (amphoteric) < CrO₃ (acidic).',
      'B₂O₃ is acidic (unlike Al₂O₃ amphoteric), whereas BeO is amphoteric (diagonal to Al₂O₃).',
    ],
    jeeRulesAndNotes: [
      'Mnemonic for common JEE amphoteric oxides: Be, Al, Zn, Ga, Sn, Pb, Cr(III), Sb(III), As(III), V(V).',
    ],
    miniDiagram: {
      acrossLabel: 'Basic → Amphoteric → Acidic (→)',
      downLabel: 'Basic Character ↑ · Acidic ↓ (↓)',
      diagonalLabel: 'Higher OS of same metal ⇒ More Acidic',
      acrossDir: 'right-up',
      downDir: 'down-down',
      highlightNote: 'Neutral oxides: CO, NO, N₂O',
    },
  },
  {
    id: 'other-jee-properties',
    letter: 'K',
    title: 'Key JEE Concepts: EA, Redox, Diagonal, Inert Pair & Period 2 Anomalies',
    definition:
      'Essential interconnected periodic principles frequently tested in JEE Main & Advanced.',
    acrossPeriod: {
      direction: 'increase',
      summary: 'Oxidising ↑ · Reducing ↓ (→)',
      detail: 'Oxidising character rises from left to right (strongest F₂); reducing character drops from left to right (strongest alkali metals).',
    },
    downGroup: {
      direction: 'varies',
      summary: 'Inert Pair ↑ · 2nd Period Unique',
      detail: 'Atomic volume (Atomic Mass / Density) increases down a group and passes through a minimum in the d-block across a period (Lothar Meyer curve).',
    },
    physicalReason:
      'Period 2 elements (Li, Be, B, C, N, O, F) differ sharply from heavier congeners due to: (1) Small size, (2) High electronegativity & IE, (3) High charge/radius ratio, and (4) Complete absence of vacant d-orbitals (max covalency = 4; strong pπ–pπ multiple bonds).',
    exceptionsAndTraps: [
      'Diagonal Relationship (similar ionic potential φ = charge/radius): Li ↔ Mg (Li₂CO₃ decomposes on heating, LiCl deliquescent, Li forms nitride Li₃N); Be ↔ Al (amphoteric oxides, passive in conc. HNO₃, covalent chlorides); B ↔ Si (acidic oxides, covalent hydrides, form borates/silicates).',
      'Inert Pair Effect (Groups 13, 14, 15): Reluctance of outermost ns² electrons to participate in bonding due to poor shielding by intervening d¹⁰ and f¹⁴ electrons. Stability: Tl⁺ > Tl³⁺, Pb²⁺ > Pb⁴⁺, Bi³⁺ > Bi⁵⁺.',
      'Oxidising vs Reducing Character: Aqueous reducing power Li > Cs > Rb > K > Na (hydration enthalpy dominates!). Gas-phase reducing power follows IE₁: Cs > Rb > K > Na > Li.',
      'Lothar Meyer Atomic Volume Curve: Alkali metals occupy peaks; transition metals occupy troughs; halogens sit on ascending slopes.',
    ],
    jeeRulesAndNotes: [
      'Electron Affinity (EA) vs ΔegH: EA > 0 when electron attachment is exothermic (EA ≈ −ΔegH). Noble gases have EA ≤ 0.',
      'Second-period pπ–pπ vs 3rd-period pπ–dπ: CO₂ is a monomeric gas; SiO₂ is a 3D covalent network solid; N₂ is gas while P₄ is tetrahedral solid.',
    ],
    miniDiagram: {
      acrossLabel: 'Oxidising ↑ · Reducing ↓ (→)',
      downLabel: 'Atomic Volume ↑ (↓) · Inert Pair ↑ (↓)',
      diagonalLabel: 'Diagonals: Li–Mg, Be–Al, B–Si',
      acrossDir: 'right-up',
      downDir: 'down-up',
      highlightNote: 'Aq. reducing: Li strongest; Gas: Cs strongest',
    },
  },
];

export interface MasterTrendRow {
  property: string;
  acrossPeriod: string;
  downGroup: string;
  exceptionsNote: string;
}

export const MASTER_TREND_TABLE: MasterTrendRow[] = [
  {
    property: 'Atomic Radius',
    acrossPeriod: '↓ Decreases (Grp 1 → Grp 17)',
    downGroup: '↑ Increases',
    exceptionsNote: 'Noble gas vdW radius jumps ↑; Ga < Al (3d¹⁰); Zr ≈ Hf (4f¹⁴ contraction); Cu < Zn.',
  },
  {
    property: 'Ionic Radius',
    acrossPeriod: '↓ Decreases across isoelectronic series',
    downGroup: '↑ Increases (for same charge)',
    exceptionsNote: 'Anion > Atom > Cation; Isoelectronic: N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺; H⁻ unusually large.',
  },
  {
    property: 'Ionisation Enthalpy (ΔiH₁)',
    acrossPeriod: '↑ Increases (peaks at Grp 18)',
    downGroup: '↓ Decreases',
    exceptionsNote: 'Be > B, Mg > Al (ns²); N > O, P > S (np³); Grp 13: B > Tl > Ga > Al > In; Pb > Sn.',
  },
  {
    property: 'Electron Gain Enthalpy (ΔegH)',
    acrossPeriod: 'More negative (↑ |ΔegH|) to Grp 17',
    downGroup: 'Less negative (↓ |ΔegH|) after Period 3',
    exceptionsNote: 'Cl > F (−349 vs −328), S > O (−200 vs −141); Grp 18, Be, Mg, N have positive ΔegH.',
  },
  {
    property: 'Electronegativity (χ)',
    acrossPeriod: '↑ Increases (to F = 3.98)',
    downGroup: '↓ Decreases',
    exceptionsNote: 'Grp 13: B > Tl ≈ Al < In < Ga; Au (2.54) > Ag/Cu; χ(sp) > χ(sp²) > χ(sp³).',
  },
  {
    property: 'Metallic Character',
    acrossPeriod: '↓ Decreases',
    downGroup: '↑ Increases',
    exceptionsNote: 'H is a non-metal; Po/Bi metallic in Grp 15/16; Cs is most metallic stable element.',
  },
  {
    property: 'Non-metallic Character',
    acrossPeriod: '↑ Increases',
    downGroup: '↓ Decreases',
    exceptionsNote: 'F is most non-metallic; Grp 18 excluded from reactive non-metal trend.',
  },
  {
    property: 'Valency',
    acrossPeriod: '1 → 2 → 3 → 4 → 3 → 2 → 1 → 0 (w.r.t. H)',
    downGroup: 'Remains same in main group',
    exceptionsNote: 'Period 2 max covalency = 4; Transition metals show variable oxidation states; Inert pair in Period 6.',
  },
  {
    property: 'Effective Nuclear Charge (Z_eff)',
    acrossPeriod: '↑ Increases (~+0.65 / step)',
    downGroup: '↑ Slightly then nearly constant',
    exceptionsNote: 'Poor shielding of 3d¹⁰ (Ga) & 4f¹⁴ (Hf–Bi) spikes Z_eff unexpectedly.',
  },
  {
    property: 'Shielding Effect (σ)',
    acrossPeriod: '↑ Slightly (~+0.35 / step in s/p)',
    downGroup: '↑ Increases strongly (new shells)',
    exceptionsNote: 'Penetration & screening order: s > p > d > f.',
  },
  {
    property: 'Oxidising Character',
    acrossPeriod: '↑ Increases',
    downGroup: '↓ Decreases (non-metals)',
    exceptionsNote: 'F₂ > Cl₂ > Br₂ > I₂ (in H₂O); Ce⁴⁺, MnO₄⁻, Cr₂O₇²⁻, PbO₂, Tl³⁺, Bi⁵⁺ are strong oxidisers.',
  },
  {
    property: 'Reducing Character',
    acrossPeriod: '↓ Decreases',
    downGroup: '↑ Increases (metals, gas phase)',
    exceptionsNote: 'In aqueous solution, Li is strongest reducing agent (E° = −3.04 V) due to hydration enthalpy.',
  },
];

export interface ElementFamilyInfo {
  id: string;
  groupLabel: string;
  name: string;
  members: string;
  generalConfig: string;
  characteristics: string[];
  colorHex: string;
  borderHex: string;
}

export const IMPORTANT_FAMILIES: ElementFamilyInfo[] = [
  {
    id: 'grp1',
    groupLabel: 'Group 1',
    name: 'Alkali Metals (excl. H)',
    members: 'Li, Na, K, Rb, Cs, Fr',
    generalConfig: 'ns¹',
    characteristics: [
      'Soft, low-melting, highly electropositive metals; fixed +1 oxidation state.',
      'Lowest IE₁ in each period; metallic reactivity increases Li → Cs.',
      'Form basic oxides/hydroxides (LiOH least basic, CsOH most basic); Li forms Li₂O, Na forms Na₂O₂, K/Rb/Cs form superoxides MO₂.',
    ],
    colorHex: '#FFE4E6',
    borderHex: '#E11D48',
  },
  {
    id: 'grp2',
    groupLabel: 'Group 2',
    name: 'Alkaline Earth Metals',
    members: 'Be, Mg, Ca, Sr, Ba, Ra',
    generalConfig: 'ns²',
    characteristics: [
      'Harder & denser than Group 1; fixed +2 oxidation state; IE₁(Grp 2) > IE₁(Grp 13) in Periods 2 & 3.',
      'Be is anomalous: forms covalent compounds, amphoteric BeO/Be(OH)₂, diagonal partner of Al.',
      'Carbonate & sulphate thermal stability increases down the group; hydroxide solubility increases Be(OH)₂ → Ba(OH)₂.',
    ],
    colorHex: '#FFEDD5',
    borderHex: '#EA580C',
  },
  {
    id: 'grp3-12',
    groupLabel: 'Groups 3–12',
    name: 'Transition Elements (d-block)',
    members: '3d (Sc–Zn), 4d (Y–Cd), 5d (La, Hf–Hg), 6d (Ac, Rf–Cn)',
    generalConfig: '(n−1)d¹⁻¹⁰ ns⁰⁻²',
    characteristics: [
      'Variable oxidation states, coloured paramagnetic ions, complex formation, catalytic activity, alloys & interstitial compounds.',
      'IUPAC note: Group 12 (Zn, Cd, Hg, Cn) are d-block elements but NOT transition metals (full d¹⁰ in ground & common M²⁺ state).',
      '4d & 5d pairs (Zr/Hf, Nb/Ta) have nearly identical radii due to Lanthanide Contraction.',
    ],
    colorHex: '#FEF3C7',
    borderHex: '#D97706',
  },
  {
    id: 'grp13',
    groupLabel: 'Group 13',
    name: 'Boron Family (Icosagens)',
    members: 'B, Al, Ga, In, Tl, Nh*',
    generalConfig: 'ns² np¹',
    characteristics: [
      'B is a metalloid/non-metal; Al, Ga, In, Tl are post-transition metals.',
      'Atomic radius anomaly: Ga < Al; IE₁ anomaly: B > Tl > Ga > Al > In.',
      '+3 state dominates for B/Al/Ga, while +1 state dominates for Tl (Inert Pair Effect).',
    ],
    colorHex: '#DCFCE7',
    borderHex: '#16A34A',
  },
  {
    id: 'grp14',
    groupLabel: 'Group 14',
    name: 'Carbon Family (Crystallogens)',
    members: 'C, Si, Ge, Sn, Pb, Fl*',
    generalConfig: 'ns² np²',
    characteristics: [
      'Sharp non-metal → metalloid → metal transition down the group (C → Si, Ge → Sn, Pb).',
      'C shows highest catenation & strong pπ–pπ bonding (CO₂ gas vs SiO₂ 3D network).',
      'Inert pair effect makes Pb²⁺ more stable than Pb⁴⁺ (PbO₂ strong oxidiser); Sn²⁺ is a reducing agent.',
    ],
    colorHex: '#CCFBF1',
    borderHex: '#0D9488',
  },
  {
    id: 'grp15',
    groupLabel: 'Group 15',
    name: 'Nitrogen Family / Pnictogens',
    members: 'N, P, As, Sb, Bi, Mc*',
    generalConfig: 'ns² np³',
    characteristics: [
      'High IE₁ (half-filled np³ stability: IE₁(Grp 15) > IE₁(Grp 16) for N>O, P>S).',
      'N₂ is inert gas (N≡N); P₄, As, Sb, Bi are solids. Max covalency of N = 4 (no d-orbitals).',
      'Oxide acidity decreases down the group; Bi³⁺ much more stable than Bi⁵⁺.',
    ],
    colorHex: '#DBEAFE',
    borderHex: '#2563EB',
  },
  {
    id: 'grp16',
    groupLabel: 'Group 16',
    name: 'Oxygen Family / Chalcogens',
    members: 'O, S, Se, Te, Po, Lv*',
    generalConfig: 'ns² np⁴',
    characteristics: [
      'Electron gain enthalpy |ΔegH|: S > Se > Te > Po > O (O is lowest due to compact 2p shell).',
      'Common oxidation states: −2, +2, +4, +6 (O lacks d-orbitals, shows −2, −1, +2 in OF₂).',
      'Hydride boiling point: H₂O >> H₂Te > H₂Se > H₂S (H-bonding in H₂O).',
    ],
    colorHex: '#DBEAFE',
    borderHex: '#2563EB',
  },
  {
    id: 'grp17',
    groupLabel: 'Group 17',
    name: 'Halogens (Salt-Formers)',
    members: 'F, Cl, Br, I, At, Ts*',
    generalConfig: 'ns² np⁵',
    characteristics: [
      'Most electronegative & reactive non-metals; form diatomic molecules (F₂, Cl₂ gases; Br₂ liquid; I₂ solid).',
      'Electron gain enthalpy order: Cl > F > Br > I (Cl has most negative ΔegH in entire table).',
      'Oxidising power in water: F₂ > Cl₂ > Br₂ > I₂; F shows ONLY −1 oxidation state.',
    ],
    colorHex: '#E0E7FF',
    borderHex: '#4F46E5',
  },
  {
    id: 'grp18',
    groupLabel: 'Group 18',
    name: 'Noble Gases (Aerogens)',
    members: 'He, Ne, Ar, Kr, Xe, Rn, Og*',
    generalConfig: 'ns² np⁶ (He: 1s²)',
    characteristics: [
      'Closed valence shell ⇒ highest IE₁ in each period & positive ΔegH.',
      'Monoatomic gases with low boiling points (van der Waals forces only).',
      'Xe & Kr form stable fluorides/oxides (XeF₂, XeF₄, XeF₆, XeOF₄, XeO₃); He is s-block by configuration.',
    ],
    colorHex: '#F3E8FF',
    borderHex: '#9333EA',
  },
  {
    id: 'lanthanides',
    groupLabel: 'Period 6 · Grp 3',
    name: 'Lanthanides (4f Inner Transition)',
    members: 'La (57) – Lu (71) [4f series: Ce–Lu]',
    generalConfig: '[Xe] 4f¹⁻¹⁴ 5d⁰⁻¹ 6s²',
    characteristics: [
      'Predominantly +3 oxidation state; exceptions Ce⁴⁺ (4f⁰, oxidiser) and Eu²⁺ (4f⁷, reducer), Yb²⁺ (4f¹⁴).',
      'Steady radius drop from La³⁺ to Lu³⁺ (Lanthanide Contraction) makes 4d/5d pairs nearly identical in size.',
      'All non-radioactive except Promethium (Pm, Z = 61).',
    ],
    colorHex: '#FCE7F3',
    borderHex: '#DB2777',
  },
  {
    id: 'actinides',
    groupLabel: 'Period 7 · Grp 3',
    name: 'Actinides (5f Inner Transition)',
    members: 'Ac (89) – Lr (103) [5f series: Th–Lr]',
    generalConfig: '[Rn] 5f⁰⁻¹⁴ 6d⁰⁻² 7s² (Lr: 7p¹)',
    characteristics: [
      'ALL actinides are radioactive; elements after U (Z > 92) are synthetic transuranic elements.',
      'Exhibit much wider range of oxidation states (+3 to +7) than lanthanides because 5f, 6d, 7s energies are very close.',
      'Show stronger Actinide Contraction due to even poorer 5f shielding.',
    ],
    colorHex: '#FEE2E2',
    borderHex: '#DC2626',
  },
  {
    id: 'metalloids-nonmetals-post',
    groupLabel: 'p-Block Subdivisions',
    name: 'Metalloids, Reactive Non-Metals & Post-Transition Metals',
    members: 'Metalloids: B, Si, Ge, As, Sb, Te · Non-Metals: H, C, N, O, P, S, Se · Post-Trans: Al, Ga, In, Sn, Tl, Pb, Bi, Po',
    generalConfig: 'ns² np¹⁻⁴',
    characteristics: [
      'Metalloids sit along the diagonal staircase separating metals from non-metals and act as semiconductors (Si, Ge).',
      'Reactive non-metals (C, N, O, P, S, Se + H + Halogens) form covalent molecules, polyatomic rings/chains, and acidic oxides.',
      'Post-transition metals are softer, lower-melting p-block metals showing strong inert pair effect in Period 6 (Tl, Pb, Bi).',
    ],
    colorHex: '#F1F5F9',
    borderHex: '#475569',
  },
];

export interface JeeExceptionItem {
  category: string;
  title: string;
  fact: string;
}

export const JEE_EXCEPTIONS: JeeExceptionItem[] = [
  {
    category: 'Electronic Config',
    title: '3d & 4d/5d Aufbau Exceptions',
    fact: 'Cr: [Ar] 3d⁵ 4s¹ · Cu: [Ar] 3d¹⁰ 4s¹ · Nb: [Kr] 4d⁴ 5s¹ · Mo: [Kr] 4d⁵ 5s¹ · Ru: [Kr] 4d⁷ 5s¹ · Rh: [Kr] 4d⁸ 5s¹ · Pd: [Kr] 4d¹⁰ 5s⁰ · Ag: [Kr] 4d¹⁰ 5s¹ · Pt: [Xe] 4f¹⁴ 5d⁹ 6s¹ · Au: [Xe] 4f¹⁴ 5d¹⁰ 6s¹.',
  },
  {
    category: 'Electronic Config',
    title: 'f-Block & Relativistic Exceptions',
    fact: 'La: [Xe] 5d¹ 6s² · Ce: [Xe] 4f¹ 5d¹ 6s² · Gd: [Xe] 4f⁷ 5d¹ 6s² · Ac: [Rn] 6d¹ 7s² · Th: [Rn] 6d² 7s² (no 5f!) · Cm: [Rn] 5f⁷ 6d¹ 7s² · Lr: [Rn] 5f¹⁴ 7s² 7p¹ (relativistic 7p¹).',
  },
  {
    category: '4s vs 3d Filling',
    title: 'Filling vs Ionisation Order',
    fact: '4s fills before 3d (n+l rule: 4+0=4 < 3+2=5), BUT on ionisation, 4s electrons are ALWAYS removed before 3d! Example: Fe = [Ar] 3d⁶ 4s² → Fe²⁺ = [Ar] 3d⁶.',
  },
  {
    category: 'Ionisation Enthalpy',
    title: 'Be > B and Mg > Al (Period 2 & 3)',
    fact: 'Full ns² subshell has higher s-penetration and stability than ns² np¹: IE₁(Be) = 899 > IE₁(B) = 801; IE₁(Mg) = 738 > IE₁(Al) = 578 kJ/mol.',
  },
  {
    category: 'Ionisation Enthalpy',
    title: 'N > O and P > S (Half-Filled np³)',
    fact: 'Symmetrical half-filled np³ configuration resists removal more than paired np⁴: IE₁(N) = 1402 > IE₁(O) = 1314; IE₁(P) = 1012 > IE₁(S) = 1000 kJ/mol.',
  },
  {
    category: 'Ionisation Enthalpy',
    title: 'Group 13 & 14 Down-Group Traps',
    fact: 'Group 13 IE₁ order: B > Tl > Ga > Al > In (poor 3d¹⁰ shielding raises Ga > Al; poor 4f¹⁴ shielding raises Tl > In & Pb > Sn).',
  },
  {
    category: 'Electron Gain Enthalpy',
    title: 'Cl > F and S > O (2p Compactness)',
    fact: 'Cl (−349 kJ/mol) is MORE negative than F (−328 kJ/mol), and S (−200) is MORE negative than O (−141). Compact 2p orbitals in F & O cause stronger inter-electronic repulsion.',
  },
  {
    category: 'Electronegativity & Redox',
    title: 'F Highest χ, Yet F₂ Beats Cl₂ in Water',
    fact: 'Fluorine has highest electronegativity (3.98). Despite Cl having more negative ΔegH, F₂ is the stronger oxidising agent due to low F–F bond dissociation enthalpy and huge hydration enthalpy of F⁻.',
  },
  {
    category: 'Special Positions',
    title: 'Hydrogen & Helium Special Status',
    fact: 'Hydrogen (1s¹) is NOT an alkali metal (it is a non-metal bridging Group 1 & Group 17). Helium (1s²) is chemically s-block by electronic configuration but placed in Group 18 for closed-shell inertness.',
  },
  {
    category: 'Diagonal Relationships',
    title: 'Li–Mg, Be–Al, B–Si',
    fact: 'Period 2 & Period 3 diagonal pairs share similar ionic potential (charge/radius) & electronegativity: Li–Mg, Be–Al (amphoteric oxides, covalent halides), B–Si (acidic oxides, network/covalent hydrides).',
  },
  {
    category: 'Contractions',
    title: 'Lanthanide & Scandide Contractions',
    fact: 'Poor 4f shielding causes atomic radii of 4d & 5d transition metals to match closely (Zr ≈ Hf = 175 pm; Nb ≈ Ta). Poor 3d shielding shrinks Ga (135 pm) below Al (143 pm).',
  },
  {
    category: 'Inert Pair Effect',
    title: 'Period 6 Lower Oxidation States',
    fact: 'In Groups 13–15, poor d/f shielding binds 6s² tightly: Tl⁺ > Tl³⁺, Pb²⁺ > Pb⁴⁺, Bi³⁺ > Bi⁵⁺. Thus Tl(III), Pb(IV), Bi(V) are strong oxidisers.',
  },
  {
    category: 'Period 2 Anomalies',
    title: 'Max Covalency 4 & pπ–pπ Bonding',
    fact: 'Li, Be, B, C, N, O, F lack d-orbitals ⇒ max covalency = 4 (no NCl₅, OF₆, BF₆³⁻) and form strong pπ–pπ multiple bonds (N≡N, O=O, CO₂ vs SiO₂).',
  },
  {
    category: 'Oxides & Aqueous Ions',
    title: 'Neutral & Amphoteric Oxides + Li(aq)',
    fact: 'Neutral oxides: CO, NO, N₂O. Amphoteric oxides: BeO, Al₂O₃, ZnO, SnO/SnO₂, PbO/PbO₂, Cr₂O₃. Aqueous reducing power: Li (E° = −3.04 V) is strongest reducing metal in water.',
  },
  {
    category: 'd-Block Definition',
    title: 'Group 12 (Zn, Cd, Hg) & Mendeleev Pairs',
    fact: 'Zn, Cd, Hg are d-block elements, NOT transition elements (full d¹⁰ in ground & +2 states). Inverted atomic mass pairs: Ar > K, Co > Ni, Te > I.',
  },
];

export const SCIENTIFIC_SOURCES = [
  {
    title: 'IUPAC Periodic Table of Elements & CIAAW Standard Atomic Weights',
    detail: 'International Union of Pure and Applied Chemistry (IUPAC) — 118 confirmed elements (Z=1–118), standard atomic weights (CIAAW 2021/2024 abridged values), bracketed mass numbers [A] for elements without stable terrestrial isotopes.',
  },
  {
    title: 'NIST Atomic Spectra Database (Ground States & Ionization Energies)',
    detail: 'National Institute of Standards and Technology (NIST) Physical Measurement Laboratory — verified ground-state electron configurations (including Lr [Rn] 5f¹⁴ 7s² 7p¹, Pd [Kr] 4d¹⁰, Cr, Cu, Pt, Au, Gd, Cm) and first ionisation energies.',
  },
  {
    title: 'NCERT Chemistry Class XI & XII (Unit 3, 7, 8, 10, 11)',
    detail: 'National Council of Educational Research and Training — JEE Main & Advanced canonical definitions, ΔegH sign conventions, diagonal relationships, inert pair effect, lanthanide contraction, and oxide acid–base classifications.',
  },
  {
    title: 'Pauling Electronegativity & Cordero Covalent Radii Compilations',
    detail: 'Linus Pauling electronegativity scale (updated Allred values) and Cambridge Structural Database covalent radii (pm) used for consistent cross-period & down-group comparisons.',
  },
];
