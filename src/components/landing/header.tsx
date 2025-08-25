import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/lib/constants";
import { Shield, Menu } from "lucide-react";
import Link from "next/link";

export function Header({
	showRightButton = false,
}: {
	showRightButton?: boolean;
}) {
	return (
		<header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex h-16 items-center justify-between">
					<div className="flex items-center space-x-2">
						{
							<Link href={"/"} className="flex items-center space-x-2">
								<Shield className="h-8 w-8 text-primary" />
								<span className="text-xl font-bold">{APP_NAME}</span>
							</Link>
						}
					</div>

					<nav className="hidden md:flex items-center space-x-8">
						<a
							href="/#features"
							className="text-sm font-medium hover:text-primary transition-colors"
						>
							Features
						</a>
						<a
							href="/#dashboard"
							className="text-sm font-medium hover:text-primary transition-colors"
						>
							Dashboard
						</a>
						<Link
							href={"/supplier-assessment"}
							className="text-sm font-medium hover:text-primary transition-colors"
						>
							Supplier Assessment
						</Link>
					</nav>

					<div className="flex items-center">
						{showRightButton && (
							<Button asChild>
								<Link href="/dashboard">Get Started</Link>
							</Button>
						)}
						<Button variant="ghost" size="icon" className="md:hidden">
							<Menu className="h-5 w-5" />
						</Button>
					</div>
				</div>
			</div>
		</header>
	);
}
