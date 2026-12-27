

import { Box, Typography } from "@mui/material";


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
  95: "Thunderstorm",
};

export default function WeatherCard({ weather }) {
  return (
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
  );
}