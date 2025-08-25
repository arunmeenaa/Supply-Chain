export function getInitialSupplierInfo() {
	return {
		supplier: {
			name: "Foxconn",
			website: "www.foxconn.com",
			industry: "Electronics Manufacturing",
			hqLocation: "Tucheng District, New Taipei City, Taiwan",
			summary:
				"Foxconn Technology Group, also known as Hon Hai Precision Industry Co., Ltd., is a Taiwanese multinational electronics contract manufacturer and the world's largest electronics manufacturer [1, 2, 6]. It provides integrated design and manufacturing services for major global companies [1, 2, 4].",
		},
		riskAssessment: {
			geopolitical: "Medium",
			financial: "Low",
			operational: "Medium",
			dependence: "High",
			esgCompliance: "Medium",
			overallRiskScore: 3,
		},
		riskAlerts: [
			{
				level: "Medium",
				description:
					"Geopolitical risks due to operations in multiple countries, including China and India, where trade tensions and regulatory changes can impact operations [20, 23].",
			},
			{
				level: "Medium",
				description:
					"Operational risks related to labor practices and potential disruptions from natural disasters or cyberattacks [18].",
			},
			{
				level: "High",
				description:
					"High supply dependence due to Foxconn's significant role in the electronics supply chain, particularly for major companies like Apple [6].",
			},
			{
				level: "Medium",
				description:
					"ESG and compliance risks related to past labor issues and the need for ongoing monitoring of environmental and social governance practices [3].",
			},
		],
		recommendations: [
			"Diversify supply base to reduce dependence on Foxconn.",
			"Implement robust monitoring and auditing of Foxconn's ESG practices.",
			"Develop contingency plans to address potential disruptions from geopolitical events or operational incidents.",
		],
		alternateSuppliers: [
			{
				name: "Flex",
				website: "www.flex.com",
				reason:
					"A multinational electronics contract manufacturer with a global presence and diverse service offerings [6, 9].",
			},
			{
				name: "Jabil Inc.",
				website: "www.jabil.com",
				reason:
					"An American company providing electronics manufacturing services and solutions across various industries [9, 11].",
			},
			{
				name: "Pegatron Corporation",
				website: "www.pegatroncorp.com",
				reason:
					"A Taiwanese electronics manufacturing company specializing in consumer electronics, computing, and communication devices [8, 9].",
			},
		],
	};
}
