# Weather App

A responsive React app that shows the current weather, the next 24 hours, and a 3-day forecast for any city. The background sky changes with the city's real weather and time of day.

**[Live demo](https://weather-app-three-gamma-32.vercel.app/)**

## Features

- **City search with suggestions:** matching cities appear as you type, with full keyboard support
- **Current weather:** temperature, "feels like", humidity, wind, local time, sunrise and sunset
- **24-hour chart:** a smooth temperature curve with night hours and the chance of rain or snow
- **3-day forecast:** temperature ranges on one shared scale, so the days are easy to compare
- **Use my location:** shows the weather where you are, and only asks for permission when you click
- **°C / °F switch:** also changes wind speed between km/h and mph, and remembers your choice
- **Clear error messages:** separate messages for an unknown city, a connection problem, and a missing or rejected API key
- **Responsive and accessible:** works from 320px wide, with screen-reader labels, visible keyboard focus, and reduced-motion support

## Tech stack

| Technology | Used for |
|---|---|
| [React 19](https://react.dev/) | Components, state and effects |
| [Vite](https://vite.dev/) | Development server and production build |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling and responsive layout |
| [WeatherAPI](https://www.weatherapi.com/) | Weather data and city search |
| SVG | Chart and weather icons, drawn without a library |

## Getting started

You need [Node.js](https://nodejs.org/) 20.19 or newer (or 22.12 or newer) and a free [WeatherAPI](https://www.weatherapi.com/) key.

1. Clone the repository and install the packages:

   ```bash
   git clone https://github.com/devshaheerx/weather-app.git
   cd weather-app
   npm install
   ```

2. Create your `.env` file:

   ```bash
   cp .env.example .env
   ```

3. Add your key to `.env`:

   ```
   VITE_WEATHER_API_KEY=your_key_here
   ```

4. Start the app and open http://localhost:5173:

   ```bash
   npm run dev
   ```

If you change `.env` while the app is running, restart it. Vite only reads the file when it starts.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the app into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Project structure

```
weather-app/
├── public/                    # Sky video, font and favicon
├── src/
│   ├── components/
│   │   ├── CurrentWeather.jsx # City, temperature and today's details
│   │   ├── DailyForecast.jsx  # 3-day forecast
│   │   ├── HourlyChart.jsx    # 24-hour SVG chart
│   │   ├── SearchBar.jsx      # Search box and suggestions
│   │   ├── UnitToggle.jsx     # °C / °F switch
│   │   └── WeatherIcon.jsx    # SVG weather icons
│   ├── lib/
│   │   ├── api.js             # Requests to WeatherAPI
│   │   ├── useLocalStorage.js # Custom hook that remembers a value
│   │   └── weather.js         # Weather groups, units and time formatting
│   ├── App.jsx                # Main state and data loading
│   ├── index.css              # Tailwind theme and custom styles
│   └── main.jsx               # Entry point
├── .env.example
└── package.json
```

## How it works

1. The search box waits until you pause typing for 300 ms, then asks WeatherAPI for matching cities. This keeps the number of requests low.
2. Choosing a city updates the `place` state in `App.jsx`.
3. A `useEffect` loads the forecast for that place. If you pick another city before it finishes, the old request is cancelled, so a slow response can't replace a newer one.
4. `api.js` turns the response into a small object with only the fields the components need.

## About the API key

`.env` keeps the key out of this repository, but it doesn't hide it from visitors. This is a frontend-only project, and Vite puts every `VITE_` variable the code uses into the browser bundle. That is acceptable here because the key is free. A paid key should stay on a backend.

## Deployment

The app can be deployed on any static host. On [Vercel](https://vercel.com/):

1. Import the repository. Vercel detects Vite automatically.
2. Add an environment variable named `VITE_WEATHER_API_KEY` with your key.
3. Deploy.

## Author

**Syed Shaheer Ahmed**

- Portfolio: [shaheer-portfolio-sage.vercel.app](https://shaheer-portfolio-sage.vercel.app)
- GitHub: [@devshaheerx](https://github.com/devshaheerx)
- LinkedIn: [syedshaheerahmeddev](https://linkedin.com/in/syedshaheerahmeddev)
