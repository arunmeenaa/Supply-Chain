import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Route, Clock, MapPin } from "lucide-react";

interface RouteSummaryProps {
  routeSummary: {
    distanceKm: number;
    durationHrs: number;
    path: Array<{
      lat: number;
      lon: number;
    }>;
  };
}

export function RouteSummary({ routeSummary }: RouteSummaryProps) {
  const formatDistance = (km: number) => {
    return `${km.toLocaleString()} km`;
  };

  const formatDuration = (hours: number) => {
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    return days > 0 ? `${days}d ${remainingHours}h` : `${hours}h`;
  };

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Route className="h-5 w-5 text-blue-600" />
          Route Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 p-2 rounded-lg bg-green-50 border border-green-100">
              <MapPin className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">
                Distance
              </span>
            </div>
            <div className="text-2xl font-bold text-green-700 ml-2">
              {formatDistance(routeSummary.distanceKm)}
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 p-2 rounded-lg bg-blue-50 border border-blue-100">
              <Clock className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">
                Duration
              </span>
            </div>
            <div className="text-2xl font-bold text-blue-700 ml-2">
              {formatDuration(routeSummary.durationHrs)}
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <span className="text-sm font-medium text-foreground">
            Route Points
          </span>
          <div className="flex flex-wrap gap-2">
            {routeSummary.path.map((point, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-xs bg-purple-50 text-purple-700 border-purple-200"
              >
                {point.lat.toFixed(3)}, {point.lon.toFixed(3)}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
