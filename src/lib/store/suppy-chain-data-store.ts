import { create } from "zustand";

export interface DataSource {
	source: string;
	description?: string;
	destination?: string;
}

export type ShipmentRiskReport = {
	riskScore: {
		value: number;
		level: "Low" | "Moderate" | "High";
	};
	riskAlerts: {
		level: "Low" | "Medium" | "High";
		region: string;
		description: string;
	}[];
	recommendations: string[];
	routeSummary: {
		distanceKm: number;
		durationHrs: number;
		path: {
			lat: number;
			lon: number;
		}[];
	};
	dataSources: DataSource[];
};

interface SupplyChainState {
	data: ShipmentRiskReport | null;
	setData: (data: ShipmentRiskReport) => void;
	loading: boolean;
	setLoading: (state: boolean) => void;
}

export const useSupplyChainStore = create<SupplyChainState>()((set) => ({
	data: null,
	loading: false,
	setLoading(state) {
		set({
			loading: state,
		});
	},
	setData(data) {
		set({ data });
	},
}));
