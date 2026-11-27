const request = require("request")

// Mapbox token is read from the .env file (never hard-code keys)
const MAPBOX_TOKEN = process.env.MAPBOX_TOKEN || "YOUR_MAPBOX_TOKEN"

const geocode = (country, callback) => {

    const geocodeUrl = "https://api.mapbox.com/geocoding/v5/mapbox.places/"
        + encodeURIComponent(country)
        + ".json?types=country&limit=1&access_token=" + MAPBOX_TOKEN

    request({ url: geocodeUrl, json: true }, (error, response) => {

        if (error) {
            // network problem (no internet, DNS, timeout ...)
            callback("Unable to connect to the geocoding service (network error)", undefined)
        } else if (response.body.message) {
            // API problem, e.g. "Not Authorized - Invalid Token"
            callback("Geocoding API error: " + response.body.message, undefined)
        } else if (!response.body.features || response.body.features.length == 0) {
            // API worked but found nothing
            callback("Country not found: " + country, undefined)
        } else {
            callback(undefined, {
                country: response.body.features[0].place_name,
                longitude: response.body.features[0].center[0],
                latitude: response.body.features[0].center[1]
            })
        }
    })
}

module.exports = geocode
