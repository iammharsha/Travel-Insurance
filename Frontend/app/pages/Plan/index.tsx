import { Area, CoverageResponse } from "@/app/api/coverageArea.api";
import { getPriceListByCoverageAreaId, PriceResponse } from "@/app/api/price.api";
import ChoiceBox from "@/app/components/ChoiceBox";
import { Dispatch, SetStateAction, useEffect, useState } from "react"

type PlanProps = {
    coverageAreaId: number;
    coverage: CoverageResponse;
    area: Area;
    startDate: Date;
    endDate: Date;
    selectedPlanCoverage: PriceResponse | null;
    setSelectedPlanCoverage: Dispatch<SetStateAction<PriceResponse | null>>;
};

export default function Plan({
    coverageAreaId,
    coverage,
    area,
    startDate,
    endDate,
    selectedPlanCoverage,
    setSelectedPlanCoverage
}: PlanProps) {
    const [priceList, setPriceList] = useState<PriceResponse[]>([]);

    function handleClickPrice(price: PriceResponse) {
        setSelectedPlanCoverage(price);
    }

    useEffect(() => {
        getPriceListByCoverageAreaId(coverageAreaId).then(res => {
            setPriceList(res);
        })
    }, []);

    return( 
        <>
            <p>Plan Details</p>  
            <div>
                <p className="pb-4">Choose Plan</p>
                <div className="flex flex-column gap-8">
                    {priceList.map(price => (
                        <ChoiceBox
                            key={price.id}
                            title={price.planName}
                            price={price.price}
                            isSelected={selectedPlanCoverage?.id === price.id}
                            onClick={()=>handleClickPrice(price)}
                        />
                    ))}
                </div>
            </div>

            <div>
                <p>Coverage: <span className="font-bold">{coverage?.name}</span></p>
                <p>Area of travel: <span className="font-bold">{area?.description}</span></p>
                <p>Start Date: <span className="font-bold">{startDate?.toISOString().split("T")[0]}</span></p>
                <p>End Date: <span className="font-bold">{endDate?.toISOString().split("T")[0]}</span></p>
            </div>
        </>
    )
}