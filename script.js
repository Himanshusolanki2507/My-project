async function getWeather() {

    let city = document.getElementById("city").value;

    let apiKey = "0f181282867ca0a754750a883f5d07c9";

    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);

    let data = await response.json();

    document.getElementById("result").innerHTML =
    `
    <h2>${data.name}</h2>
    <p>Temperature: ${data.main.temp}°C</p>
    <p>Weather: ${data.weather[0].description}</p>
    `;
}