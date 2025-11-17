"use client";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import ChoiceBox from "../../components/ChoiceBox"
import { Area, CoverageResponse, getCoverageAreaDetails } from "../../api/coverageArea.api";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { addDays } from "../../utils/date";

type CoverageProps = {
    selectedCoverage: CoverageResponse | null;
    setSelectedCoverage:  Dispatch<SetStateAction<CoverageResponse | null>>;
    selectedArea: Area | null;
    setSelectedArea: Dispatch<SetStateAction<Area | null>>;
    startDate: Date | null;
    setStartDate: Dispatch<SetStateAction<Date | null>>;
    endDate: Date | null;
    setEndDate: Dispatch<SetStateAction<Date | null>>;
}

export default function Coverage({
    selectedCoverage,
    setSelectedCoverage,
    selectedArea,
    setSelectedArea,
    startDate,
    setStartDate,
    endDate,
    setEndDate
}: CoverageProps) {
    const [coverageList, setCoverageList] = useState<CoverageResponse[]>([]);
    const [areaList, setAreaList] = useState<Area[]>([]);

    function handleClickCoverage(id: number) {
        let coverage = coverageList.find(c => c.id === id)
        if(coverage) {
            setSelectedCoverage({
                id: coverage.id,
                name: coverage.name,
                maxDays: coverage.maxDays,
                areas: coverage.areas
            });
            setAreaList(coverage.areas);
            setSelectedArea(coverage.areas[0]);
        }
    }

    function handleClickArea(id: number) {
        let area = areaList.find(a => a.id === id)
        if(area) {
            setSelectedArea(area);
        }
    }

    useEffect(() => {
        getCoverageAreaDetails().then((res) => {
            setCoverageList(res);
            setSelectedCoverage(res?.[0]);
            setAreaList(res?.[0].areas);
            setSelectedArea(res?.[0].areas[0]);
        });
    }, []);

    return (
        <>
            <p>Select Coverage and Area of Travel</p>  
            <div>
                <p className="pb-4">Choose Coverage</p>
                <div className="flex flex-column gap-8">
                    {coverageList.map(coverage => (
                        <ChoiceBox
                            key={coverage.id}
                            title={coverage.name}
                            isSelected={selectedCoverage?.id === coverage.id}
                            onClick={()=>handleClickCoverage(coverage.id)}
                        />
                    ))}
                </div>
            </div>

            <div>
                <p className="pb-4">Area of Travel</p>
                <div className="flex flex-column gap-8">
                    {areaList.map(area => (
                        <ChoiceBox
                            key={area.id}
                            title={area.name}
                            isSelected={selectedArea?.id === area.id}
                            description={area.description}
                            onClick={()=>handleClickArea(area.id)}
                        />
                    ))}
                </div>
            </div>

            <div>
                <p className="pb-4">Your Journey Time</p>
                <div className="flex gap-4">
                    <div>
                        <p className="pb-2 text-sm">Start Date</p>
                        <DatePicker
                            selected={startDate}
                            onChange={(d) => setStartDate(d)}
                            minDate={new Date()}
                            placeholderText="Select start date"
                            className="border p-2 rounded-lg text-black"
                        />
                    </div>

                    <div>
                        <p className="pb-2 text-sm">End Date</p>
                        <DatePicker
                            selected={endDate}
                            onChange={(d) => setEndDate(d)}
                            minDate={startDate ?? new Date()}
                            maxDate={startDate && selectedCoverage ? 
                                addDays(startDate, selectedCoverage.maxDays) : undefined}
                            placeholderText="Select end date"
                            className="border p-2 rounded-lg text-black"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
