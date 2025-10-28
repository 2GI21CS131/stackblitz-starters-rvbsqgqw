 


const API_KEY = "1b24ff29b5c94b72a0b144944241905";
const BASE_URL = "https://api.weatherapi.com/v1/current.json";

async function fetchWeather() {
    const city = document.getElementById("cityInput").value;
    if (!city) {
        alert("Please enter a city name");
        return;
    }
    try {
        const response = await fetch(`${BASE_URL}?key=${API_KEY}&q=${city}`);
        if (!response.ok) {
            throw new Error("Weather data not found");
        }
        const weatherData = await response.json();
        displayWeather(weatherData);
    } catch (error) {
        console.error("Error fetching weather data:", error);
        document.getElementById("weatherInfo").innerHTML = "<p>Weather data not available</p>";
    }
}


async function fetchWeatherByLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => { 
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            try {
                const response = await fetch(`${BASE_URL}?key=${API_KEY}&q=${latitude},${longitude}`);
                if (!response.ok) {
                    throw new Error("Weather data not found");
                }
                const weatherData = await response.json();
                displayWeather(weatherData);
            } catch (error) {
                console.error("Error fetching weather data:", error);
                document.getElementById("weatherInfo").innerHTML = "<p>Weather data not available</p>";
            }
        });
    } else {
        alert("Geolocation is not supported by this browser.");
    }
}

function displayWeather(weatherData) {
    document.getElementById("weatherInfo").innerHTML = `
        <h3>${weatherData.location.name}, ${weatherData.location.country}</h3>
        <p>${weatherData.current.condition.text}</p>
        <p>Temperature: ${weatherData.current.temp_c}°C</p>
    `;
}


