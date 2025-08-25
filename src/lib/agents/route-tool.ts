import { tool } from "@langchain/core/tools";
import { z } from "zod/v4";

const routeSchema = z.object({
	srcLat: z.number().describe("Origin latitude"),
	srcLon: z.number().describe("Origin longitude"),
	dstLat: z.number().describe("Destination latitude"),
	dstLon: z.number().describe("Destination longitude"),
});

type RouteSchema = z.infer<typeof routeSchema>;

export const routeTool = tool(
	// @ts-expect-error
	async ({
		srcLat,
		srcLon,
		dstLat,
		dstLon,
	}: {
		srcLat: number;
		srcLon: number;
		dstLat: number;
		dstLon: number;
	}) => {
		const [roadData, seaData, airData] = await Promise.allSettled([
			getRoadRoute({ srcLat, srcLon, dstLat, dstLon }),
			getSeaRoute({ srcLat, srcLon, dstLat, dstLon }),
			getAirRoute({ srcLat, srcLon, dstLat, dstLon }),
		]);

		const road = roadData.status === "fulfilled" ? roadData.value : null;
		const sea = seaData.status === "fulfilled" ? seaData.value : null;
		const air = airData.status === "fulfilled" ? airData.value : null;

		return {
			road,
			sea,
			air,
			recommendation:
				"Best mode depends on cost/time/security (combine with weather+geopolitics).",
		};
	},
	{
		name: "plan_route",
		description:
			"Compute candidate routes (sea, road, air) between two coordinates.",
		schema: routeSchema,
	}
);

export async function getRoadRoute({
	srcLat,
	srcLon,
	dstLat,
	dstLon,
}: RouteSchema) {
	console.log("Fetching road routes....");

	const url = `https://api.openrouteservice.org/v2/directions/driving-car?api_key=${process.env.ORS_API_KEY}&start=${srcLon},${srcLat}&end=${dstLon},${dstLat}`;
	const res = await fetch(url);

	if (!res.ok) {
		const errText = await res.text();
		throw new Error(`OpenRouteService failed: ${res.status} - ${errText}`);
	}

	const data = await res.json();

	return `Road route: ${
		data.features[0].properties.summary.distance / 1000
	} km, est. ${data.features[0].properties.summary.duration / 3600} hrs.`;
}

export async function getSeaRoute({
	srcLat,
	srcLon,
	dstLat,
	dstLon,
}: RouteSchema) {
	console.log("Fetching road routes....");

	const waypoints = [
		{ lat: srcLat, lon: srcLon },
		{ lat: (srcLat + dstLat) / 2, lon: (srcLon + dstLon) / 2 }, // simplistic midpoint
		{ lat: dstLat, lon: dstLon },
	];
	const chartUrl = `https://map.openseamap.org/?bbox=${srcLon},${dstLat},${dstLon},${srcLat}&layers=weather`;
	return JSON.stringify({ waypoints, chartUrl });
}

export async function getAirRoute({
	srcLat,
	srcLon,
	dstLat,
	dstLon,
}: RouteSchema) {
	console.log("Fetching road routes....");

	// For now, return great-circle with key waypoint for marine corridor
	const waypoints = [
		{ lat: srcLat, lon: srcLon },
		{ lat: (srcLat + dstLat) / 2, lon: (srcLon + dstLon) / 2 }, // simplistic midpoint
		{ lat: dstLat, lon: dstLon },
	];
	const chartUrl = `https://map.openseamap.org/?bbox=${srcLon},${dstLat},${dstLon},${srcLat}&layers=weather`;
	return JSON.stringify({ waypoints, chartUrl });
}
