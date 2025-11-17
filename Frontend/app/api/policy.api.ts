import config from "../constants/config";

export type PolicyRequest = {
    customerId: number;
	planId: number;
	coverageAreaId: number;
	startDate: string;
	endDate: string;
	premium: number;
}

export type PolicyResponse = PolicyRequest & {
    policyNumber: string;
}

export async function createPolicy(
    policyDetails: PolicyRequest
): Promise<PolicyResponse> {
    const res = await fetch(
        `${config.API_BASE_URL}/policy`,
        {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(policyDetails)
        }
    );

    if (!res.ok) {
        let errorBody = await res.json();
        // You can improve error handling later
        throw new Error(`Failed to issue policy due to following reason(s) :( ${errorBody.message})`);
    }

    return res.json();
}