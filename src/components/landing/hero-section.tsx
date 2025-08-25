import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, TrendingUp, Globe } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
	return (
		<section className="relative bg-gradient-to-b from-muted to-background py-20 lg:py-32">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="max-w-4xl mx-auto text-center">
					<div className="flex justify-center mb-6">
						<div className="flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
							<Shield className="h-4 w-4" />
							<span>AI-Powered Supply Chain Intelligence</span>
						</div>
					</div>

					<h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
						Transform Your Supply Chain{" "}
						<span className="text-primary">Resilience</span> with AI
					</h1>

					<p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
						Real-time insights and predictive analytics for proactive risk
						management. Identify vulnerabilities, simulate disruptions, and
						build resilient strategies.
					</p>

					<div className="flex justify-center items-center">
						<Button size="lg" className="text-lg px-8 py-3" asChild>
							<Link href="/dashboard">
								Get Started
								<ArrowRight className="ml-2 h-5 w-5" />
							</Link>
						</Button>
					</div>

					<div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
						<div className="flex items-center gap-2">
							<Globe className="h-4 w-4" />
							<span>Global Coverage</span>
						</div>
						<div className="flex items-center gap-2">
							<TrendingUp className="h-4 w-4" />
							<span>Real-time Analytics</span>
						</div>
						<div className="flex items-center gap-2">
							<Shield className="h-4 w-4" />
							<span>Risk Mitigation</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
