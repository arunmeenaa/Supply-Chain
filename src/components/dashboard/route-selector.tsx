"use client";

import { useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight, Search } from "lucide-react";
import { Location, LocationInput } from "./location";
import { useSupplyChainStore } from "@/lib/store/suppy-chain-data-store";
import { toast } from "sonner";
import { tryCatchAsync } from "@/lib/try-catch";
import { getInitialSupplyData } from "@/lib/initial-supply-data";
interface RouteSelectorProps {
	onRouteChange?: (
		source: Location | null,
		destination: Location | null
	) => void;
}

export function RouteSelector({ onRouteChange }: RouteSelectorProps) {
	const [source, setSource] = useState<Location | null>(null);
	const [destination, setDestination] = useState<Location | null>(null);
	const abortControllerRef = useRef<AbortController>(null);
	const timeoutRef = useRef<NodeJS.Timeout | null>(null);

	const setData = useSupplyChainStore((s) => s.setData);
	const setIsLoading = useSupplyChainStore((s) => s.setLoading);

	const handleAnalyzeRoute = async () => {
		onRouteChange?.(source, destination);
		// router.push(
		// 	`${pathname}?source_start=${source?.lat}&source_end=${source?.lon}&destination_start=${destination?.lat}&destination_end=${destination?.lon}`
		// );

		if (!source || !destination) {
			toast.error("Select source and destionation");
			return;
		}

		setIsLoading(true);

		abortControllerRef.current = new AbortController();

		timeoutRef.current = setTimeout(() => {
			abortControllerRef.current?.abort();
			setData(getInitialSupplyData());
		}, 1000 * 60);

		try {
			const searchParams = new URLSearchParams({
				sourceLat: source.lat,
				sourceLon: source.lon,
				destinationLat: destination.lat,
				destinationLon: destination.lon,
			});

			const res = await fetch(
				`/api/plan-best-route?${searchParams.toString()}`,
				{
					method: "GET",
					signal: abortControllerRef.current.signal,
				}
			);

			if (!res.ok) {
				const [text, error] = await tryCatchAsync(res.text());

				if (error) {
					return;
				}

				setIsLoading(false);

				toast.error(text ?? "Failed to analyze, please try again", {
					duration: 7000,
				});
			}

			const [data, error] = await tryCatchAsync(res.json());

			if (error) {
				return;
			}

			clearTimeout(timeoutRef.current);

			console.log("🚀 ~ fetchData ~ data:", data);

			setData(data);

			setIsLoading(false);
		} catch (error) {
			console.log(error);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<Card className="w-full">
			<CardHeader>
				<CardTitle className="flex items-center gap-2">
					<MapPin className="h-5 w-5 text-primary" />
					Route Selection
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="flex flex-col gap-4 lg:flex-row lg:items-end">
					<div className="flex-1">
						<LocationInput
							value={source}
							onSelect={setSource}
							placeholder="Search source location..."
							label="Source Location"
						/>
					</div>

					<div className="flex items-center justify-center md:px-2">
						<ArrowRight className="h-5 w-5 text-muted-foreground" />
					</div>

					<div className="flex-1">
						<LocationInput
							value={destination}
							onSelect={setDestination}
							placeholder="Search destination location..."
							label="Destination Location"
						/>
					</div>

					<Button
						onClick={handleAnalyzeRoute}
						className="md:w-auto"
						disabled={!source || !destination}
					>
						<Search className="mr-2 h-4 w-4" />
						Analyze Route
					</Button>
				</div>

				{(source || destination) && (
					<div className="mt-4 rounded-lg bg-muted/50 p-3">
						<div className="flex items-center justify-between text-sm">
							<span className="text-muted-foreground">Selected Route:</span>
							<span className="font-medium text-foreground">
								{source?.display_name.split(",")?.[0] || "Select source"} →{" "}
								{destination?.display_name.split(",")?.[0] ||
									"Select destination"}
							</span>
						</div>
					</div>
				)}
			</CardContent>
		</Card>
	);
}
