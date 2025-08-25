"use client";

import { useRef, useState } from "react";
import { SearchInput } from "@/components/supplier/search-input";
import { LoadingBackdrop } from "@/components/supplier/loading-backdrop";
import { SupplierHeader } from "@/components/supplier/supplier-header";
import { RiskAssessment } from "@/components/supplier/risk-assessment";
import { Recommendations } from "@/components/supplier/recommendations";
import { AlternateSuppliers } from "@/components/supplier/alternate-suppliers";
import { EmptyState } from "@/components/supplier/empty-state";
import { getInitialSupplierInfo } from "@/lib/initial-suppiler-info";
import { toast } from "sonner";

export interface SupplierInfo {
	supplier: Supplier;
	riskAssessment: RiskAssessment;
	riskAlerts: RiskAlert[];
	recommendations: string[];
	alternateSuppliers: AlternateSupplier[];
}

export interface AlternateSupplier {
	name: string;
	website: string;
	reason: string;
}

export interface RiskAlert {
	level: string;
	description: string;
}

export interface RiskAssessment {
	geopolitical: string;
	financial: string;
	operational: string;
	dependence: string;
	esgCompliance: string;
	overallRiskScore: number;
}

export interface Supplier {
	name: string;
	website: string;
	industry: string;
	hqLocation: string;
	summary: string;
}

export default function SupplierInfoPage() {
	const [isLoading, setIsLoading] = useState(false);
	const [supplierData, setSupplierData] = useState<SupplierInfo | null>(null);
	const [searchQuery, setSearchQuery] = useState("");
	const [noResults, setNoResults] = useState(false);
	const abortControllerRef = useRef<AbortController>(null);
	const timeoutRef = useRef<NodeJS.Timeout | null>(null);

	const handleSearch = async (query: string) => {
		setSearchQuery(query);
		setIsLoading(true);
		setNoResults(false);

		abortControllerRef.current = new AbortController();

		timeoutRef.current = setTimeout(() => {
			abortControllerRef.current?.abort();
			setSupplierData(getInitialSupplierInfo());
		}, 1000 * 60);

		try {
			const data = await fetchSupplierInfo(query, abortControllerRef.current);
			clearTimeout(timeoutRef.current);
			setSupplierData(data);
		} catch (error: any) {
			if (error.name === "AbortError") {
				return;
			}
			setNoResults(true);
			toast.error(
				error?.message ?? "Failed to assess the supplier, please try later."
			);
		} finally {
			setIsLoading(false);
		}
	};

	const handleClearSearch = () => {
		setSearchQuery("");
		setSupplierData(null);
		setNoResults(false);
	};

	return (
		<div className="min-h-screen bg-background">
			<LoadingBackdrop isVisible={isLoading} />

			<div className="container mx-auto px-4 py-8 max-w-7xl">
				<div className="mb-8">
					<h1 className="text-3xl font-bold text-foreground mb-2">
						Supplier Information
					</h1>
					<p className="text-muted-foreground">
						Search and view detailed supplier information, risk assessments, and
						recommendations.
					</p>
				</div>

				<div className="mb-8">
					<SearchInput onSearch={handleSearch} />
				</div>

				{!supplierData && !noResults && !searchQuery && (
					<EmptyState
						icon="search"
						title="Search for Supplier Information"
						description="Enter a supplier name or company to view detailed information, risk assessments, and recommendations."
						className="min-h-[400px]"
					/>
				)}

				{noResults && (
					<EmptyState
						icon="file"
						title="No Supplier Found"
						description={`No supplier information found for "${searchQuery}". Please try a different search term.`}
						actionLabel="Clear Search"
						onAction={handleClearSearch}
						className="min-h-[400px]"
					/>
				)}

				{supplierData && (
					<div className="space-y-8">
						<SupplierHeader supplier={supplierData.supplier} />

						<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
							<RiskAssessment
								riskAssessment={supplierData.riskAssessment}
								riskAlerts={supplierData.riskAlerts}
							/>
							<Recommendations recommendations={supplierData.recommendations} />
						</div>

						<AlternateSuppliers suppliers={supplierData.alternateSuppliers} />
					</div>
				)}
			</div>
		</div>
	);
}

async function fetchSupplierInfo(q: string, abortController: AbortController) {
	const res = await fetch(`/api/supplier-info?q=${q}`, {
		signal: abortController.signal,
	});

	if (!res.ok) {
		const text = await res.text();
		throw new Error(text ?? "Failed to the supplier assessment.");
	}

	return await res.json();
}
