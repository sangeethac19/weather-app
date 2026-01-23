import React from "react";

const Forecast = ({ list }) => {
  if (!list) return null;

  const daily = list.filter((_, i) => i % 8 === 0);

  return (
    <div className="forecastRow">
      {daily.map((day, i) => (
        <div className="forecastCard glass" key={i}>
          <h4>o
            {new Date(day.dt * 1000).toLocaleDateString("en-US", {
              weekday: "short",
            })}
          </h4>

          <img
            src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
            alt=""
          />

          <p>{Math.round(day.main.temp)}°C</p>
          <small>{day.weather[0].main}</small>
        </div>
      ))}
    </div>
  );
};

export default Forecast;
