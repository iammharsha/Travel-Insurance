import config from "../constants/config";

export type CustomerDetailsRequest = {
    name: string;
    mobile: string;
    nric: number;
    email: string;
    addressLine1: string;
    addressLine2: string;
    postcode: string;
}

export type CustomerDetailsResponse = {
    id: number;
    name: string;
    mobile: string;
    nric: string;
    email: string;
    addressLine1: string;
    addressLine2: string;
    postcode: string;
}

export async function createCustomer(
    customerDetails: CustomerDetailsRequest
): Promise<CustomerDetailsResponse> {
    const res = await fetch(
        `${config.API_BASE_URL}/customer`,
        {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(customerDetails)
        }
    );

    if (!res.ok) {
        let errorBody = await res.json();
        // You can improve error handling later
        throw new Error(`Failed to create customer due to following reason(s) :( ${errorBody.message.join(', ')})`);
    }

    return res.json();
}