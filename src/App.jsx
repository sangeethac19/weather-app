import React, { useState } from "react";
import ShowData from "./ShowData";
import Forecast from "./Forecast";
import "./index.css"

const App = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);

  const apiKey = "3eff0c6a2845bb409f08fdffd00c66ff";

  // FETCH WEATHER BY CITY
  const fetchWeather = async () => {
    if (!city.trim()) return alert("Please enter a city name");

    setLoading(true);

    try {
      const weather = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const finalData = await weather.json();

      if (finalData.cod === "404") {
        alert("City not found!");
        setLoading(false);
        return;
      }
      setWeatherData(finalData);

      const forecastData = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
      );
      const finalForecast = await forecastData.json();
      setForecast(finalForecast.list);

    } catch (err) {
      alert("Network error!");
    }

    setLoading(false);
  };

  // FETCH WEATHER BY LIVE LOCATION
  const fetchLocationWeather = () => {
    if (!navigator.geolocation) {
      alert("Your device does not support location.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          const weather = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
          );
          const finalData = await weather.json();
          setWeatherData(finalData);

          const forecastData = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
          );
          const finalForecast = await forecastData.json();
          setForecast(finalForecast.list);

        } catch (err) {
          alert("Error fetching location weather.");
        }

        setLoading(false);
      },

      () => {
        alert("Location permission denied.");
        setLoading(false);
      }
    );
  };

  return (
    <div className="mainContainer">

      <div className="searchBox glass">
        <h1>Weather App</h1>

        {/* Search by city */}





        <form onSubmit={(e) => { e.preventDefault(); fetchWeather(); }}>
          <input
            type="text"
            placeholder="Enter City Name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {/* Use My Location */}
        <button className="locationBtn" onClick={fetchLocationWeather}>
          📍 Use My Location
        </button>

        {loading && <div className="loader"></div>}

        <ShowData data={weatherData} />
        <Forecast list={forecast} />
      </div>
    </div>
  );
};

export default App;

