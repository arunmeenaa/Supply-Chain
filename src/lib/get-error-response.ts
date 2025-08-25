import { BaseError } from "./exception";

export function getErrorResponse(
	error: unknown,
	fallbackMessage = "Something went wrong"
): Response {
	console.log("🚀 ~ error:", error);

	if (error instanceof BaseError) {
		return new Response(error.message, {
			status: error.status,
			headers: { "Content-Type": "application/json" },
		});
	}

	return new Response("Internal Server Error", {
		status: 500,
		headers: { "Content-Type": "application/json" },
	});
}
