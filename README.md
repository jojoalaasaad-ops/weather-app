# Country Weather (Node.js)

Terminal app: enter a country name and get its temperature, latitude and longitude.

- Geocoding: [Mapbox Geocoding API](https://docs.mapbox.com/api/search/geocoding/) (country -> latitude/longitude)
- Weather: [WeatherAPI](https://www.weatherapi.com/docs/) (coordinates -> temperature)
- Error handling: network errors, invalid token/key, country not found

## Setup

```bash
npm install
cp .env.example .env      # Windows: copy .env.example .env
```

Open `.env` and paste your own keys:

```
MAPBOX_TOKEN=...
WEATHER_KEY=...
```

## Run

```bash
node app.js              # asks for a country
node app.js egypt        # or pass it directly
```

## Example output

```
========== Result ==========
Country     : Egypt
Temperature : 24 °C
Latitude    : 26.4
Longitude   : 29.9
============================
```

## Project structure

```
app.js            entry point (reads input, prints result)
data1/geocode.js  country -> coordinates
data1/forecast.js coordinates -> temperature
```
