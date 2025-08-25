import { Header } from "@/components/landing/header";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { CTASection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";

export default function Home() {
	return (
		<div className="min-h-screen scroll-smooth">
			<Header showRightButton />
			<main>
				<HeroSection />
				<FeaturesSection />
				<DashboardPreview />
				<TestimonialsSection />
				<CTASection />
			</main>
			<Footer />
		</div>
	);
}
