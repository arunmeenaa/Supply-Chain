import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { RouteSelector } from "@/components/dashboard/route-selector";
import { SupplyChainData } from "@/components/dashboard/supply-chain-data";

export default function SupplyChainDashboard() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <DashboardHeader />
        <RouteSelector />
        <SupplyChainData />
      </div>
    </div>
  );
}
