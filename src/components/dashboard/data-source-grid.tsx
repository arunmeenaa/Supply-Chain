import { DataSource } from "@/lib/store/suppy-chain-data-store";
import { DataSourceCard } from "./data-source-card";
import { cn } from "@/lib/utils";

interface DataSourcesGridProps {
	dataSources: DataSource[];
	className?: string;
}

export function DataSourcesGrid({
	dataSources,
	className,
}: DataSourcesGridProps) {
	return (
		<div
			className={cn(
				"grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
				className
			)}
		>
			{dataSources.map((item, index) => (
				<DataSourceCard
					key={index}
					source={item.source}
					description={item.description || item.destination || ""}
				/>
			))}
		</div>
	);
}
