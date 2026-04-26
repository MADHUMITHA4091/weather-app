async function getWeather() {
    const city = document.getElementById("city").value;

    const apiKey = "da7eaba72985952b86eec9585e41f324"; // correct key paste pannunga

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            document.getElementById("result").innerHTML = "❌ City not found";
            return;
        }

        document.getElementById("result").innerHTML = `
            <h2>${data.name}</h2>
            <p>🌡️ Temp: ${data.main.temp}°C</p>
            <p>☁️ Weather: ${data.weather[0].main}</p>
        `;
    } catch (error) {
        document.getElementById("result").innerHTML = "⚠️ Error fetching data";
    }
}