import { getErrorResponse } from "@/lib/get-error-response";
import { getSupplierInfo } from "@/lib/get-supplier-info";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
	try {
		const query = req.nextUrl.searchParams.get("q");

		if (!query || query.length < 2) {
			return NextResponse.json([]);
		}

		const res = await getSupplierInfo(query);

		const agentResponse = res.content;

		console.log("🚀 ~ GET ~ agentResponse:", agentResponse);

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
		} else {
			// @ts-expect-error
			const data = agentResponse?.[agentResponse.length - 1]!.text;
			const match = data.match(/```json([\s\S]*?)```/);

			if (match) {
				const jsonStr = match[1].trim();
				return new Response(jsonStr, {
					status: 200,
					headers: {
						"Content-Type": "application/json",
					},
				});
			}

			return NextResponse.json(data);
		}

		return NextResponse.json([]);
	} catch (error) {
		console.log("🚀 ~ GET ~ error:", error);
		return getErrorResponse(error);
	}
}
