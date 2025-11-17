class AreaDto {
    id: number;
    coverageAreaId: number;
    name: string;
    description: string;
};

export class CoverageAreaDto {
    id: number;
    name: string;
    areas: AreaDto[];
}