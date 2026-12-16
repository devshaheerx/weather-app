// Vite reads this from the .env file. Only variables that start with VITE_ reach the app.
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.weatherapi.com/v1";

// An error with a message that is safe to show on the page.
export class WeatherError extends Error {}

async function getJson(path, params, signal) {
  if (!API_KEY) throw new WeatherError("The API key is missing. Add VITE_WEATHER_API_KEY and restart the app.");

  const res = await fetch(`${BASE_URL}/${path}?${new URLSearchParams({ key: API_KEY, ...params })}`, { signal });
  if (res.status === 401 || res.status === 403) {
    throw new WeatherError("WeatherAPI didn't accept the API key. Check VITE_WEATHER_API_KEY and your account limit.");
  }
  if (!res.ok) throw new WeatherError("The weather service returned an error. Try again in a moment.");
  return res.json();
}

// Turns a city name into a list of matching places.
export async function searchCities(name, signal) {
  const results = await getJson("search.json", { q: name }, signal);
  return results.slice(0, 5).map((r) => ({
    id: r.id,
    name: r.name,
    region: r.region,
    country: r.country,
    latitude: r.lat,
    longitude: r.lon,
  }));
}

// Gets the forecast for one place, in the shape the components use.
export async function getForecast({ latitude, longitude }, signal) {
  const { location, current, forecast } = await getJson(
    "forecast.json",
    { q: `${latitude},${longitude}`, days: 3, aqi: "no", alerts: "no" },
    signal
  );
  const days = forecast.forecastday;

  return {
    location: { name: location.name, region: location.region, country: location.country },
    current: {
      time: location.localtime,
      temp: current.temp_c,
      feelsLike: current.feelslike_c,
      humidity: current.humidity,
      wind: current.wind_kph,
      code: current.condition.code,
      text: current.condition.text,
      isDay: current.is_day === 1,
      sunrise: days[0].astro.sunrise,
      sunset: days[0].astro.sunset,
    },
    // The API sends every hour of each day, so keep 24 starting from the current hour.
    hours: days
      .flatMap((day) => day.hour)
      .filter((h) => h.time_epoch > location.localtime_epoch - 3600)
      .slice(0, 24)
      .map((h) => ({
        time: h.time,
        temp: h.temp_c,
        code: h.condition.code,
        isDay: h.is_day === 1,
        rain: Math.max(h.chance_of_rain, h.chance_of_snow),
      })),
    days: days.map(({ date, day }) => ({
      date,
      max: day.maxtemp_c,
      min: day.mintemp_c,
      code: day.condition.code,
      text: day.condition.text,
      rain: Math.max(day.daily_chance_of_rain, day.daily_chance_of_snow),
    })),
  };
}
