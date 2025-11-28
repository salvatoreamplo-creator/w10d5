import React, { useState, useEffect } from "react";

const WeatherDetails = ({ city }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);

  
  const fetchWeather = async () => {
    try {
    
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`
      );

      
      if (!response.ok) {
        throw new Error("Città non trovata.");
      }

      
      const data = await response.json();
      setWeatherData(data); 
      setError(null); 
    } catch (error) {
      setError(error.message);
    }
  };

  
  useEffect(() => {
    if (city) {
      fetchWeather();
    }
  }, [city]);

  if (error) {
    return <p>{error}</p>;
  }

  if (!weatherData) {
    return <p>Caricamento...</p>;
  }

  return (
    <div>
      <h2>{weatherData.name}</h2>
      <p>{weatherData.weather[0].description}</p>
      <p>Temperatura: {weatherData.main.temp}°C</p>
      <p>Umidità: {weatherData.main.humidity}%</p>
      <p>Vento: {weatherData.wind.speed} m/s</p>
    </div>
  );
};

export default WeatherDetails;
