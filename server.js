const axios = require("axios");
const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

// Fetch weather data
async function fetchWeatherData(city) {
    const apiKey = "f4906f865b631341d0f3fbf49114de36";

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    try {
        const response = await axios.get(apiUrl);
        const data = response.data;

        return {
            city: data.name,
            temperature: (data.main.temp - 273.15).toFixed(2) + " °C",
            description: data.weather[0].description
        };
    } catch (error) {
        if (error.response) {
            console.log("❌ API Error:", error.response.data.message);
        } else {
            console.log("❌ Error:", error.message);
        }
        return null;
    }
}

// Create HTTP server
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);

    if (req.method === "GET" && parsedUrl.pathname === "/") {
        const filePath = path.join(__dirname, "index.html");

        fs.readFile(filePath, "utf8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Internal Server Error");
            } else {
                res.writeHead(200, { "Content-Type": "text/html" });
                res.end(data);
            }
        });

    } else if (req.method === "GET" && parsedUrl.pathname === "/weather") {
        const location = parsedUrl.query.location;

        if (!location) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Location parameter missing" }));
            return;
        }

        fetchWeatherData(location).then(weather => {
            if (weather) {
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify(weather));
            } else {
                res.writeHead(404, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "Location not found" }));
            }
        });

    } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not Found");
    }
});

// Start server
server.listen(3000, () => {
    console.log("✅ Server running at http://localhost:3000");
});
