import React from "react";
import Clear from "./assets/Clear.mp4";
import Cloud from "./assets/Cloud.mp4";
import Fog from "./assets/Fog.mp4";
import Rain from "./assets/Rain.mp4";
import Snow from "./assets/Snow.mp4";
import Thunder from "./assets/Thunder.mp4";

const ShowData = ({ data }) => {
  if (!data) return null;

  const code = data.weather[0].id;

  const getVideo = () => {
    if (code >= 200 && code <= 232) return Thunder;
    if (code >= 300 && code <= 321) return Rain;
    if (code >= 500 && code <= 531) return Rain;
    if (code >= 600 && code <= 622) return Snow;
    if (code >= 700 && code <= 781) return Fog;
    if (code === 800) return Clear;
    if (code >= 801 && code <= 804) return Cloud;
    return Clear;
  };

  // Format date & time
  const now = new Date();
  const day = now.getDate();
  const month = now.toLocaleString("en-US", { month: "short" });
  const year = now.getFullYear();
  const time = now.toLocaleString("en-US", { hour: "numeric", minute: "numeric", hour12: true });

  return (
    <div className="weatherCard glass">
      <video key={code} autoPlay muted loop className="weatherVideo">
        <source src={getVideo()} type="video/mp4" />
      </video>

      <h2>{data.name}</h2>

      <p className="dateTime">
        {day}-{month}-{year} | {time}
      </p>

      <h3>{data.weather[0].main}</h3>
      <p>{data.weather[0].description}</p>
      <p>🌡 Temp: {data.main.temp}°C</p>
      <p>💧 Humidity: {data.main.humidity}%</p>
      <p>🌬 Wind: {data.wind.speed} m/s</p>
    </div>
  );
};

export default ShowData;
