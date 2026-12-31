import { useState } from 'react';
import type { SupplySalesDatum } from '../types/quiz';

interface DualLineChartSvgProps {
  data: SupplySalesDatum[];
}

export function DualLineChartSvg({ data }: DualLineChartSvgProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 680;
  const height = 340;
  const padLeft = 56;
  const padRight = 32;
  const padTop = 36;
  const padBottom = 56;

  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const maxY = 18;
  const yTicks = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18];

  const getX = (i: number) =>
    data.length <= 1 ? padLeft + innerW / 2 : padLeft + (i / (data.length - 1)) * innerW;
  const getY = (val: number) => padTop + innerH - (val / maxY) * innerH;

  const pasokanPoints = data.map((d, i) => `${getX(i)},${getY(d.pasokan)}`).join(' ');
  const terjualPoints = data.map((d, i) => `${getX(i)},${getY(d.terjual)}`).join(' ');

  const hoveredDatum = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <div className="w-full rounded-xl bg-white border border-sky-200/80 p-3 sm:p-5">
      {/* Header & Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <p className="font-display font-bold text-sm sm:text-base text-slate-900">
            Grafik Pasokan vs Terjual Beras Premium (kuintal)
          </p>
          <p className="text-xs text-slate-500">
            Arahkan kursor atau klik titik hari untuk membaca nilai presisi.
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs font-semibold">
          <div className="inline-flex items-center gap-2 text-blue-700">
            <span className="inline-block w-4 h-0.5 bg-blue-600 relative">
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-600 rotate-45" />
            </span>
            <span>Pasokan</span>
          </div>
          <div className="inline-flex items-center gap-2 text-rose-700">
            <span className="inline-block w-4 h-0.5 bg-rose-600 relative">
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-rose-600 rounded-[1px]" />
            </span>
            <span>Terjual</span>
          </div>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Diagram garis ganda pasokan dan penjualan beras premium dalam satuan kuintal selama hari Senin sampai Minggu"
        className="w-full h-auto overflow-visible"
      >
        {/* Horizontal gridlines & Y ticks */}
        {yTicks.map((tick) => {
          const y = getY(tick);
          return (
            <g key={`y-${tick}`}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke={tick === 0 ? '#475569' : '#e2e8f0'}
                strokeWidth={tick === 0 ? 1.5 : 1}
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                textAnchor="end"
                fontFamily="JetBrains Mono, monospace"
                fontSize="11.5"
                fill="#475569"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Y-axis label */}
        <text
          x={18}
          y={padTop + innerH / 2}
          transform={`rotate(-90 18 ${padTop + innerH / 2})`}
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="11"
          fontWeight="600"
          fill="#334155"
        >
          Volume (kuintal)
        </text>

        {/* Vertical guide for hovered day */}
        {hoveredIdx !== null && (
          <line
            x1={getX(hoveredIdx)}
            y1={padTop}
            x2={getX(hoveredIdx)}
            y2={padTop + innerH}
            stroke="#0ea5e9"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.7"
          />
        )}

        {/* X-axis day labels */}
        {data.map((d, i) => (
          <text
            key={d.day}
            x={getX(i)}
            y={padTop + innerH + 24}
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="12.5"
            fontWeight={hoveredIdx === i ? '700' : '600'}
            fill={hoveredIdx === i ? '#0f4c81' : '#334155'}
          >
            {d.day}
          </text>
        ))}

        {/* Lines */}
        <polyline
          fill="none"
          stroke="#2563eb"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={pasokanPoints}
        />
        <polyline
          fill="none"
          stroke="#e11d48"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={terjualPoints}
        />

        {/* Data markers & subtle numeric labels */}
        {data.map((d, i) => {
          const cx = getX(i);
          const yp = getY(d.pasokan);
          const yt = getY(d.terjual);
          const isPasokanHigher = d.pasokan >= d.terjual;

          return (
            <g key={`pts-${d.day}`}>
              {/* Pasokan diamond */}
              <polygon
                points={`${cx},${yp - 6} ${cx + 6},${yp} ${cx},${yp + 6} ${cx - 6},${yp}`}
                fill="#2563eb"
                stroke="#ffffff"
                strokeWidth="1.8"
              />
              {/* Terjual square */}
              <rect
                x={cx - 5}
                y={yt - 5}
                width="10"
                height="10"
                rx="1.5"
                fill="#e11d48"
                stroke="#ffffff"
                strokeWidth="1.8"
              />

              {/* Direct crisp value labels positioned to avoid overlap */}
              <text
                x={cx}
                y={isPasokanHigher ? yp - 11 : yp + 18}
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10.5"
                fontWeight="700"
                fill="#1d4ed8"
              >
                {d.pasokan}
              </text>
              <text
                x={cx}
                y={isPasokanHigher ? yt + 18 : yt - 11}
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10.5"
                fontWeight="700"
                fill="#be123c"
              >
                {d.terjual}
              </text>

              {/* Interactive invisible column target */}
              <rect
                x={cx - innerW / 14}
                y={padTop}
                width={innerW / 7}
                height={innerH + 34}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setHoveredIdx((prev) => (prev === i ? null : i))}
              />
            </g>
          );
        })}

        {/* Floating Tooltip inside SVG */}
        {hoveredIdx !== null && hoveredDatum && (
          <g
            transform={`translate(${
              hoveredIdx >= 5 ? getX(hoveredIdx) - 134 : getX(hoveredIdx) + 12
            }, ${padTop + 6})`}
          >
            <rect
              x="0"
              y="0"
              width="122"
              height="62"
              rx="8"
              fill="#0f172a"
              fillOpacity="0.93"
            />
            <text
              x="10"
              y="19"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="11.5"
              fontWeight="700"
              fill="#ffffff"
            >
              {hoveredDatum.day}
            </text>
            <text
              x="10"
              y="37"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10.5"
              fill="#93c5fd"
            >
              Pasokan: {hoveredDatum.pasokan} kw
            </text>
            <text
              x="10"
              y="52"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10.5"
              fill="#fda4af"
            >
              Terjual: {hoveredDatum.terjual} kw
            </text>
          </g>
        )}
      </svg>

      {/* Accessible data summary table toggle hint (no stock leakage!) */}
      <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-slate-600 tabular-nums">
        {data.map((d) => (
          <span key={`sum-${d.day}`}>
            <strong className="text-slate-800">{d.day.slice(0, 3)}:</strong>{' '}
            <span className="text-blue-700">P={d.pasokan}</span>/
            <span className="text-rose-700">T={d.terjual}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
