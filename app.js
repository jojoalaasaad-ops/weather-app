require("dotenv").config()
const readline = require("readline")
const geocode = require("./data1/geocode")
const forecast = require("./data1/forecast")

const getWeather = (country) => {

    if (!country) {
        console.log("ERROR: please enter a country name")
    } else {
        geocode(country, (error, geoData) => {
            if (error) {
                console.log("ERROR: " + error)
            } else {
                forecast(geoData.latitude, geoData.longitude, (error, weatherData) => {
                    if (error) {
                        console.log("ERROR: " + error)
                    } else {
                        console.log("")
                        console.log("========== Result ==========")
                        console.log("Country     : " + geoData.country)
                        console.log("Temperature : " + weatherData.temperature + " °C")
                        console.log("Latitude    : " + geoData.latitude)
                        console.log("Longitude   : " + geoData.longitude)
                        console.log("============================")
                    }
                })
            }
        })
    }
}

// Works both ways:  node app.js egypt   OR   node app.js  (then it asks you)
const fromArgs = process.argv.slice(2).join(" ").trim()

if (fromArgs) {
    getWeather(fromArgs)
} else {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
    rl.question("Enter a country name: ", (answer) => {
        rl.close()
        getWeather(answer.trim())
    })
}
