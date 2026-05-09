# Weather — A Quiet Forecast

A minimal, editorial-style weather app built with vanilla **HTML, CSS, and JavaScript**. No framework, no build step. The background and palette shift with the weather condition.

![Vanilla JS](https://img.shields.io/badge/Vanilla%20JS-F7DF1E?logo=javascript&logoColor=000)
![No Build](https://img.shields.io/badge/No%20Build%20Step-000?logoColor=fff)

## Features

- Search current weather for any city worldwide
- Atmospheric background that reacts to the weather (clear, clouds, rain, snow, thunderstorm, mist…)
- Glassmorphism card with editorial typography (Fraunces + DM Sans)
- Friendly error messages for unknown cities or bad API keys
- Fully responsive (works down to small mobile screens)
- Zero dependencies — open `index.html` and it runs

## Tech Stack

- HTML5
- CSS3 (custom properties, `backdrop-filter`, CSS animations)
- Vanilla JavaScript (`async`/`await`, Fetch API)
- [OpenWeatherMap API](https://openweathermap.org/api) (free tier)

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/<your-username>/weather-app.git
cd weather-app
```

### 2. Get a free API key

1. Sign up at [openweathermap.org](https://home.openweathermap.org/users/sign_up)
2. Go to the **API keys** tab and copy your key
3. New keys can take a few minutes to activate

### 3. Add your key

Copy the example config and paste your key in:

```bash
cp config.example.js config.js
```

Open `config.js` and replace `YOUR_API_KEY_HERE` with your real key.

> **`config.js` is git-ignored** so your key won't be pushed to GitHub.

### 4. Run it

Just open `index.html` in your browser. That's it.

For a nicer dev experience (live reload), you can use any static server:

```bash
# with Python
python3 -m http.server 8000

# or with Node's `serve`
npx serve
```

Then visit `http://localhost:8000`.

## Project Structure

```
weather-app/
├── index.html          # Markup
├── style.css           # Styles + weather-reactive theming
├── script.js           # Fetch + DOM logic
├── config.example.js   # Template for your API key
├── .gitignore          # Keeps config.js out of git
└── README.md
```

## How it Works

1. User types a city and submits the form
2. `getWeather(city)` calls `api.openweathermap.org/data/2.5/weather`
3. The response is rendered into the card; `body[data-condition]` is set to the condition name (e.g., `clear`, `rain`)
4. CSS variables scoped to that attribute swap the entire palette in one transition

## Possible Improvements

- 5-day forecast (`/forecast` endpoint)
- Geolocation: detect user's city on load
- Recent searches (localStorage)
- Toggle between °C and °F
- Multilingual UI (currently English)

## License

MIT
