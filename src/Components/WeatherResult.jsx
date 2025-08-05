import React from "react";

const WeatherResult = ({ weather, isCelsius }) => {
  const temperature = isCelsius
    ? Math.round(weather.current.temp_c)
    : Math.round((weather.current.temp_c * 9) / 5 + 32);

  const feelsLike = isCelsius
    ? Math.round(weather.current.feelslike_c)
    : Math.round((weather.current.feelslike_c * 9) / 5 + 32);

  return (
    <div className="weather-result">
      <img
        src={weather.current.condition.icon}
        alt={weather.current.condition.text}
        className="weather-icon"
      />
      <h2>
        {weather.location.name}, {weather.location.country}
      </h2>
      <p className="temp">
        {temperature}°{isCelsius ? "C" : "F"}
      </p>
      <p className="desc">{weather.current.condition.text}</p>

      <div className="extra-info">
        <p>Humidity: {weather.current.humidity}%</p>
        <p>Wind: {weather.current.wind_kph} km/h</p>
        <p>
          Feels like: {feelsLike}°{isCelsius ? "C" : "F"}
        </p>
        <p>Updated: {weather.current.last_updated}</p>
      </div>
    </div>
  );
};

export default WeatherResult;
