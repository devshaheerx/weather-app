// WeatherAPI sends a number for each condition. This sorts them into groups, which pick the icon and sky colour.
const GROUPS = {
  clear: [1000],
  partly: [1003],
  cloud: [1006, 1009],
  fog: [1030, 1135, 1147],
  storm: [1087, 1273, 1276, 1279, 1282],
  snow: [1066, 1114, 1117, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1255, 1258, 1261, 1264],
};

// Every other code is some kind of rain, drizzle or sleet.
export const getGroup = (code) => Object.keys(GROUPS).find((name) => GROUPS[name].includes(code)) ?? "rain";

const SKIES = { clear: "clear", partly: "clear", cloud: "cloud", fog: "cloud", rain: "rain", storm: "rain", snow: "snow" };
export const getSky = (code, isDay) => (isDay ? SKIES[getGroup(code)] : "night");

/* Formatting. The API sends Celsius, km/h and local times such as "2026-12-16 21:00". */

export function toUnit(celsius, unit) {
  return Math.round(unit === "f" ? celsius * 1.8 + 32 : celsius) + 0; // + 0 turns -0 into 0
}

export function formatWind(kph, unit) {
  return unit === "f" ? `${Math.round(kph * 0.6214)} mph` : `${Math.round(kph)} km/h`;
}

export function formatTime(iso) {
  const [h, m] = iso.slice(11).split(":");
  return `${h % 12 || 12}:${m} ${h < 12 ? "AM" : "PM"}`;
}

export function formatHour(iso) {
  const h = Number(iso.slice(11, 13));
  return `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
}

export function formatDay(iso, weekday = "long") {
  return new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString("en", { weekday, timeZone: "UTC" });
}
