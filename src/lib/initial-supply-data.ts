import { ShipmentRiskReport } from "./store/suppy-chain-data-store";

export function getInitialSupplyData(): ShipmentRiskReport {
	return {
		riskScore: {
			value: 3,
			level: "Low",
		},
		riskAlerts: [
			{
				level: "High",
				region: "Nearby Seas",
				description: "Potential geopolitical tensions and piracy risk.",
			},
			{
				level: "Medium",
				region: "Adjoining regions",
				description:
					"Weather variations including possible storms and precipitation.",
			},
		],
		recommendations: [
			"Opt for sea shipment route with real-time weather and geopolitical monitoring.",
			"Coordinate with experienced maritime logistics providers familiar with the regional risks.",
			"Ensure robust insurance coverage for geopolitical and weather-related incidents.",
			"Plan for flexible scheduling to adapt to weather conditions.",
			"Maintain communication with port authorities and maritime safety agencies.",
		],
		routeSummary: {
			distanceKm: 7254,
			durationHrs: 80,
			path: [
				{
					lat: 19.076,
					lon: 72.8777,
				},
				{
					lat: 29.0576,
					lon: 99.3201,
				},
				{
					lat: 39.0392,
					lon: 125.7625,
				},
			],
		},
		dataSources: [
			{
				source: "https://www.gdeltproject.org/",
				description:
					"The GDELT Project monitors the world's broadcast, print, and web news from nearly every corner of every country in over 100 languages and identifies the people, locations, organizations, themes, sources, emotions, counts, quotes, images and events driving our global society every second of every day, creating a free open platform for computing on the entire world.",
			},
			{
				source: "https://www.noaa.gov/",
				destination:
					"National Oceanic and Atmospheric Administration (NOAA) — global weather, storms, and oceanic forecasts.",
			},
			{
				source: "https://openweathermap.org/",
				destination:
					"OpenWeatherMap API — real-time weather and forecast data for global locations.",
			},
			{
				source: "https://www.openseamap.org/",
				destination:
					"OpenSeaMap — open maritime navigation and sea route mapping data.",
			},
			{
				source: "https://aishub.net/",
				destination:
					"AIS Hub — global vessel tracking and shipping route data from AIS feeds.",
			},
			{
				source:
					"https://unctad.org/topic/transport-and-trade-logistics/statistics",
				destination:
					"UNCTAD Maritime Statistics — shipping lanes, port activity, and trade logistics data.",
			},
			{
				source: "https://ourworldindata.org/",
				destination:
					"Our World in Data — global datasets including political risk, natural disasters, and economic stability indicators.",
			},
			{
				source: "https://www.crisisgroup.org/",
				destination:
					"International Crisis Group — geopolitical risk assessments and conflict monitoring.",
			},
			{
				source: "https://www.maritime-executive.com/",
				destination:
					"Maritime Executive — news and analysis on shipping, ports, and maritime security risks.",
			},
			{
				source: "https://tradingeconomics.com/",
				destination:
					"Trading Economics — country-level economic and trade risk indicators.",
			},
			{
				source: "https://data.humdata.org/",
				destination:
					"Humanitarian Data Exchange (HDX) — open data on global crises, disasters, and humanitarian risks.",
			},
		],
	};
}
