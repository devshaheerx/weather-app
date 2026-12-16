import { useEffect, useRef, useState } from "react";
import CurrentWeather from "./components/CurrentWeather.jsx";
import DailyForecast from "./components/DailyForecast.jsx";
import HourlyChart from "./components/HourlyChart.jsx";
import SearchBar from "./components/SearchBar.jsx";
import UnitToggle from "./components/UnitToggle.jsx";
import { getForecast, searchCities, WeatherError } from "./lib/api.js";
import { useLocalStorage } from "./lib/useLocalStorage.js";
import { getSky, toUnit } from "./lib/weather.js";

const KARACHI = {
  name: "Karachi",
  region: "Sindh",
  country: "Pakistan",
  latitude: 24.8608,
  longitude: 67.0104,
};
const errorMessage = (error) =>
  error instanceof WeatherError
    ? error.message
    : "Couldn't load the weather. Check your connection and try again.";

export default function App() {
  const [place, setPlace] = useState(KARACHI); // the app always opens on Karachi
  const [unit, setUnit] = useLocalStorage("unit", "c");
  const [weather, setWeather] = useState(null); // the last forecast that loaded: { place, current, hours, days }
  const [message, setMessage] = useState("Loading the weather…");
  const video = useRef(null);

  // Load the forecast whenever the place changes.
  useEffect(() => {
    const controller = new AbortController();
    getForecast(place, controller.signal)
      .then(({ location, ...forecast }) => {
        // "Use my location" only knows coordinates, so take the place name from the API.
        setWeather({ place: place.name ? place : location, ...forecast });
        setMessage("");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setMessage(errorMessage(error));
      });
    return () => controller.abort();
  }, [place]);

  // People who prefer reduced motion see a still sky.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      video.current.play().catch(() => {});
  }, []);

  useEffect(() => {
    if (weather)
      document.title = `${toUnit(weather.current.temp, unit)}° ${weather.place.name} | Weather App`;
  }, [weather, unit]);

  function showPlace(next) {
    setMessage("Loading the weather…");
    setPlace({ ...next });
  }

  // Runs when someone types a name and presses Enter without picking a suggestion.
  async function searchByName(name) {
    setMessage("Searching…");
    try {
      const [first] = await searchCities(name);
      if (first) showPlace(first);
      else
        setMessage(
          `No city found for "${name}". Check the spelling and use only the city name.`,
        );
    } catch (error) {
      setMessage(errorMessage(error));
    }
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setMessage(
        "This browser can't share your location. Search for your city instead.",
      );
      return;
    }
    setMessage("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        showPlace({
          latitude: Number(coords.latitude.toFixed(2)),
          longitude: Number(coords.longitude.toFixed(2)),
        }),
      () =>
        setMessage(
          "Couldn't get your location. Allow it in your browser, or search for your city.",
        ),
      { timeout: 10000 },
    );
  }

  const sky = weather
    ? getSky(weather.current.code, weather.current.isDay)
    : "clear";

  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex-1">
        <section className="sky relative isolate text-white" data-sky={sky}>
          <div
            className="absolute inset-0 -z-10 overflow-hidden"
            aria-hidden="true"
          >
            <video
              ref={video}
              className="h-full w-full object-cover"
              src="/sky.mp4"
              poster="/sky.jpg"
              muted
              loop
              playsInline
              preload="none"
            />
            <div className="sky-tint absolute inset-0" />
          </div>

          <div className="mx-auto max-w-5xl px-5 pb-12 pt-5 sm:px-8 sm:pb-16 sm:pt-8">
            <div className="flex flex-wrap items-center gap-3">
              <SearchBar onSelect={showPlace} onSearch={searchByName} />
              <button
                type="button"
                onClick={useMyLocation}
                className="h-12 rounded-lg px-4 text-[15px] font-semibold ring-1 ring-inset ring-white/50 hover:bg-white/15"
              >
                Use my location
              </button>
              <UnitToggle unit={unit} onChange={setUnit} />
            </div>

            <p role="status" className="mt-4 min-h-6 font-semibold">
              {message}
            </p>
            <div className="min-h-[340px] sm:min-h-[300px]">
              {weather && (
                <CurrentWeather
                  place={weather.place}
                  current={weather.current}
                  unit={unit}
                />
              )}
            </div>
          </div>
        </section>

        {weather && (
          <div className="mx-auto max-w-5xl space-y-12 px-5 py-10 sm:px-8 sm:py-12">
            <HourlyChart hours={weather.hours} unit={unit} />
            <DailyForecast days={weather.days} unit={unit} />
          </div>
        )}
      </main>

      <footer className="mx-auto w-full max-w-5xl px-5 pb-8 text-sm text-slate sm:px-8">
        Weather data by{" "}
        <a
          className="font-semibold underline underline-offset-2"
          href="https://www.weatherapi.com/"
          target="_blank"
          rel="noreferrer"
        >
          WeatherAPI.com
        </a>
        . Built by{" "}
        <a
          className="font-semibold underline underline-offset-2"
          href="https://shaheer-portfolio-sage.vercel.app"
          target="_blank"
          rel="noreferrer"
        >
          Syed Shaheer Ahmed
        </a>
        .
      </footer>
    </div>
  );
}
