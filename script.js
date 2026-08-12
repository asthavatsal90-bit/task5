const weatherInfo = document.getElementById("weatherInfo");
const getWeatherBtn = document.getElementById("getWeather");

// Replace with your OpenWeatherMap API key
const apiKey = "YOUR_API_KEY";

getWeatherBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showWeather, showError);
  } else {
    weatherInfo.textContent = "Geolocation is not supported by this browser.";
  }
});

function showWeather(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      const temp = data.main.temp;
      const desc = data.weather[0].description;
      const humidity = data.main.humidity;
      const city = data.name;

      weatherInfo.innerHTML = `
        <p><strong>Location:</strong> ${city}</p>
        <p><strong>Temperature:</strong> ${temp} °C</p>
        <p><strong>Condition:</strong> ${desc}</p>
        <p><strong>Humidity:</strong> ${humidity}%</p>
      `;
    })
    .catch(error => {
      weatherInfo.textContent = "Error fetching weather data.";
    });
}

function showError(error) {
  weatherInfo.textContent = "Unable to retrieve your location.";
}
