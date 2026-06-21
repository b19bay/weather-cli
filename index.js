async function getWeather(city) {
  const geo = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`)).json();
  if (!geo.results) return console.log("City not found");
  const { latitude, longitude, name } = geo.results[0];
  const weather = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`)).json();
  console.log(`🌤️ ${name}: ${weather.current_weather.temperature}°C, wind ${weather.current_weather.windspeed} km/h`);
}
const city = process.argv.slice(2).join(" ");
if (!city) { console.error("Usage: node index.js <city>"); process.exit(1); }
getWeather(city).catch((e) => console.error(e.message));
