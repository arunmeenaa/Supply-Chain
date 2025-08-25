import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, TrendingUp, Globe } from "lucide-react"

export function DashboardHeader() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Supply Chain Assessment</h1>
        <p className="text-muted-foreground">Real-time monitoring and risk analysis for your supply chain operations</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-border">
          <CardContent className="flex items-center p-6">
            <Activity className="h-8 w-8 text-primary" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Active Routes</p>
              <p className="text-2xl font-bold text-foreground">12</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="flex items-center p-6">
            <TrendingUp className="h-8 w-8 text-primary" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Performance</p>
              <div className="flex items-center gap-2">
                <p className="text-2xl font-bold text-foreground">94%</p>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  +2.1%
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="flex items-center p-6">
            <Globe className="h-8 w-8 text-primary" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Global Coverage</p>
              <p className="text-2xl font-bold text-foreground">45 Countries</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
