import WeatherIcon from "./WeatherIcon.jsx";
import { formatHour, toUnit } from "../lib/weather.js";

const STEP = 40; // width of one hour
const HEIGHT = 236;
const BASE = 206; // where the rain bars stand
const LINE_TOP = 74;
const LINE_BOTTOM = 150;

// A smooth line through every point: each point's neighbours set its slope (Catmull-Rom spline).
function smoothPath(points) {
  return points.reduce((path, [x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = points[i - 1];
    const before = points[i - 2] ?? points[i - 1];
    const after = points[i + 1] ?? points[i];
    return `${path} C${px + (x - before[0]) / 6},${py + (y - before[1]) / 6} ${x - (after[0] - px) / 6},${y - (after[1] - py) / 6} ${x},${y}`;
  }, "");
}

export default function HourlyChart({ hours, unit }) {
  const width = STEP * hours.length;
  const temps = hours.map((h) => h.temp);
  const low = Math.min(...temps);
  const high = Math.max(...temps);
  const range = high - low || 1;
  const points = temps.map((t, i) => [STEP * (i + 0.5), LINE_BOTTOM - ((t - low) / range) * (LINE_BOTTOM - LINE_TOP)]);
  const hasRain = hours.some((h) => h.rain >= 20);

  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="text-2xl font-extrabold tracking-tight">Next 24 hours</h2>
        <p className="flex flex-wrap gap-x-5 text-sm font-medium text-slate">
          <span className="flex items-center gap-2"><span className="h-3 w-3 bg-[#dbe3ee]" />Night</span>
          {hasRain && <span className="flex items-center gap-2"><span className="h-3 w-3 bg-rain" />Chance of rain or snow</span>}
        </p>
      </div>

      <div tabIndex={0} role="region" aria-label="Hourly forecast, scrollable" className="-mx-5 mt-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <svg
          width={width}
          height={HEIGHT}
          fill="none"
          role="img"
          aria-label={`Temperature over the next 24 hours, from a low of ${toUnit(low, unit)}° to a high of ${toUnit(high, unit)}°`}
        >
          {hours.map((h, i) => !h.isDay && <rect key={h.time} x={STEP * i - 0.5} width={STEP + 1} height={BASE} fill="#dbe3ee" />)}
          {hours.map((h, i) => {
            const bar = h.rain * 0.36;
            return h.rain >= 20 && <rect key={h.time} x={points[i][0] - 7} y={BASE - bar} width="14" height={bar} fill="#2f74d0" />;
          })}
          <path d={`M0 ${BASE}H${width}`} stroke="#d5dde8" />
          <path className="curve-line" pathLength="1" d={smoothPath(points)} stroke="#14213d" strokeWidth="2.5" strokeLinecap="round" />

          {hours.map((h, i) => {
            if (i % 2) return null; // label every second hour so the text has room
            const [x, y] = points[i];
            return (
              <g key={h.time} textAnchor="middle">
                <WeatherIcon code={h.code} isDay={h.isDay} x={x - 12} y={8} />
                <circle cx={x} cy={y} r="4" fill="#14213d" />
                <text x={x} y={y - 13} fontSize="15" fontWeight="700" fill="#14213d">{toUnit(h.temp, unit)}°</text>
                <text x={x} y={HEIGHT - 8} fontSize="13" fontWeight="600" fill="#53607a">{formatHour(h.time)}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
