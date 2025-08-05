import { useState, useEffect } from "react";
import WeatherResult from "./WeatherResult";

const WeatherSearch = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);
  const [isCelsius, setIsCelsius] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = isDarkMode ? "dark-mode" : "light-mode";
  }, [isDarkMode]);

  const API_KEY = "65b8b720d2104a2595d64911250408";

  const handleSearch = async () => {
    if (city.trim() === "") {
      setWeatherData(null);
      setError("Please enter a city name");
      return;
    }

    setWeatherData(null);
    setError(null);

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
      );

      const data = await response.json();

      if (data.error) {
        setError(data.error.message);
        setWeatherData(null);
      } else {
        setWeatherData(data);
        setError(null);
        setCity("");
      }
    } catch (err) {
      setError("Something went wrong!");
      setWeatherData(null);
    }
  };

  return (
    <div className="app-container">
      {/* Header */}
      <div className="header">
        <h1>Weather Dashboard</h1>
        <div className="toggle-buttons">
          <button onClick={() => setIsCelsius(!isCelsius)}>
            {isCelsius ? "°F" : "°C"}
          </button>
          <button onClick={() => setIsDarkMode(!isDarkMode)}>
            {isDarkMode ? "Light" : "Dark"}
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="search-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={handleSearch}>Search</button>
        </div>
      </div>

      {/* Error / Result */}
      {error && <p style={{ textAlign: "center" }}>{error}</p>}
      {weatherData && <WeatherResult weather={weatherData} isCelsius={isCelsius} />}
    </div>
  );
};

export default WeatherSearch;
