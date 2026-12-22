
const API_URL = "https://api.open-meteo.com/v1/forecast";
const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const status = document.getElementById("status");


// Weather codes and icons
const weatherCodes = {
    0: ["Clear sky", "☀️"],
    1: ["Mainly clear", "🌤️"],
    2: ["Partly cloudy", "⛅"],
    3: ["Cloudy", "☁️"],
    45: ["Foggy", "🌫️"],
    48: ["Foggy", "🌫️"],
    51: ["Light drizzle", "🌦️"],
    53: ["Drizzle", "🌦️"],
    55: ["Heavy drizzle", "🌧️"],
    61: ["Light rain", "🌧️"],
    63: ["Rain", "🌧️"],
    65: ["Heavy rain", "🌧️"],
    71: ["Light snow", "🌨️"],
    73: ["Snow", "❄️"],
    75: ["Heavy snow", "❄️"],
    80: ["Rain showers", "🌦️"],
    81: ["Rain showers", "🌧️"],
    82: ["Heavy showers", "⛈️"],
    95: ["Thunderstorm", "⛈️"],
    96: ["Thunderstorm with hail", "⛈️"],
    99: ["Heavy thunderstorm", "⛈️"]
};


// Get weather information
function getWeatherInfo(code) {
    return weatherCodes[code] || ["Unknown", "🌤️"];
}


// Search city
async function searchCity(city) {
    status.textContent = "Searching city...";

    try {
        const response = await fetch(
            `${GEO_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!response.ok) {
            throw new Error("City search failed.");
        }

        const data = await response.json();

        if (!data.results?.length) {
            throw new Error("City not found.");
        }

        const location = data.results[0];

        await getWeather(
            location.latitude,
            location.longitude,
            location.name
        );

    } catch (error) {
        status.textContent = error.message;
    }
}


// Get weather from API
async function getWeather(latitude, longitude, cityName) {
    status.textContent = "Loading weather...";

    try {
        const params = new URLSearchParams({
            latitude,
            longitude,
            current: [
                "temperature_2m",
                "relative_humidity_2m",
                "apparent_temperature",
                "weather_code",
                "wind_speed_10m"
            ].join(","),
            hourly: [
                "temperature_2m",
                "precipitation_probability",
                "weather_code"
            ].join(","),
            daily: [
                "weather_code",
                "temperature_2m_max",
                "temperature_2m_min",
                "uv_index_max",
                "precipitation_probability_max"
            ].join(","),
            timezone: "auto",
            forecast_days: 7
        });

        const response = await fetch(`${API_URL}?${params}`);

        if (!response.ok) {
            throw new Error("Weather request failed.");
        }

        const data = await response.json();

        displayCurrentWeather(data, cityName);
        displayHourlyForecast(data);
        displayWeeklyForecast(data);

        status.textContent = `Weather updated for ${cityName}`;

    } catch (error) {
        status.textContent = error.message;
        console.error(error);
    }
}


// Current weather
function displayCurrentWeather(data, cityName) {
    const current = data.current;
    const weather = getWeatherInfo(current.weather_code);

    const index = data.hourly.time.findIndex(
        time => time >= current.time
    );

    const rainChance = index >= 0
        ? data.hourly.precipitation_probability[index]
        : data.daily.precipitation_probability_max[0];

    document.getElementById("cityName").textContent = cityName;

    document.getElementById("temperature").textContent =
        `${Math.round(current.temperature_2m)}°`;

    document.getElementById("description").textContent =
        weather[0];

    document.querySelector(".main-icon span").textContent =
        weather[1];

    document.getElementById("rainChance").textContent =
        `${rainChance ?? 0}%`;

    document.getElementById("feelsLike").textContent =
        `${Math.round(current.apparent_temperature)}°`;

    document.getElementById("wind").textContent =
        `${current.wind_speed_10m} km/h`;

    document.getElementById("rain").textContent =
        `${rainChance ?? 0}%`;

    document.getElementById("humidity").textContent =
        `${current.relative_humidity_2m}%`;

    document.getElementById("uv").textContent =
        data.daily.uv_index_max[0];
}


// Hourly forecast
function displayHourlyForecast(data) {
    const hourly = data.hourly;
    const container = document.getElementById("hourlyForecast");

    const currentIndex = hourly.time.findIndex(
        time => time >= data.current.time
    );

    container.replaceChildren();

    if (currentIndex === -1) return;

    for (let i = currentIndex; i < currentIndex + 6; i++) {
        if (i >= hourly.time.length) break;

        const time = hourly.time[i].split("T")[1];
        const [hour, minute] = time.split(":");

        const date = new Date();
        date.setHours(Number(hour), Number(minute));

        const timeLabel = date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });

        const weather = getWeatherInfo(hourly.weather_code[i]);

        const article = document.createElement("article");
        article.className = "forecast-item";

        const heading = document.createElement("h3");
        heading.textContent = timeLabel;

        const icon = document.createElement("span");
        icon.textContent = weather[1];

        const temperature = document.createElement("p");
        temperature.textContent =
            `${Math.round(hourly.temperature_2m[i])}°`;

        article.append(heading, icon, temperature);
        container.appendChild(article);
    }
}


// Weekly forecast
function displayWeeklyForecast(data) {
    const daily = data.daily;
    const container = document.querySelector(".weekly-forecast");

    container.replaceChildren();

    daily.time.forEach((date, index) => {
        const dayName = index === 0
            ? "Today"
            : new Date(date + "T12:00:00").toLocaleDateString(
                "en-US",
                {
                    weekday: "long",
                    timeZone: data.timezone
                }
            );

        const weather = getWeatherInfo(daily.weather_code[index]);

        const article = document.createElement("article");
        article.className = "day";

        const day = document.createElement("h3");
        day.textContent = dayName;

        const description = document.createElement("p");
        description.textContent = `${weather[1]} ${weather[0]}`;

        const temperature = document.createElement("p");
        temperature.textContent =
            `${Math.round(daily.temperature_2m_max[index])}° / ${Math.round(daily.temperature_2m_min[index])}°`;

        article.append(day, description, temperature);
        container.appendChild(article);
    });
}


// Search event
searchForm.addEventListener("submit", event => {
    event.preventDefault();

    const city = searchInput.value.trim();

    if (city) {
        searchCity(city);
    }
});


// Default weather: Phnom Penh
getWeather(11.5564, 104.9282, "Phnom Penh");
