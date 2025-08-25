import { Header } from "@/components/landing/header";
import React, { ReactNode } from "react";

function DashboardLayout({ children }: { children: ReactNode }) {
	return (
		<>
			<Header showRightButton={false} />
			{children}
		</>
	);
}

export default DashboardLayout;
