import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface DataSourceCardProps {
	source: string;
	description: string;
	className?: string;
}

export function DataSourceCard({
	source,
	description,
	className,
}: DataSourceCardProps) {
	// Extract domain name for display
	const getDomainName = (url: string) => {
		try {
			const domain = new URL(url).hostname;
			return domain.replace("www.", "");
		} catch {
			return url;
		}
	};

	return (
		<Card
			className={`group hover:shadow-md transition-shadow duration-200 ${className}`}
		>
			<CardContent className="p-4">
				<div className="flex items-start justify-between gap-3">
					<div className="flex-1 min-w-0">
						<h3 className="font-medium text-foreground mb-2 line-clamp-2">
							{getDomainName(source)}
						</h3>
						<p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
							{description}
						</p>
					</div>
					<Button
						variant="ghost"
						size="sm"
						className="shrink-0 h-8 w-8 p-0 opacity-60 group-hover:opacity-100 transition-opacity"
						asChild
					>
						<a
							href={source}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`Open ${getDomainName(source)} in new tab`}
						>
							<ExternalLink className="h-4 w-4" />
						</a>
					</Button>
				</div>
			</CardContent>
		</Card>
	);
}
