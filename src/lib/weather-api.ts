export async function getMarineWeather(lat: number, lon: number) {
	const url = new URL("https://marine-api.open-meteo.com/v1/marine");
	url.search = new URLSearchParams({
		latitude: lat.toString(),
		longitude: lon.toString(),
		current: "wave_height,wave_direction,wave_period",
		hourly: "wave_height,wave_direction,wave_period,wind_wave_height",
	}).toString();

	const res = await fetch(url.toString());
	if (!res.ok) throw new Error(`Marine API error: ${res.statusText}`);
	return res.json();
}

export async function getForecastWeather(
	lat: number,
	lon: number,
	pastDays?: string
) {
	const url = new URL("https://api.open-meteo.com/v1/forecast");
	url.search = new URLSearchParams({
		latitude: lat.toString(),
		longitude: lon.toString(),
		current: "temperature_2m,wind_speed_10m,precipitation",
		hourly: "temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation",
		...(pastDays ? { past_days: pastDays } : {}),
	}).toString();

	const res = await fetch(url.toString());
	if (!res.ok) throw new Error(`Forecast API error: ${res.statusText}`);
	return res.json();
}
