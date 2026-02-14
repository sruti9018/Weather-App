const axios = require("axios");
const readline = require("readline");
require("dotenv").config();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter city name: ", async (city) => {
    try {
        const apiKey = process.env.API_KEY;

        if (!apiKey) {
            console.log("❌ API key missing. Add it in .env file");
            rl.close();
            return;
        }

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
        const response = await axios.get(url);

        const data = response.data;

        console.log("\n🌤 Weather Information");
        console.log("----------------------");
        console.log("City:", data.name);
        console.log("Temperature:", data.main.temp + " °C");
        console.log("Weather:", data.weather[0].description);

    } catch (error) {
        console.log("❌ Error fetching weather data");
    } finally {
        rl.close();
    }
});
