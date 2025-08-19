import { useEffect, useState } from "react";
import axios from "axios";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import WeatherParticles from "./components/WeatherParticles";
import "./App.css";

const App = () => {
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  const [location, setLocation] = useState("Kansas City");
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const fetchWeather = async (loc) => {
    try {
      const res = await axios.get(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${loc}&days=3`
      );
      setWeatherData(res.data.current);
      setForecastData(res.data.forecast.forecastday);
      setError(null);
    } catch {
      setWeatherData(null);
      setForecastData(null);
      setError("Could not get weather for that location.");
    }
  };

  useEffect(() => {
    fetchWeather(location);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather(location);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}> {/* << Dark Mode Wrapper */}
      {weatherData && <WeatherParticles condition={weatherData.condition.text}/>}

      <div className="container"> {/* Optional inner container for layout */}
        <button onClick={toggleDarkMode} className="toggle-btn">
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        <h1>🌤 Weather App</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={location}
            placeholder="Enter a city, zip, or landmark"
            onChange={(e) => setLocation(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {error && <p className="error">{error}</p>}

        {weatherData && <WeatherCard weather={weatherData} />}
        {forecastData && <ForecastCard daily={forecastData} />}
      </div>
    </div>
  );
};

export default App;
