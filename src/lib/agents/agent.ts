import "server-only";

import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { geopoliticsTool } from "./geopolitics-tool";
import { routeTool } from "./route-tool";
import { weatherTool } from "./weather-tool";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const agentTools = [weatherTool, geopoliticsTool, routeTool];

export const agentModel = new ChatGoogleGenerativeAI({
	model: "gemini-2.0-flash",
	temperature: 0,
	maxRetries: 2,
});

export const agent = createReactAgent({
	llm: agentModel,
	tools: agentTools,
});

export const searchRetrievalModel = new ChatGoogleGenerativeAI({
	model: "gemini-2.0-flash",
	temperature: 0,
	maxRetries: 0,
}).bindTools([
	{
		googleSearch: {},
	},
]);
