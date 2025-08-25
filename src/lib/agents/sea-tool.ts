import { tool } from "@langchain/core/tools";
import { z } from "zod/v4";

export const seaRouteTool = tool(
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
		// For now, return great-circle with key waypoint for marine corridor
		const waypoints = [
			{ lat: srcLat, lon: srcLon },
			{ lat: (srcLat + dstLat) / 2, lon: (srcLon + dstLon) / 2 }, // simplistic midpoint
			{ lat: dstLat, lon: dstLon },
		];
		const chartUrl = `https://map.openseamap.org/?bbox=${srcLon},${dstLat},${dstLon},${srcLat}&layers=weather`;
		return JSON.stringify({ waypoints, chartUrl });
	},
	{
		name: "compute_sea_route",
		description:
			"Compute a simplified sea route via waypoints and provide OpenSeaMap chart URL overlay.",
		schema: z.object({
			srcLat: z.number(),
			srcLon: z.number(),
			dstLat: z.number(),
			dstLon: z.number(),
		}),
	}
);
