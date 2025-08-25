import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Lightbulb } from "lucide-react";

interface RecommendationsProps {
  recommendations: string[];
}

export function Recommendations({ recommendations }: RecommendationsProps) {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Lightbulb className="h-5 w-5 text-yellow-600" />
          Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {recommendations.map((recommendation, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="p-1 rounded-full bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
              </div>
              <span className="text-sm text-foreground leading-relaxed">
                {recommendation}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
