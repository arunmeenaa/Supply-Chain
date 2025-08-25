import { tool } from "@langchain/core/tools";
import { z } from "zod/v4";
import { tryCatchAsync } from "../try-catch";
import { InternalServerError } from "../exception";

export const geopoliticsTool = tool(
	// @ts-expect-error
	async ({ lat, lon }: { lat: number; lon: number }) => {
		const incidents = await getGeopoliticalIncidents(lat, lon);

		return incidents.length
			? incidents.map((i: any) => `${i.title} (${i.url})`).join("\n")
			: "No recent geopolitical incidents detected near this location.";
	},
	{
		name: "check_geopolitical_incidents",
		description:
			"Check for geopolitical incidents (strikes, piracy, port closures) near a location.",
		schema: z.object({
			lat: z.number().describe("Latitude coordinate"),
			lon: z.number().describe("Longitude coordinate"),
		}),
	}
);

export async function getGeopoliticalIncidents(lat: number, lon: number) {
	const query = `(piracy OR strike OR protest OR closure OR war OR conflict)`;
	const url = new URL("https://api.gdeltproject.org/api/v2/doc/doc");
	url.search = new URLSearchParams({
		query,
		mode: "ArtList",
		format: "json",
		sort: "DateDesc",
		maxrecords: "5",
	}).toString();

	const res = await fetch(url.toString());
	if (!res.ok)
		throw new InternalServerError(`GDELT API error: ${res.statusText}`);
	const [text, textError] = await tryCatchAsync(res.text());

	if (textError) {
		throw new InternalServerError(textError.message);
	}

	const [data, dataError] = await tryCatchAsync(
		new Promise((resolve, reject) => {
			try {
				resolve(JSON.parse(text) as any);
			} catch (err) {
				reject(err);
			}
		})
	);

	if (dataError) {
		throw new InternalServerError(dataError.message);
	}

	// Very simple proximity filter — GDELT sometimes includes geo coords
	const incidents: string[] = ((data as any)?.articles || []).filter(
		(a: any) => {
			if (a.location && a.location.lat && a.location.lon) {
				const dLat = Math.abs(a.location.lat - lat);
				const dLon = Math.abs(a.location.lon - lon);
				return dLat < 5 && dLon < 5; // within ~500km
			}
			return false;
		}
	);

	return incidents;
}
