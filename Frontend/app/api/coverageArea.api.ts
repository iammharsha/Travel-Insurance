import config from "../constants/config";

export type Area = {
    id: number;
    coverageAreaId: number;
    name: string;
    description: string;
}

export type CoverageResponse = {
    id: number;
    name: string;
    maxDays: number;
    areas: Area[];
};

export async function getCoverageAreaDetails(): Promise<CoverageResponse[]> {
    const res = await fetch(
        `${config.API_BASE_URL}/coverage`,
        {
            method: "GET",
        }
    );

    if (!res.ok) {
        // You can improve error handling later
        throw new Error(`Failed to fetch coverage (${res.status})`);
    }

    return res.json();
}