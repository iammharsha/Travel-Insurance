import config from "../constants/config";

export type PriceResponse = {
    id: number;
    planId: number;
    planName: string;
    coverageAreaId: number;
    price: number;
};

export async function getPriceListByCoverageAreaId(
    coverageAreaId: number
): Promise<PriceResponse[]> {
    const res = await fetch(
        `${config.API_BASE_URL}/price?coverageAreaId=${coverageAreaId}`,
        {
            method: "GET",
        }
    );

    if (!res.ok) {
        // You can improve error handling later
        throw new Error(`Failed to fetch price (${res.status})`);
    }

    return res.json();
}