"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Search, FileX, AlertCircle } from "lucide-react";

interface EmptyStateProps {
	icon?: "search" | "file" | "alert";
	title: string;
	description: string;
	actionLabel?: string;
	onAction?: () => void;
	className?: string;
}

const iconMap = {
	search: Search,
	file: FileX,
	alert: AlertCircle,
};

export function EmptyState({
	icon = "search",
	title,
	description,
	actionLabel,
	onAction,
	className = "",
}: EmptyStateProps) {
	const IconComponent = iconMap[icon];

	return (
		<Card
			className={`flex flex-col items-center justify-center p-8 text-center ${className}`}
		>
			<div className="mb-4 rounded-full bg-muted p-4">
				<IconComponent className="h-8 w-8 text-muted-foreground" />
			</div>
			<h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
			<p className="mb-6 max-w-sm text-sm text-muted-foreground">
				{description}
			</p>
			{actionLabel && onAction && (
				<Button onClick={onAction} variant="outline">
					{actionLabel}
				</Button>
			)}
		</Card>
	);
}
