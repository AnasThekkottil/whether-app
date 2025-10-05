import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const API_KEY = "6794c29c6ca4db1c535dc1bfe9f8ddd8"; // 🔑 Replace with your key

  // Fetch weather
  const getWeather = async () => {
    try {
      setError(null); // reset error
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  return (
  <div className="app-container">
    <h1>🌤 Weather App</h1>
    <input
      type="text"
      value={city}
      onChange={(e) => setCity(e.target.value)}
      placeholder="Enter city"
    />
    <button onClick={getWeather}>Get Weather</button>

    {error && <p style={{ color: "red" }}>{error}</p>}

    {weather && (
      <div className="weather-box">
        <h2>{weather.name}, {weather.sys.country}</h2>
        <p>🌡 Temperature: {weather.main.temp} °C</p>
        <p>☁ Condition: {weather.weather[0].description}</p>
        <p>💨 Wind Speed: {weather.wind.speed} m/s</p>
      </div>
    )}
  </div>
);

}

export default App;
