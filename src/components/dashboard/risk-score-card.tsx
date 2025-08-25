import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Shield, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface RiskScoreCardProps {
  riskScore: {
    value: number;
    level: string;
  };
}

export function RiskScoreCard({ riskScore }: RiskScoreCardProps) {
  const getRiskColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "low":
        return "bg-gradient-to-br from-emerald-25 to-emerald-50 border-emerald-200 shadow-emerald-50";
      case "moderate":
        return "bg-gradient-to-br from-amber-25 to-amber-50 border-amber-200 shadow-amber-50";
      case "high":
        return "bg-gradient-to-br from-rose-25 to-rose-50 border-red-200 shadow-red-50";
      default:
        return "bg-gradient-to-br from-slate-50 to-gray-100 border-slate-300";
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level.toLowerCase()) {
      case "low":
        return <Shield className="h-6 w-6 text-emerald-500" />;
      case "moderate":
        return <TrendingUp className="h-6 w-6 text-amber-500" />;
      case "high":
        return <AlertTriangle className="h-6 w-6 text-red-500" />;
      default:
        return <Shield className="h-6 w-6 text-slate-600" />;
    }
  };

  const getBadgeColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "low":
        return "bg-emerald-100 text-emerald-700 border-emerald-300 hover:bg-emerald-200";
      case "moderate":
        return "bg-amber-100 text-amber-700 border-amber-300 hover:bg-amber-200";
      case "high":
        return "bg-red-100 text-red-700 border-red-300 hover:bg-red-200";
      default:
        return "bg-slate-500 text-white border-slate-600";
    }
  };

  const getScoreTextColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "low":
        return "text-emerald-600";
      case "moderate":
        return "text-amber-600";
      case "high":
        return "text-red-600";
      default:
        return "text-slate-700";
    }
  };

  return (
    <Card
      className={cn(
        "border-2 shadow-lg transition-all duration-200 hover:shadow-xl",
        getRiskColor(riskScore.level)
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-sm font-semibold text-slate-700">
          Risk Assessment
        </CardTitle>
        <div className="p-2 rounded-full bg-white/50 backdrop-blur-sm">
          {getRiskIcon(riskScore?.level ?? "low")}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-3">
          <div
            className={cn(
              "text-3xl font-bold",
              getScoreTextColor(riskScore.level)
            )}
          >
            {riskScore.value}/100
          </div>
          <Badge
            variant="outline"
            className={cn(
              "font-semibold px-3 py-1 text-sm",
              getBadgeColor(riskScore?.level ?? "low")
            )}
          >
            {riskScore?.level ?? "low"}
          </Badge>
        </div>
        <p className="text-sm text-slate-600 mt-2 font-medium">
          Overall supply chain risk level
        </p>
      </CardContent>
    </Card>
  );
}
