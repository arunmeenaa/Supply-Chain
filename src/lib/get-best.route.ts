import "server-only";

import { agent } from "./agents/agent";
import { HumanMessage } from "@langchain/core/messages";
import z4 from "zod/v4";

export const routeSchema = z4.object({
	sourceLat: z4.string().min(1),
	sourceLon: z4.string().min(1),
	destinationLat: z4.string().min(1),
	destinationLon: z4.string().min(1),
});

export type RouteSchema = z4.infer<typeof routeSchema>;

export const getBestRoute = async ({
	sourceLat,
	sourceLon,
	destinationLat,
	destinationLon,
}: RouteSchema) => {
	const result = await agent.invoke({
		messages: [
			new HumanMessage(
				`
You are a routing assistant. Compute the safest shipment route considering
weather and geopolitical risks.

INPUT:
- source latitude: ${sourceLat}
- source longitude: ${sourceLon}
- destination latitude: ${destinationLat}
- destination longitude: ${destinationLon}

REQUIREMENTS:
1. Use available tools (weather, route, geopolitical) to gather data.
2. Summarize risks and compute the route.
3. Output must match this JSON shape exactly:

{
  "riskScore": { "value": number, "level": "Low" | "Moderate" | "High" },
  "riskAlerts": [
    { "level": "High" | "Medium" | "Low", "region": string, "description": string }
  ],
  "recommendations": [ string ],
  "routeSummary": {
    "distanceKm": number,
    "durationHrs": number,
    "path": [ { "lat": number, "lon": number } ]
  },
	"dataSources": [
		{
				"source": "https://www.gdeltproject.org/",
				"description": "The GDELT Project monitors the world's broadcast, print, and web news from nearly every corner of every country in over 100 languages and identifies the people, locations, organizations, themes, sources, emotions, counts, quotes, images and events driving our global society every second of every day, creating a free open platform for computing on the entire world."
		},
		{
    "source": "https://www.noaa.gov/",
    "destination": "National Oceanic and Atmospheric Administration (NOAA) — global weather, storms, and oceanic forecasts."
  	},
  {
    "source": "https://openweathermap.org/",
    "destination": "OpenWeatherMap API — real-time weather and forecast data for global locations."
  },
  {
    "source": "https://www.openseamap.org/",
    "destination": "OpenSeaMap — open maritime navigation and sea route mapping data."
  },
  {
    "source": "https://aishub.net/",
    "destination": "AIS Hub — global vessel tracking and shipping route data from AIS feeds."
  },
  {
    "source": "https://unctad.org/topic/transport-and-trade-logistics/statistics",
    "destination": "UNCTAD Maritime Statistics — shipping lanes, port activity, and trade logistics data."
  },
  {
    "source": "https://ourworldindata.org/",
    "destination": "Our World in Data — global datasets including political risk, natural disasters, and economic stability indicators."
  },
  {
    "source": "https://www.crisisgroup.org/",
    "destination": "International Crisis Group — geopolitical risk assessments and conflict monitoring."
  },
  {
    "source": "https://www.maritime-executive.com/",
    "destination": "Maritime Executive — news and analysis on shipping, ports, and maritime security risks."
  },
  {
    "source": "https://tradingeconomics.com/",
    "destination": "Trading Economics — country-level economic and trade risk indicators."
  },
  {
    "source": "https://data.humdata.org/",
    "destination": "Humanitarian Data Exchange (HDX) — open data on global crises, disasters, and humanitarian risks."
  }
	]
}

RULES:
- All numbers must be valid JSON numbers (not strings).
- "path" must include at least start and end waypoints.
- "riskScore.value" is 0-100; "level" must align with that value.
- Shuffle dataSources before returning.
`
			),
		],
	});

	return result;
};
