

import { Container, Typography } from "@mui/material";
import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import SearchForm from "./components/SearchForm";
import { getWeather } from "./services/weather";


export default function App() {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({
    error: false,
    message: "",
  });
  const [weather, setWeather] = useState({
    city: "",
    country: "",
    temperature: 0,
    humidity: 0,
    wind: 0,
    code: null,
  });

  const onSubmit = async (e) => {
    e.preventDefault(); 
    setError({ error: false, message: "" });
    setLoading(true);

    try {
      if (!city.trim()) throw { message: "City is required" };

      const result = await getWeather(city);

setWeather({
  city: result.city,
  country: result.country,
  temperature: result.temperature,  
  humidity: result.humidity,
  wind: result.wind,
  code: result.code,
});
    } catch (error) {
      setError({ error: true, message: error.message || "Something went wrong" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      maxWidth="xs"
      sx={{ mt: {xs: 22, sm: 6}, pt: 3, pb:2, width: { xs: 0.9, sm: 1}}}
      style={{
        borderRadius: "10px",
        backgroundColor: "rgba(255, 255, 255, 0.015)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      }}
    >
      <Typography variant="h3" component="h1" align="center" gutterBottom>
        Weather App
      </Typography>
      <SearchForm 
        city={city}
        setCity={setCity}
        onSubmit={onSubmit}
        loading={loading}
        error={error}
      />

      {weather.city && <WeatherCard weather={weather}/>}

      <Typography textAlign="center" sx={{ mt: 2, fontSize: 10 }}>
        Powered by{" "}
        <a href="https://open-meteo.com/" title="Open-Meteo">Open-Meteo.com</a>
      </Typography>
    </Container>
  );
}


