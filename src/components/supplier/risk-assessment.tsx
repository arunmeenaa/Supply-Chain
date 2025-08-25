import {
	AlertTriangle,
	Shield,
	MapPin,
	AlertCircle,
	InfoIcon,
	TriangleAlert,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
	Alert,
	AlertDescription,
	AlertTitle,
	alertVariants,
} from "../ui/alert";
import { VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

interface RiskAssessmentProps {
	riskAssessment: {
		geopolitical: string;
		financial: string;
		operational: string;
		dependence: string;
		esgCompliance: string;
		overallRiskScore: number;
	};
	riskAlerts: Array<{
		level: string;
		description: string;
	}>;
}

const getRiskIcon = (level: string) => {
	switch (level.toLowerCase()) {
		case "high":
			return <AlertCircle className={cn("size-4", getIconColor(level))} />;
		case "medium":
			return <TriangleAlert className={cn("size-4", getIconColor(level))} />;
		case "low":
			return <InfoIcon className={cn("size-4", getIconColor(level))} />;
		default:
			return <InfoIcon className={cn("size-4", getIconColor(level))} />;
	}
};

const getRiskVariant = (level: string) => {
	switch (level.toLowerCase()) {
		case "low":
			return "default";
		case "medium":
			return "secondary";
		case "high":
			return "destructive";
		default:
			return "outline";
	}
};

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

export function RiskAssessment({
	riskAssessment,
	riskAlerts,
}: RiskAssessmentProps) {
	const riskPercentage = (riskAssessment.overallRiskScore / 5) * 100;

	return (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<Shield className="h-5 w-5" />
						Risk Assessment
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="space-y-3">
						<div className="flex justify-between items-center">
							<span className="text-sm font-medium">Overall Risk Score</span>
							<span className="text-2xl font-bold">
								{riskAssessment.overallRiskScore}/5
							</span>
						</div>
						<Progress value={riskPercentage} className="h-2" />
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
						<div className="flex justify-between items-center">
							<span className="text-sm">Geopolitical</span>
							<Badge variant={getRiskVariant(riskAssessment.geopolitical)}>
								{riskAssessment.geopolitical}
							</Badge>
						</div>
						<div className="flex justify-between items-center">
							<span className="text-sm">Financial</span>
							<Badge variant={getRiskVariant(riskAssessment.financial)}>
								{riskAssessment.financial}
							</Badge>
						</div>
						<div className="flex justify-between items-center">
							<span className="text-sm">Operational</span>
							<Badge variant={getRiskVariant(riskAssessment.operational)}>
								{riskAssessment.operational}
							</Badge>
						</div>
						<div className="flex justify-between items-center">
							<span className="text-sm">Dependence</span>
							<Badge variant={getRiskVariant(riskAssessment.dependence)}>
								{riskAssessment.dependence}
							</Badge>
						</div>
						<div className="flex justify-between items-center sm:col-span-2">
							<span className="text-sm">ESG Compliance</span>
							<Badge variant={getRiskVariant(riskAssessment.esgCompliance)}>
								{riskAssessment.esgCompliance}
							</Badge>
						</div>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<AlertTriangle className="h-5 w-5" />
						Risk Alerts
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-3">
					{riskAlerts.map((alert, index) => (
						<Alert
							key={index}
							variant={getAlertVariant(alert.level)}
							className={`${getAlertBackground(alert.level)}`}
						>
							{getRiskIcon(alert.level)}
							<AlertTitle className="flex gap-4">
								<Badge variant="outline" className={getBadgeColor(alert.level)}>
									{alert.level}
								</Badge>
							</AlertTitle>
							<AlertDescription className="text-sm">
								{alert.description}
							</AlertDescription>
						</Alert>
					))}
				</CardContent>
			</Card>
		</div>
	);
}
