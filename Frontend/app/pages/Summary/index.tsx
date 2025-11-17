type CustomerSummary = {
  name: string;
  nationality: string;
  nric: string;
  mobile: string;
  email: string;
  address1: string;
  address2?: string;
  postcode: string;
};

type SummaryProps = {
  planName: string;
  coverageLabel: string;
  areaDescription: string;
  startDate: Date;
  endDate: Date;
  customer: CustomerSummary;
  totalAmount: number;
};

export default function Summary({
  planName,
  coverageLabel,
  areaDescription,
  startDate,
  endDate,
  customer,
  totalAmount,
}: SummaryProps) {
  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Titles */}
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">Travel Insurance</h1>
        <p className="text-lg text-gray-800">Summary</p>
      </header>

      {/* Card */}
      <div className="border border-gray-300 text-sm text-gray-900">
        {/* Your Plan Information */}
        <div className="border-b border-gray-300 bg-gray-50 px-4 py-3 font-semibold">
          Your Plan Information
        </div>

        {/* Plan / Coverage row */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-gray-300">
          <div className="border-r border-gray-300 px-4 py-3">
            <div className="font-semibold mb-1">Plan</div>
            <div>{planName}</div>
          </div>
          <div className="px-4 py-3">
            <div className="font-semibold mb-1">Coverage</div>
            <div>{coverageLabel}</div>
          </div>
        </div>

        {/* Area of Travel row (full width) */}
        <div className="border-b border-gray-300 px-4 py-3">
          <div className="font-semibold mb-1">Area of Travel</div>
          <div className="leading-snug">{areaDescription}</div>
        </div>

        {/* Start / End date row */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-gray-300">
          <div className="border-r border-gray-300 px-4 py-3">
            <div className="font-semibold mb-1">Start Date</div>
            <div>{startDate.toISOString().split("T")[0]}</div>
          </div>
          <div className="px-4 py-3">
            <div className="font-semibold mb-1">End Date</div>
            <div>{endDate.toISOString().split("T")[0]}</div>
          </div>
        </div>

        {/* Insured Information header */}
        <div className="border-b border-gray-300 bg-gray-50 px-4 py-3 font-semibold">
          Insured Information
        </div>

        {/* Name / Nationality */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-gray-300">
          <div className="border-r border-gray-300 px-4 py-3">
            <div className="font-semibold mb-1">Name</div>
            <div>{customer.name}</div>
          </div>
          <div className="px-4 py-3">
            <div className="font-semibold mb-1">Nationality</div>
            <div>{customer.nationality}</div>
          </div>
        </div>

        {/* NRIC / Address 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-gray-300">
          <div className="border-r border-gray-300 px-4 py-3">
            <div className="font-semibold mb-1">NRIC</div>
            <div>{customer.nric}</div>
          </div>
          <div className="px-4 py-3">
            <div className="font-semibold mb-1">Address 1</div>
            <div>{customer.address1}</div>
          </div>
        </div>

        {/* Mobile / Address 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-gray-300">
          <div className="border-r border-gray-300 px-4 py-3">
            <div className="font-semibold mb-1">Mobile No.</div>
            <div>{customer.mobile}</div>
          </div>
          <div className="px-4 py-3">
            <div className="font-semibold mb-1">Address 2</div>
            <div>{customer.address2 || "-"}</div>
          </div>
        </div>

        {/* Email / Postcode */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-gray-300">
          <div className="border-r border-gray-300 px-4 py-3">
            <div className="font-semibold mb-1">Email</div>
            <div>{customer.email}</div>
          </div>
          <div className="px-4 py-3">
            <div className="font-semibold mb-1">Postcode</div>
            <div>{customer.postcode}</div>
          </div>
        </div>

        {/* Total amount bar */}
        <div className="flex items-center justify-between bg-indigo-900 text-white px-4 py-3 font-semibold">
          <span>Total Amount</span>
          <span>{totalAmount.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}