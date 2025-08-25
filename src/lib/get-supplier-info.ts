import { HumanMessage } from "@langchain/core/messages";
import { searchRetrievalModel } from "./agents/agent";

export async function getSupplierInfo(name: string) {
	return await searchRetrievalModel.invoke([
		new HumanMessage(
			`You are a supply chain risk intelligence assistant.  
Your task is to perform a web search for a supplier and assess its risk profile.  

### Input:
Supplier Name: ${name}

### Steps:
1. Search the web for:
   - Supplier's official website and landing page.
   - Company details (HQ location, regions of operation, size, industry).
   - Financial stability (recent news, ratings, bankruptcies, funding).
   - Compliance and reputation (legal cases, sanctions, ESG violations).
   - Recent disruptions (strikes, natural disasters, cyberattacks, trade restrictions).
   - Customer reviews or performance ratings.
2. Based on findings, calculate **risk factors**:
   - Geopolitical Risk (Low/Medium/High).
   - Financial Risk (Low/Medium/High).
   - Operational Risk (Low/Medium/High).
   - Supply Dependence Risk (Low/Medium/High).
   - ESG/Compliance Risk (Low/Medium/High).
3. Provide an **overall risk score** (1-5, where 1 = Very Low Risk, 5 = Very High Risk).
4. Suggest **3 alternate suppliers** in the same domain/industry, with a short description of why they could be alternatives.
5. Output the results strictly in the following JSON format.

### JSON Output Format:
{
  "supplier": {
    "name": "string",
    "website": "string",
    "industry": "string",
    "hqLocation": "string",
    "summary": "short description"
  },
  "riskAssessment": {
    "geopolitical": "Low | Medium | High",
    "financial": "Low | Medium | High",
    "operational": "Low | Medium | High",
    "dependence": "Low | Medium | High",
    "esgCompliance": "Low | Medium | High",
    "overallRiskScore": 1-5
  },
  "riskAlerts": [
    {
      "level": "Low | Medium | High",
      "description": "string"
    }
  ],
  "recommendations": [
    "string"
  ],
  "alternateSuppliers": [
    {
      "name": "string",
      "website": "string",
      "reason": "string"
    }
  ]
}
			`
		),
	]);
}
