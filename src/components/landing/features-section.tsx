import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Activity,
  Brain,
  Target,
  AlertTriangle,
  BarChart3,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Real-time Monitoring",
    description:
      "Continuous surveillance of global supply chains with instant alerts for potential disruptions and vulnerabilities.",
  },
  {
    icon: Brain,
    title: "Multi-Agent AI System",
    description:
      "Advanced AI agents working collaboratively to analyze complex supply chain networks and identify hidden risks.",
  },
  {
    icon: Target,
    title: "Scenario Testing",
    description:
      "Interactive dashboard for simulating various disruption scenarios and testing resilience strategies.",
  },
  {
    icon: AlertTriangle,
    title: "Vulnerability Detection",
    description:
      "Proactive identification of geopolitical risks, supplier dependencies, and potential delay factors.",
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description:
      "Machine learning models that forecast supply chain disruptions before they impact your operations.",
  },
  {
    icon: Zap,
    title: "Automated Recommendations",
    description:
      "AI-generated strategies for building more resilient and adaptable supply chain networks.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 lg:py-32" id="features">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Comprehensive Supply Chain Intelligence
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered platform provides end-to-end visibility and
            intelligence for modern supply chain management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-border hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
