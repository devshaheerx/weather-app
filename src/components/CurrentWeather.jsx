import WeatherIcon from "./WeatherIcon.jsx";
import { formatDay, formatTime, formatWind, toUnit } from "../lib/weather.js";

export default function CurrentWeather({ place, current, unit }) {
  // Skip the region when it only repeats the city name.
  const area = [place.region !== place.name && place.region, place.country].filter(Boolean).join(", ");
  const facts = [
    ["Local time", `${formatDay(current.time, "short")} ${formatTime(current.time)}`],
    ["Humidity", `${current.humidity}%`],
    ["Wind", formatWind(current.wind, unit)],
    ["Sunrise", current.sunrise.replace(/^0/, "")],
    ["Sunset", current.sunset.replace(/^0/, "")],
  ];

  return (
    <>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{place.name}</h1>
      <p className="mt-1 min-h-7 text-lg text-white/90">{area}</p>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <p className="text-[104px] font-medium leading-none tracking-tighter sm:text-[136px]">{toUnit(current.temp, unit)}°</p>
        <div>
          <WeatherIcon code={current.code} isDay={current.isDay} size={60} theme="sky" />
          <p className="mt-1 text-xl font-bold">{current.text}</p>
          <p className="text-white/90">Feels like {toUnit(current.feelsLike, unit)}°</p>
        </div>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:flex sm:gap-x-12">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[15px] text-white/85">{label}</dt>
            <dd className="mt-0.5 text-lg font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
