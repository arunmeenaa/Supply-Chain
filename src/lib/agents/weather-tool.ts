import { z } from "zod/v4";
import { DynamicStructuredTool } from "@langchain/core/tools";
import { getForecastWeather, getMarineWeather } from "../weather-api";

export const weatherTool = new DynamicStructuredTool({
	name: "weather_tool",
	description: `Get weather conditions for shipments. 
    If it's a sea route (ship, port, ocean, vessel, waterway), use marine API. 
    Otherwise use forecast API for land/air which contains day of 10 past 10 days.`,
	schema: z.object({
		latitude: z.number(),
		longitude: z.number(),
		routeContext: z
			.string()
			.optional()
			.describe("Optional route description, e.g. 'ship through Indian Ocean'"),
	}),
	// @ts-expect-error
	func: async ({ latitude, longitude, routeContext }) => {
		const lower = routeContext?.toLowerCase() ?? "";

		const isMarine = /(ship|port|ocean|sea|vessel|marine|waterway)/.test(lower);

		if (isMarine) {
			return JSON.stringify(await getMarineWeather(latitude, longitude));
		} else {
			return JSON.stringify(await getForecastWeather(latitude, longitude));
		}
	},
});
