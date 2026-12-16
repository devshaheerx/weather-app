# Weather App

A React app that shows the current weather, the next 24 hours, and a 3-day forecast for any city.

## Features

- **City search with suggestions**, with full keyboard support
- **24-hour temperature curve** with night hours and chance of rain
- **3-day forecast** with each day's temperature range
- **Use my location**, and a °C / °F switch
- **Remembers** your last city and unit
- **The sky changes** with the city's weather and time of day
- **Responsive and accessible:** works from 320px phones up, with screen-reader labels and reduced-motion support

## Tech stack

React, Vite, Tailwind CSS, [WeatherAPI](https://www.weatherapi.com/)

This is a frontend-only project: the browser calls WeatherAPI directly.

## Run it locally

```bash
git clone https://github.com/devshaheerx/weather-app.git
cd weather-app
npm install
cp .env.example .env
```

Get a free key from [weatherapi.com](https://www.weatherapi.com/) and add it to `.env`:

```
VITE_WEATHER_API_KEY=your_key_here
```

Then start the app:

```bash
npm run dev
```

Open http://localhost:5173.

## API key

`.env` keeps the key out of GitHub. It does not hide the key from visitors, because Vite puts `VITE_` variables into the browser code. This app uses a free key with no billing attached. A paid key should stay on a backend.

## Project structure

| Path | What it does |
|---|---|
| `src/App.jsx` | Holds the state and loads the forecast |
| `src/components/` | Search bar, current weather, hourly chart, daily forecast, icons |
| `src/lib/api.js` | Calls to WeatherAPI |
| `src/lib/weather.js` | Weather groups, units and time formatting |
| `src/lib/useLocalStorage.js` | Custom hook that remembers a value |
