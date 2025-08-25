import { Header } from "@/components/landing/header";
import React, { ReactNode } from "react";

function SupplierAssessmentLayout({ children }: { children: ReactNode }) {
	return (
		<>
			<Header showRightButton={false} />
			{children}
		</>
	);
}

export default SupplierAssessmentLayout;
