"use client";
import { FormEvent, useRef, useState } from "react";
import { Area, CoverageResponse } from "./api/coverageArea.api";
import Coverage from "./pages/Coverage";
import Plan from "./pages/Plan";
import { PriceResponse } from "./api/price.api";
import CustomerDetails from "./pages/CustomerDetails";
import { createCustomer, CustomerDetailsRequest, CustomerDetailsResponse } from "./api/customer.api";
import Summary from "./pages/Summary";
import { createPolicy } from "./api/policy.api";


export default function Home() {

	const [stepNumber, setStepNumber] = useState<number>(0);
	
	const [selectedCoverage, setSelectedCoverage] = useState<CoverageResponse | null>(null);
	const [selectedArea, setSelectedArea] = useState<Area | null>(null);
	const [startDate, setStartDate] = useState<Date | null>(new Date());
	const [endDate, setEndDate] = useState<Date | null>(null);
	const [selectedPlanCoverage, setSelectedPlanCoverage] = useState<PriceResponse | null>(null);
	const [customerDetails, setCustomerDetails] = useState<CustomerDetailsRequest | CustomerDetailsResponse | null>(null);
	const customerFormRef = useRef<HTMLFormElement | null>(null);

	function isCustomerDetailsValid(details: CustomerDetailsRequest | null): details is CustomerDetailsRequest {
		if(!details) {
			return false;
		}

		const { name, mobile, nric, email, addressLine1, postcode } = details;
		return Boolean(
			name?.trim() &&
			mobile?.trim() &&
			Number.isFinite(nric) &&
			email?.trim() &&
			addressLine1?.trim() &&
			postcode?.trim()
		);
	}

	function handleClickNext() {
		if(stepNumber === 0 && selectedCoverage && selectedArea && startDate && endDate) {
			setStepNumber(1);
		} else if(stepNumber === 1 && selectedPlanCoverage) {
			setStepNumber(2);
		} else if(stepNumber === 2) {
			customerFormRef.current?.requestSubmit();
		} else if(stepNumber === 3) {
			handleCreatePolicy();
		} else {
			alert("Please make sure all the fields are filled");
		}
	}

	function handleClickBack() {
		setStepNumber(prev => prev <= 0 ? 0 : prev - 1 );
	}

	function handleCustomerDetailsSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		if(isCustomerDetailsValid(customerDetails as CustomerDetailsRequest)) {
			createCustomer(customerDetails as CustomerDetailsRequest).then(res => {
				setCustomerDetails(res);
				setStepNumber(3);
			}).catch(err=>{
				alert(err);
			});
		} else {
			alert("Please make sure all the fields are filled");
		}
	}

	function handleCreatePolicy() {
		if(selectedPlanCoverage && selectedArea && selectedCoverage && customerDetails) { 
			createPolicy({
				planId: selectedPlanCoverage?.planId,
				customerId: (customerDetails as CustomerDetailsResponse).id,
				coverageAreaId: selectedArea.coverageAreaId,
				startDate: startDate?.toISOString() as string,
				endDate: endDate?.toISOString() as string,
				premium: selectedPlanCoverage.price
			}).then(_res => {
				alert("Policy Issued Successfully!");
				setTimeout(() => {
					reset();
				}, 5000)
			}).catch(err => {
				alert(`Policy Issue Failed due to following reason ${err}`);
			})
		}
	}

	function reset() {
		setStepNumber(0);
		setSelectedCoverage(null);
		setSelectedArea(null);
		setStartDate(null);
		setEndDate(null);
		setSelectedPlanCoverage(null);
		setCustomerDetails(null);
	}

	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
			<main className="flex min-h-screen w-full flex-col items-center justify-start gap-12 py-20 px-16 sm:items-start">
				<p className="text-lg">Travel Insurance</p>
				{stepNumber === 0 && (
					<Coverage
						selectedCoverage={selectedCoverage}
						setSelectedCoverage={setSelectedCoverage}
						selectedArea={selectedArea}
						setSelectedArea={setSelectedArea}
						startDate={startDate}
						setStartDate={setStartDate}
						endDate={endDate}
						setEndDate={setEndDate}
					/>
				)}
				{stepNumber === 1 && selectedArea && (
					<Plan 
						coverageAreaId={selectedArea.coverageAreaId}
						coverage={selectedCoverage!}
						area={selectedArea}
						startDate={startDate!}
						endDate={endDate!}
						selectedPlanCoverage={selectedPlanCoverage}
						setSelectedPlanCoverage={setSelectedPlanCoverage}
					/>
				)}
				{stepNumber === 2 && (
					<CustomerDetails 
						setCustomerDetails={setCustomerDetails}
						formRef={customerFormRef}
						onSubmit={handleCustomerDetailsSubmit}
					/>
				)}

				{stepNumber === 3 && selectedCoverage && selectedArea && selectedPlanCoverage && customerDetails && startDate && endDate && (
					<Summary
						planName={selectedPlanCoverage.planName}
						coverageLabel={selectedCoverage.name}
						areaDescription={selectedArea.description}
						startDate={startDate}
						endDate={endDate}
						customer={{
							name: customerDetails.name,
							nationality: "Malaysia",
							nric: (customerDetails as CustomerDetailsResponse).nric,
							mobile: customerDetails.mobile,
							email: customerDetails.email,
							address1: customerDetails.addressLine1,
							address2: customerDetails.addressLine2,
							postcode: customerDetails.postcode,
						}}
						totalAmount={selectedPlanCoverage.price}
					/>
				)}

				<div className={`flex flex-row w-full gap-4 ${stepNumber === 0 ? "justify-end": "justify-between"}`}>
					{stepNumber !== 0 && (
						<button
							type="button"
							onClick={handleClickBack}
							className={`
								relative text-center
								rounded-lg  p-4
								flex justify-center
								bg-indigo-600
								min-w-40
								min-h-12
							`}
						>
							<p className="text-white">
								Back
							</p>
							
						</button>
					)}
					
					<button
						type="button"
						onClick={handleClickNext}
						className={`
							relative text-center
							rounded-lg  p-4
							flex justify-center
							bg-indigo-600
							min-w-40
							min-h-12
						`}
					>
						<p className="text-white">
							Next
						</p>
						
					</button>
				</div>
			</main>
		</div>
	);
}
