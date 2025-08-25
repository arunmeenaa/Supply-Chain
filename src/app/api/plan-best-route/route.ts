import { BadRequestError } from "@/lib/exception";
import { getBestRoute, routeSchema } from "@/lib/get-best.route";
import { getErrorResponse } from "@/lib/get-error-response";
import { NextRequest, NextResponse } from "next/server";
import { prettifyError } from "zod";

export async function GET(req: NextRequest) {
	try {
		const searchParams = req.nextUrl.searchParams;

		const { data, error } = routeSchema.safeParse({
			sourceLat: searchParams.get("sourceLat"),
			sourceLon: searchParams.get("sourceLon"),
			destinationLat: searchParams.get("destinationLat"),
			destinationLon: searchParams.get("destinationLon"),
		});

		if (error) {
			throw new BadRequestError(
				"Invalid query params: " + prettifyError(error)
			);
		}

		const res = await getBestRoute(data);

		const agentResponse = res.messages[res.messages.length - 1].content;

		if (!Array.isArray(agentResponse)) {
			const match = agentResponse.match(/```json([\s\S]*?)```/);

			if (match) {
				const jsonStr = match[1].trim();
				return new Response(jsonStr, {
					status: 200,
					headers: {
						"Content-Type": "application/json",
					},
				});
			}
		}

		return NextResponse.json(res.messages[res.messages.length - 1].content);
	} catch (error) {
		return getErrorResponse(error);
	}
}
