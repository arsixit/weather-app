/* ==========================================================================
   Weather App — main logic
   - Fetches current weather from OpenWeatherMap
   - Updates the UI and theme based on weather conditions
   ========================================================================== */

// ---------- Configuration ----------
// `CONFIG` is defined in config.js (which is git-ignored).
// See config.example.js for the expected shape.
const API_KEY = (typeof CONFIG !== "undefined" && CONFIG.OPENWEATHER_API_KEY) || "";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

// ---------- DOM references ----------
const form        = document.getElementById("searchForm");
const input       = document.getElementById("cityInput");
const statusEl    = document.getElementById("status");
const card        = document.getElementById("weatherCard");
const cityName    = document.getElementById("cityName");
const countryName = document.getElementById("countryName");
const tempEl      = document.getElementById("temp");
const feelsEl     = document.getElementById("feels");
const humidityEl  = document.getElementById("humidity");
const windEl      = document.getElementById("wind");
const conditionEl = document.getElementById("condition");
const iconEl      = document.getElementById("weatherIcon");

// ---------- Event listeners ----------
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = input.value.trim();
  if (city) getWeather(city);
});

// ---------- API call ----------
async function getWeather(city) {
  if (!API_KEY) {
    showError("API key is missing. Copy config.example.js to config.js and add your key.");
    return;
  }

  setLoading(true, `Fetching weather for ${city}`);

  try {
    const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) {
      // OpenWeatherMap returns 404 for unknown cities, 401 for bad keys, etc.
      if (response.status === 404) throw new Error(`City "${city}" not found.`);
      if (response.status === 401) throw new Error("Invalid API key.");
      throw new Error(`Request failed (${response.status}).`);
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    showError(error.message);
  } finally {
    setLoading(false);
  }
}

// ---------- UI updates ----------
function displayWeather(data) {
  // Defensive: API shape sometimes varies on edge cases
  const condition = data.weather?.[0] ?? {};
  const main      = data.main ?? {};
  const wind      = data.wind ?? {};

  cityName.textContent    = data.name || "—";
  countryName.textContent = data.sys?.country || "";
  tempEl.textContent      = Math.round(main.temp);
  feelsEl.textContent     = Math.round(main.feels_like);
  humidityEl.textContent  = main.humidity ?? "—";
  windEl.textContent      = wind.speed ?? "—";
  conditionEl.textContent = condition.description || "";

  if (condition.icon) {
    iconEl.src = `https://openweathermap.org/img/wn/${condition.icon}@4x.png`;
    iconEl.alt = condition.description || "weather icon";
  }

  // Theme by condition (e.g., "Clear", "Rain", "Snow")
  const key = (condition.main || "default").toLowerCase();
  document.body.dataset.condition = key;

  card.hidden = false;
  statusEl.textContent = "";
}

function setLoading(isLoading, message = "") {
  document.body.classList.toggle("is-loading", isLoading);
  statusEl.textContent = isLoading ? message : "";
}

function showError(message) {
  card.hidden = true;
  statusEl.textContent = message;
  document.body.dataset.condition = "default";
}

// ---------- Initial state ----------
statusEl.textContent = "Search any city to see the weather.";
