

export  const getWeather = async (city) => {
        // Get coordinates from city name
        const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found");
        }

        const lat = geoData.results[0].latitude;   
        const lon = geoData.results[0].longitude;   

        const res = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
        );

        const data = await res.json();

            return {
                city:        geoData.results[0].name,
                country:     geoData.results[0].country,
                temperature: data.current.temperature_2m,
                humidity:    data.current.relative_humidity_2m,
                wind:        data.current.wind_speed_10m,
                code:        data.current.weather_code,
            };
};
