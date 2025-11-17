
import { CustomerDetailsRequest, CustomerDetailsResponse } from '@/app/api/customer.api';
import React, { SetStateAction } from 'react';

type CustomerDetailsProps = {
    setCustomerDetails: React.Dispatch<SetStateAction<CustomerDetailsRequest | CustomerDetailsResponse | null>>;
    formRef: React.RefObject<HTMLFormElement | null>;
    onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export default function CustomerDetails({
    setCustomerDetails,
    formRef,
    onSubmit
}: CustomerDetailsProps) {

    function handleInputChange<K extends keyof CustomerDetailsRequest>(field: K, value: CustomerDetailsRequest[K]) {
        setCustomerDetails((prev) => ({
            ...((prev ?? ({} as CustomerDetailsRequest))),
            [field]: value,
        }));
    }

    return (
        <>
            <p>Fill in your details</p>
            <form
                ref={formRef}
                onSubmit={onSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 w-full"
            >
                <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">
                        Name as per NRIC
                    </label>
                    <input
                        type="text"
                        placeholder="Name"
                        onChange={(e) => {
                            handleInputChange("name", e.target.value);
                        }}
                        className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">
                        Mobile
                    </label>
                    <input
                        type="tel"
                        placeholder="XXX-XXX XXXX"
                        onChange={(e) => {
                            handleInputChange("mobile", e.target.value);
                        }}
                        className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">
                        NRIC
                    </label>
                    <input
                        type="number"
                        placeholder="XXXXXX-XX-XXXX"
                        maxLength={12}
                        onChange={(e) => {
                            handleInputChange("nric", Number(e.target.value));
                        }}
                        className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        placeholder="Enter Email Address"
                        onChange={(e) => {
                            handleInputChange("email", e.target.value);
                        }}
                        className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black"
                        required
                    />
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-900 mb-1">
                            Address
                        </label>
                        <input
                            type="text"
                            placeholder="Address Line 1"
                            onChange={(e) => {
                                handleInputChange("addressLine1", e.target.value);
                            }}
                            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black"
                            required
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            placeholder="Address Line 2 (Optional)"
                            onChange={(e) => {
                                handleInputChange("addressLine2", e.target.value);
                            }}
                            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black"
                        />
                    </div>

                    <div>
                        <input
                            type="number"
                            placeholder="Post Code"
                            onChange={(e) => {
                                handleInputChange("postcode", e.target.value);
                            }}
                            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black"
                            required
                        />
                    </div>
                </div>
                
            </form>
        </>
    )
}
