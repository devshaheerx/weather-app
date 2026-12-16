import { getGroup } from "../lib/weather.js";

const THEMES = {
  sky: { cloud: "#fff", moon: "#fff", rain: "#bcd9ff" },
  ground: { cloud: "#8c9bb3", moon: "#53607a", rain: "#2f74d0" },
};
const SUN = "#ffb627";
const MOON = "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z";
const BIG_CLOUD = "M7 19h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 12.1 3.5 3.5 0 0 0 7 19z";
const SMALL_CLOUD = "M7.5 16h9a3.6 3.6 0 0 0 .4-7.17A5.4 5.4 0 0 0 6.6 9.8 3.1 3.1 0 0 0 7.5 16z";

// Drawn as SVG so there is no icon library to load. x and y place it inside the chart's SVG.
export default function WeatherIcon({ code, isDay = true, size = 24, theme = "ground", x, y }) {
  const color = THEMES[theme];
  const group = getGroup(code);
  const line = { strokeWidth: 1.8, strokeLinecap: "round" };

  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {group === "clear" && isDay && (
        <>
          <circle cx="12" cy="12" r="5" fill={SUN} />
          <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke={SUN} {...line} />
        </>
      )}
      {group === "clear" && !isDay && <path d={MOON} fill={color.moon} />}
      {group === "partly" && isDay && <circle cx="16" cy="8" r="4.5" fill={SUN} />}
      {group === "partly" && !isDay && <path d={MOON} fill={color.moon} transform="translate(9 0) scale(.6)" />}
      {(group === "partly" || group === "cloud") && <path d={BIG_CLOUD} fill={color.cloud} />}
      {["fog", "rain", "snow", "storm"].includes(group) && <path d={SMALL_CLOUD} fill={color.cloud} />}
      {group === "fog" && <path d="M5 19h14M8 22h8" stroke={color.cloud} {...line} />}
      {group === "rain" && <path d="M8.5 18.5l-1 2.5M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5" stroke={color.rain} {...line} />}
      {group === "storm" && <path d="M13 14l-3.5 4.5h3L11 22.5l4.5-5h-3L14.5 14z" fill={SUN} />}
      {group === "snow" && (
        <g fill={color.rain}>
          <circle cx="8" cy="19" r="1.2" />
          <circle cx="12" cy="21" r="1.2" />
          <circle cx="16" cy="19" r="1.2" />
        </g>
      )}
    </svg>
  );
}
