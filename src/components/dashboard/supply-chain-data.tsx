"use client";

import { RiskScoreCard } from "@/components/dashboard/risk-score-card";
import { RiskAlerts } from "@/components/dashboard/risk-alerts";
import { Recommendations } from "@/components/dashboard/recommendations";
import { RouteSummary } from "@/components/dashboard/route-summary";
import { WeatherChart } from "@/components/dashboard/weather-chart";
import { useSupplyChainStore } from "@/lib/store/suppy-chain-data-store";
import { LoadingBackdrop } from "./loading-backdrop";
import { SourceInfo } from "./source-info";

export function SupplyChainData() {
	// const searchParams = useSearchParams();
	const isLoading = useSupplyChainStore((s) => s.loading);
	const supplyChainData = useSupplyChainStore((s) => s.data);

	// const sourceStart = searchParams.get("source_start");
	// const sourceEnd = searchParams.get("source_end");

	// const destinationStart = searchParams.get("destination_start");
	// const destinationEnd = searchParams.get("destination_end");

	// if (!sourceStart || !sourceEnd || !destinationStart || !destinationEnd) {
	// 	return <div>Select route</div>;
	// }

	if (isLoading) {
		return <LoadingBackdrop isVisible />;
	}

	if (!supplyChainData) {
		return <div className="flex justify-center items-center">No Data!</div>;
	}

	return (
		<>
			<div className="flex gap-x-4">
				<RiskScoreCard riskScore={supplyChainData.riskScore} />

				<div className="w-full">
					<RiskAlerts alerts={supplyChainData.riskAlerts} />
				</div>
			</div>
			<div className="grid gap-6 lg:grid-cols-2">
				<RouteSummary routeSummary={supplyChainData.routeSummary} />
				<Recommendations recommendations={supplyChainData.recommendations} />
			</div>

			<div className="space-y-4">
				<h2 className="text-2xl font-bold text-foreground">
					Weather Analytics
				</h2>
				<p className="text-muted-foreground">
					15-day weather history for route planning and risk assessment
				</p>
				<WeatherChart />
			</div>

			<SourceInfo dataSources={supplyChainData.dataSources} />
		</>
	);
}
