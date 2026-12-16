import WeatherIcon from "./WeatherIcon.jsx";
import { formatDay, getGroup, toUnit } from "../lib/weather.js";

export default function DailyForecast({ days, unit }) {
  // Every bar shares one scale, so the days can be compared at a glance.
  const low = Math.min(...days.map((d) => d.min));
  const high = Math.max(...days.map((d) => d.max));
  const range = high - low || 1;

  return (
    <section>
      <h2 className="text-2xl font-extrabold tracking-tight">Next {days.length} days</h2>
      <ul className="mt-2 divide-y divide-line">
        {days.map((d, i) => (
          <li key={d.date} className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 py-4 sm:grid-cols-[130px_1fr_300px]">
            <p className="text-lg font-bold">{i === 0 ? "Today" : formatDay(d.date)}</p>
            <p className="flex items-center gap-3 justify-self-end text-right text-slate sm:justify-self-start sm:text-left">
              <span className="shrink-0"><WeatherIcon code={d.code} size={30} /></span>
              <span>
                {d.text.trim()}
                {d.rain >= 20 && `, ${d.rain}% chance of ${getGroup(d.code) === "snow" ? "snow" : "rain"}`}
              </span>
            </p>
            <div className="col-span-2 flex items-center gap-3 font-bold sm:col-span-1">
              <span className="w-9 text-right text-slate"><span className="sr-only">Low </span>{toUnit(d.min, unit)}°</span>
              <span className="relative h-2 flex-1 rounded-full bg-line" aria-hidden="true">
                <span
                  className="absolute inset-y-0 rounded-full bg-sun"
                  style={{ left: `${((d.min - low) / range) * 100}%`, right: `${((high - d.max) / range) * 100}%` }}
                />
              </span>
              <span className="w-9"><span className="sr-only">High </span>{toUnit(d.max, unit)}°</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
