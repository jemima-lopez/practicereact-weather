
import { LoadingButton } from "@mui/lab";
import { Box, Container, TextField, Typography } from "@mui/material";
import { useState } from "react";

const weatherText = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Dense drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  80: "Rain showers",
  81: "Rain showers",
  82: "Violent rain showers",
  95: "Tunderstorm",
};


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
      sx={{ mt: 8, pt: 3, pb:2, width: { xs: 0.9, sm: 1}}}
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
      <Box
        sx={{ display: "grid", gap: 2 }}
        component="form"
        autoComplete="off"
        onSubmit={onSubmit}
      >
        <TextField
          id="city"
          label="City"
          variant="outlined"
          size="small"
          required
          fullWidth
          value={city}
          onChange={(e) => setCity(e.target.value)}
          error={error.error}
          helperText={error.message}
        />
        <LoadingButton
          type="submit"
          variant="contained"
          loading={loading}
          loadingIndicator="loading..."
        >
          Search
        </LoadingButton>
      </Box>

      {weather.city && (
        <Box
          sx={{
            mt: 2,
            display: "grid",
            gap: 2,
            textAlign: "center",
            
          }}
        >
          <Typography variant="h4" component="h2">
            {weather.city}, {weather.country}
          </Typography>
          
          <Typography variant="h5" component="h3" >
            {weather.temperature} °C
          </Typography>
          <Typography variant="h6" component="h4">
            {weatherText[weather.code] ?? "Unknown"}
          </Typography>
          <Typography>
            Humidity: {weather.humidity} %
          </Typography>
          <Typography>
            Wind: {weather.wind} km/h
          </Typography>
        </Box>
      )}

      <Typography textAlign="center" sx={{ mt: 2, fontSize: 10 }}>
        Powered by{" "}
        <a href="https://open-meteo.com/" title="Open-Meteo">Open-Meteo.com</a>
      </Typography>
    </Container>
  );
}

const getWeather = async (city) => {
  // 1️⃣ Geocoding: nombre de la ciudad → coordenadas
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=es`
  );
  const geoData = await geoRes.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("City not found");
  }

  const lat = geoData.results[0].latitude;   
  const lon = geoData.results[0].longitude;   

  // 2️⃣ Forecast: coordenadas → clima
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
  );
  const data = await res.json();

  return {
    city: geoData.results[0].name,
    country: geoData.results[0].country,
    temperature: data.current.temperature_2m,
    humidity:    data.current.relative_humidity_2m,
    wind:        data.current.wind_speed_10m,
    code: data.current.weather_code,
  };
};
