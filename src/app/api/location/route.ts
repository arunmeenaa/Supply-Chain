import {
	APIError,
	BadRequestError,
	InternalServerError,
	NotFoundError,
} from "@/lib/exception";
import { getErrorResponse } from "@/lib/get-error-response";
import { tryCatchAsync } from "@/lib/try-catch";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
	try {
		const query = request.nextUrl.searchParams.get("q");

		if (!query || query.length < 2) {
			return NextResponse.json([]);
		}

		const res = await fetch(
			`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
				query
			)}&limit=5&addressdetails=1`,
			{
				headers: {
					"User-Agent": "SupplyChainDashboard/1.0",
				},
			}
		);

		if (!res.ok) {
			const [text] = await tryCatchAsync(res.text());

			throw new APIError(text ?? "Failed to fetch location", res.status);
		}

		const [data, error] = await tryCatchAsync(res.json());

		if (error) {
			throw new InternalServerError();
		}

		// console.log("🚀 ~ GET ~ data:", data);

		return NextResponse.json(data);
	} catch (error) {
		console.log("🚀 ~ GET ~ error:", error);
		return getErrorResponse(error);
	}
}
