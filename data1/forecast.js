const request = require("request")

// WeatherAPI key is read from the .env file (never hard-code keys)
const WEATHER_KEY = process.env.WEATHER_KEY || "YOUR_WEATHERAPI_KEY"

const forecast = (latitude, longitude, callback) => {

    const url = "https://api.weatherapi.com/v1/current.json?key=" + WEATHER_KEY
        + "&q=" + latitude + "," + longitude

    request({ url, json: true }, (error, response) => {

        if (error) {
            callback("Unable to connect to the weather service (network error)", undefined)
        } else if (response.body.error) {
            // e.g. "API key is invalid." or "No matching location found."
            callback("Weather API error: " + response.body.error.message, undefined)
        } else {
            callback(undefined, {
                temperature: response.body.current.temp_c,
                condition: response.body.current.condition.text
            })
        }
    })
}

module.exports = forecast
