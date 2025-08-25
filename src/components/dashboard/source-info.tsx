import { DataSource } from "@/lib/store/suppy-chain-data-store";
import { DataSourcesGrid } from "./data-source-grid";

export function SourceInfo({ dataSources }: { dataSources: DataSource[] }) {
	return (
		<div className="space-y-4">
			<div className="mb-8">
				<h1 className="text-3xl font-bold text-foreground mb-2">
					Data Sources
				</h1>
				<p className="text-muted-foreground">
					Explore various data sources for global information and analytics
				</p>
			</div>
			<DataSourcesGrid dataSources={dataSources} />
		</div>
	);
}
