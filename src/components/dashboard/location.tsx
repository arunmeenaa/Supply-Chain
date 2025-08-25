"use client";

import { useState, useEffect, useCallback } from "react";
import { Check, ChevronsUpDown, Loader2, MapPin } from "lucide-react";
import { cn, debounce } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/components/ui/command";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";

export interface Location {
	place_id: number;
	licence: string;
	osm_type: string;
	osm_id: number;
	lat: string;
	lon: string;
	class: string;
	type: string;
	place_rank: number;
	importance: number;
	addresstype: string;
	name: string;
	display_name: string;
	address: Address;
	boundingbox: string[];
}

export interface Address {
	country: string;
	country_code: string;
}

interface LocationComboboxProps {
	value?: Location | null;
	onSelect: (location: Location | null) => void;
	placeholder?: string;
	label?: string;
}

export function LocationInput({
	value,
	onSelect,
	placeholder = "Search location...",
	label,
}: LocationComboboxProps) {
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [locations, setLocations] = useState<Location[]>([]);
	const [loading, setLoading] = useState(false);

	// Debounced search function
	const debouncedSearch = useCallback(
		debounce(async (searchQuery: string) => {
			if (searchQuery.length < 2) {
				setLocations([]);
				setLoading(false);
				return;
			}

			try {
				const response = await fetch(
					`/api/location?q=${encodeURIComponent(searchQuery)}`
				);
				if (response.ok) {
					const data = await response.json();
					setLocations(data);
				}
			} catch (error) {
				console.error("Failed to fetch locations:", error);
				setLocations([]);
			} finally {
				setLoading(false);
			}
		}, 300),
		[]
	);

	useEffect(() => {
		if (query) {
			setLoading(true);
			debouncedSearch(query);
		} else {
			setLocations([]);
			setLoading(false);
		}
	}, [query, debouncedSearch]);

	const displayValue = value ? value?.display_name?.split(",")?.[0] : "";

	return (
		<div className="space-y-2">
			{label && (
				<label className="text-sm font-medium text-foreground">{label}</label>
			)}
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						role="combobox"
						aria-expanded={open}
						className="w-full justify-between bg-transparent"
					>
						<div className="flex items-center gap-2 truncate">
							<MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
							<span className="truncate">{displayValue || placeholder}</span>
						</div>
						<ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
					</Button>
				</PopoverTrigger>
				<PopoverContent className="w-full p-0" align="start">
					<Command shouldFilter={false}>
						<CommandInput
							placeholder={placeholder}
							value={query}
							onValueChange={setQuery}
						/>
						<CommandList>
							{loading && (
								<div className="flex items-center justify-center p-4">
									<Loader2 className="h-4 w-4 animate-spin" />
									<span className="ml-2 text-sm text-muted-foreground">
										Searching...
									</span>
								</div>
							)}
							{!loading && query.length >= 2 && locations.length === 0 && (
								<CommandEmpty>No locations found.</CommandEmpty>
							)}
							{!loading && locations.length > 0 && (
								<CommandGroup>
									{locations.map((location) => (
										<CommandItem
											key={location.place_id}
											value={location.place_id.toString()}
											onSelect={() => {
												onSelect(location);
												setOpen(false);
												setQuery("");
											}}
										>
											<Check
												className={cn(
													"mr-2 h-4 w-4",
													value?.place_id === location.place_id
														? "opacity-100"
														: "opacity-0"
												)}
											/>
											<div className="flex flex-col">
												<span className="font-medium">
													{location?.display_name?.split(",")?.[0]}
												</span>
												<span className="text-xs text-muted-foreground truncate">
													{location?.display_name?.split(",")?.[0]}
												</span>
											</div>
										</CommandItem>
									))}
								</CommandGroup>
							)}
						</CommandList>
					</Command>
				</PopoverContent>
			</Popover>
		</div>
	);
}
