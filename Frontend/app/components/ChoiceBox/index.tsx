"use client";


type ChoiceBoxProps = {
  title: string;
  isSelected?: boolean;
  onClick?: () => void;
  description?: string;
  price?: number;
};

export default function Choicebox({
    title,
    isSelected = false,
    description,
    price,
    onClick 
}: ChoiceBoxProps) {
    function handleOnClick() {
        onClick?.();
    }
    return (
        <button
            type="button"
            onClick={handleOnClick}
            className={`
                relative w-full text-left
                rounded-xl border p-4
                flex items-start
                bg-indigo-50
                min-h-35
                min-w-75
                ${isSelected ? "border-indigo-600" : "border-indigo-200"}
            `}
        >
            {isSelected && (
                <span
                    className={`
                        mr-2 mt-0.5 flex h-5 w-5 items-center justify-center
                        rounded-full border
                        ${isSelected ? "bg-indigo-700 border-indigo-700" : "border-indigo-300 bg-white"}
                    `}
                >
                    {isSelected && (
                        <svg
                            viewBox="0 0 20 20"
                            className="h-3 w-3 text-white"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.3"
                        >
                            <path d="M5 10.5 8.2 14 15 6" />
                        </svg>
                    )}
                </span>
            )}

            <div className={`flex flex-col space-y-1 ${isSelected ? "" : "pl-6"}`}>
                <p className="font-semibold tracking-wide text-gray-900 uppercase">
                    {title}
                </p>
                {price ? (
                    <div>
                        Total Amount
                        <p className="tracking-wide font-bold">
                            {price}
                        </p>
                    </div>
                ) : (
                    <p className="tracking-wide text-gray-900">
                        {description}
                    </p>)
                }
            </div>
        </button>
    );
}