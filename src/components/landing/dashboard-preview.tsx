import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowUpRight, AlertCircle, CheckCircle, Clock } from "lucide-react";
import Link from "next/link";

export function DashboardPreview() {
  return (
    <section className="py-20 lg:py-32 bg-muted/30" id="dashboard">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Interactive Risk Assessment Dashboard
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get real-time insights into your supply chain health with our
            comprehensive monitoring and scenario testing platform.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="shadow-2xl border-0">
            <CardHeader className="bg-card border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">
                    Supply Chain Command Center
                  </CardTitle>
                  <CardDescription>
                    Real-time monitoring and risk assessment
                  </CardDescription>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-accent text-accent-foreground"
                >
                  Live Data
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Risk Overview */}
                <div className="lg:col-span-2 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">
                      Current Risk Assessment
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <Card className="border-destructive/20 bg-destructive/5">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <AlertCircle className="h-5 w-5 text-destructive" />
                            <span className="font-medium">High Risk</span>
                          </div>
                          <p className="text-2xl font-bold text-destructive mt-2">
                            3
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Critical suppliers
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="border-accent/20 bg-accent/5">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <Clock className="h-5 w-5 text-accent" />
                            <span className="font-medium">Medium Risk</span>
                          </div>
                          <p className="text-2xl font-bold text-accent mt-2">
                            7
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Monitoring closely
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="border-green-500/20 bg-green-500/5">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="h-5 w-5 text-green-600" />
                            <span className="font-medium">Low Risk</span>
                          </div>
                          <p className="text-2xl font-bold text-green-600 mt-2">
                            24
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Stable suppliers
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">
                      Supply Chain Resilience Score
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">
                          Overall Resilience
                        </span>
                        <span className="text-sm text-muted-foreground">
                          78%
                        </span>
                      </div>
                      <Progress value={78} className="h-2" />

                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">
                          Geographic Diversity
                        </span>
                        <span className="text-sm text-muted-foreground">
                          85%
                        </span>
                      </div>
                      <Progress value={85} className="h-2" />

                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">
                          Supplier Reliability
                        </span>
                        <span className="text-sm text-muted-foreground">
                          72%
                        </span>
                      </div>
                      <Progress value={72} className="h-2" />
                    </div>
                  </div>
                </div>

                {/* Recent Alerts */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Recent Alerts</h3>
                  <div className="space-y-3">
                    <Card className="border-destructive/20">
                      <CardContent className="p-3">
                        <div className="flex items-start space-x-2">
                          <AlertCircle className="h-4 w-4 text-destructive mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">
                              Port Congestion
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Shanghai - 2 days delay expected
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-accent/20">
                      <CardContent className="p-3">
                        <div className="flex items-start space-x-2">
                          <Clock className="h-4 w-4 text-accent mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">Weather Alert</p>
                            <p className="text-xs text-muted-foreground">
                              Typhoon approaching Taiwan
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-green-500/20">
                      <CardContent className="p-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">
                              Route Optimized
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Alternative path secured
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button size="lg" className="text-lg px-8 py-3" asChild>
                  <Link href="/dashboard">
                    Explore Full Dashboard
                    <ArrowUpRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
