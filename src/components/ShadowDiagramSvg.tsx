/**
 * Accurate schematic SVG diagram for TEKS 3 (Lamp spotlight, wall, triangular table ABC,
 * projected shadow A'B'C' on floor, and pedestal/alas patung).
 * Deliberately does NOT reveal the answers (table height h or statue shadow length).
 */
export function ShadowDiagramSvg() {
  return (
    <div className="w-full rounded-xl bg-white border border-sky-200/80 p-3 sm:p-4 overflow-hidden">
      <svg
        viewBox="0 0 680 320"
        role="img"
        aria-label="Diagram proyeksi lampu sorot pada dinding setinggi 4,8 meter terhadap meja segitiga ABC dengan panjang AB 1,2 meter, bayangan A aksen B aksen 2,0 meter, serta tumpuan patung setinggi 0,8 meter berjarak 2,4 meter dari dinding."
        className="w-full h-auto"
      >
        <defs>
          <linearGradient id="wallGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#f0f9ff" />
          </linearGradient>
          <linearGradient id="beamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="tableTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0d9488" />
          </linearGradient>
          <linearGradient id="shadowFloor" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0f172a" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Background subtle canvas */}
        <rect x="0" y="0" width="680" height="320" rx="8" fill="#f8fbff" />

        {/* Left vertical wall plane */}
        <polygon points="88,28 190,56 190,224 88,268" fill="url(#wallGrad)" stroke="#7dd3fc" strokeWidth="1.5" />

        {/* Floor plane */}
        <polygon points="88,268 190,224 646,224 548,292 48,292" fill="#e2e8f0" fillOpacity="0.48" stroke="#94a3b8" strokeWidth="1.2" />

        {/* Corner vertical wall edge line */}
        <line x1="190" y1="26" x2="190" y2="224" stroke="#334155" strokeWidth="1.8" />
        <line x1="190" y1="224" x2="646" y2="224" stroke="#334155" strokeWidth="1.8" />

        {/* Lamp light cone behind table */}
        <polygon points="136,56 96,262 246,262" fill="url(#beamGrad)" />
        <polygon points="136,56 184,234 328,268 96,262" fill="url(#beamGrad)" />

        {/* Projected shadow triangle A'B'C' on floor */}
        <polygon
          points="96,262 186,232 288,256"
          fill="url(#shadowFloor)"
          stroke="#475569"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        {/* Light rays from lamp L through A, B, C to A', B', C' */}
        <g stroke="#f59e0b" strokeWidth="1.15" strokeDasharray="4 4" opacity="0.9">
          <line x1="136" y1="56" x2="96" y2="262" />
          <line x1="136" y1="56" x2="186" y2="232" />
          <line x1="136" y1="56" x2="288" y2="256" />
        </g>

        {/* Triangular Table ABC (horizontal, AB on wall) */}
        <polygon
          points="112,178 166,161 232,176"
          fill="url(#tableTop)"
          stroke="#0f4c81"
          strokeWidth="1.8"
        />
        {/* Subtle front thickness edge of table */}
        <polygon points="112,178 232,176 232,182 112,184" fill="#0f4c81" opacity="0.7" />
        {/* Side AB highlight */}
        <line x1="112" y1="178" x2="166" y2="161" stroke="#ffffff" strokeWidth="2.4" />

        {/* Table height marker h (unknown) */}
        <g stroke="#0d9488" strokeWidth="1.3">
          <line x1="214" y1="178" x2="214" y2="224" strokeDasharray="3 2" />
          <line x1="209" y1="178" x2="219" y2="178" />
          <line x1="209" y1="224" x2="219" y2="224" />
        </g>
        <text x="223" y="206" fontFamily="JetBrains Mono, monospace" fontSize="11.5" fontWeight="600" fill="#0f766e">
          h = ?
        </text>

        {/* Lamp fixture L at wall */}
        <circle cx="136" cy="56" r="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
        <circle cx="136" cy="56" r="5" fill="#f59e0b" />
        <line x1="136" y1="36" x2="136" y2="46" stroke="#334155" strokeWidth="2" />
        <text x="152" y="50" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11.5" fontWeight="700" fill="#92400e">
          Lampu L
        </text>

        {/* Wall height 4.8 m dimension */}
        <g stroke="#1d4ed8" strokeWidth="1.4">
          <line x1="60" y1="56" x2="60" y2="268" />
          <line x1="53" y1="56" x2="67" y2="56" />
          <line x1="53" y1="268" x2="67" y2="268" />
          <line x1="60" y1="56" x2="124" y2="56" strokeDasharray="3 3" strokeOpacity="0.55" />
        </g>
        <rect x="14" y="148" width="60" height="24" rx="5" fill="#ffffff" stroke="#bfdbfe" />
        <text x="44" y="164" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
          4,8 m
        </text>

        {/* Pedestal (alas patung) standing on the floor */}
        <g>
          {/* 3D pedestal block at distance 2.4 m */}
          <polygon points="402,224 434,224 434,186 402,186" fill="#0ea5e9" fillOpacity="0.25" stroke="#0369a1" strokeWidth="1.8" />
          <polygon points="434,224 446,216 446,178 434,186" fill="#0369a1" fillOpacity="0.25" stroke="#0369a1" strokeWidth="1.5" />
          <polygon points="402,186 434,186 446,178 414,178" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />
          {/* Pedestal height label */}
          <line x1="458" y1="186" x2="458" y2="224" stroke="#0369a1" strokeWidth="1.3" />
          <line x1="453" y1="186" x2="463" y2="186" stroke="#0369a1" strokeWidth="1.3" />
          <line x1="453" y1="224" x2="463" y2="224" stroke="#0369a1" strokeWidth="1.3" />
          <text x="468" y="209" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" fill="#0369a1">
            0,8 m
          </text>
          <text x="420" y="166" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="600" fill="#0f4c81">
            Tumpuan Patung
          </text>
          {/* Optional dashed vertical guide showing where statue will stand (for Q12) */}
          <line x1="418" y1="182" x2="418" y2="128" stroke="#64748b" strokeWidth="1.3" strokeDasharray="3 3" />
          <text x="488" y="142" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#475569">
            (posisi patung pada soal 12)
          </text>
          {/* Distance from wall 2.4 m */}
          <line x1="190" y1="242" x2="402" y2="242" stroke="#0f4c81" strokeWidth="1.3" />
          <line x1="190" y1="237" x2="190" y2="247" stroke="#0f4c81" strokeWidth="1.3" />
          <line x1="402" y1="237" x2="402" y2="247" stroke="#0f4c81" strokeWidth="1.3" />
          <rect x="275" y="230" width="52" height="19" rx="4" fill="#ffffff" stroke="#cbd5e1" />
          <text x="301" y="243" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700" fill="#0f4c81">
            2,4 m
          </text>
        </g>

        {/* Vertex & Segment labels */}
        <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11.5" fontWeight="700">
          <text x="97" y="176" fill="#0f172a">A</text>
          <text x="167" y="155" fill="#0f172a">B</text>
          <text x="238" y="178" fill="#0f172a">C</text>
          <text x="74" y="276" fill="#334155">A′</text>
          <text x="170" y="229" fill="#334155">B′</text>
          <text x="292" y="264" fill="#334155">C′</text>
        </g>

        {/* Measurement legend strip inside SVG */}
        <rect x="520" y="22" width="144" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1" />
        <text x="532" y="42" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#0f4c81">
          DATA DIKETAHUI
        </text>
        <text x="532" y="59" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#334155">
          AB   = 1,2 m
        </text>
        <text x="532" y="74" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#334155">
          A′B′ = 2,0 m
        </text>
        <text x="532" y="88" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fill="#0f766e">
          H    = 4,8 m
        </text>

        {/* Surface names */}
        <text x="122" y="110" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="#0369a1" opacity="0.8">
          DINDING
        </text>
        <text x="565" y="280" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="600" fill="#475569">
          LANTAI DATAR
        </text>
      </svg>
    </div>
  );
}
