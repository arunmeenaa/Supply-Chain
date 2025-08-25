// import { getGeopoliticalIncidents } from "@/lib/agents/geopolitics-tool";

import {
	getAirRoute,
	getRoadRoute,
	getSeaRoute,
} from "@/lib/agents/route-tool";

// console.log(await getGeopoliticalIncidents(19.076, 72.8777));

const params = {
	srcLat: 28.6139, // Delhi latitude
	srcLon: 77.209, // Delhi longitude
	dstLat: 19.076, // Mumbai latitude
	dstLon: 72.8777, // Mumbai longitude
};

console.log(
	await Promise.all([
		getRoadRoute(params),
		getSeaRoute(params),
		getAirRoute(params),
	])
);
