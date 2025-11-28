import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from './assets/components/NavBar.jsx';
import WeatherDetails from './assets/components/WeatherDetails.jsx';
import WeatherForm from './assets/components/WeatherForm.jsx';
import { useState } from 'react';

function App() {

  const [city, setCity] = useState('');


  const handleCitySubmit = (cityName) => {
    setCity(cityName);
  };

  return (
    <>
      <NavBar />
      <WeatherForm onSubmit={handleCitySubmit} />
      {city && <WeatherDetails city={city} />}
    </>
  );
}

export default App;
