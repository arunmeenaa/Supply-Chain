import type { VariantProps } from "class-variance-authority";
import { AlertTriangle } from "lucide-react";
import { MapPin } from "lucide-react";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import {
	Alert,
	AlertTitle,
	AlertDescription,
	alertVariants,
} from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { CardContent } from "@/components/ui/card";

interface RiskAlert {
	level: string;
	region: string;
	description: string;
}

interface RiskAlertsProps {
	alerts: RiskAlert[];
}

const getAlertVariant = (
	level: string
): VariantProps<typeof alertVariants>["variant"] => {
	switch (level.toLowerCase()) {
		case "high":
			return "destructive";
		case "medium":
			return "default";
		case "low":
			return "secondary";
		default:
			return "default";
	}
};

const getBadgeColor = (level: string) => {
	switch (level.toLowerCase()) {
		case "high":
			return "bg-red-50 text-red-700 border-red-300";
		case "medium":
			return "bg-orange-50 text-orange-700 border-orange-300";
		case "low":
			return "bg-emerald-50 text-emerald-700 border-emerald-300";
		default:
			return "bg-muted text-muted-foreground";
	}
};

const getAlertBackground = (level: string) => {
	switch (level.toLowerCase()) {
		case "high":
			return "bg-red-50/50 border-red-200";
		case "medium":
			return "bg-orange-50/50 border-orange-200";
		case "low":
			return "bg-emerald-50/50 border-emerald-200";
		default:
			return "border-border";
	}
};

const getIconColor = (level: string) => {
	switch (level.toLowerCase()) {
		case "high":
			return "text-red-600";
		case "medium":
			return "text-orange-600";
		case "low":
			return "text-emerald-600";
		default:
			return "text-muted-foreground";
	}
};

export function RiskAlerts({ alerts }: RiskAlertsProps) {
	return (
		<Card className="border-border bg-card/50">
			<CardHeader>
				<CardTitle className="flex items-center gap-2 text-foreground">
					<AlertTriangle className="h-5 w-5 text-amber-600" />
					Risk Alerts
				</CardTitle>
			</CardHeader>
			<CardContent className="space-y-4">
				<>
					{alerts.length > 0 ? null : (
						<p>There are no unusal issue reported yet.</p>
					)}

					{alerts.map((alert, index) => (
						<Alert
							key={index}
							variant={getAlertVariant(alert.level)}
							className={`${getAlertBackground(alert.level)}`}
						>
							<MapPin className={`size-4 ${getIconColor(alert.level)}`} />
							<AlertTitle className="flex gap-4">
								<span className="font-medium text-sm">{alert.region}</span>
								<Badge variant="outline" className={getBadgeColor(alert.level)}>
									{alert.level}
								</Badge>
							</AlertTitle>
							<AlertDescription className="text-sm">
								{alert.description}
							</AlertDescription>
						</Alert>
					))}
				</>
			</CardContent>
		</Card>
	);
}
