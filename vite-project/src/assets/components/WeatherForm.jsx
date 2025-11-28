import React, { useState } from "react";

const WeatherForm = ({ onSubmit }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city) {
      onSubmit(city); 
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Inserisci una città"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button type="submit">Cerca</button>
    </form>
  );
};

export default WeatherForm;
