import { useRouter } from "next/navigation";

export default function ThankYouPage() {
  
  const router = useRouter();

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {

    router.refresh();
    window.location.href = '/';
  }

  return (
    <div className="flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-sm sm:p-10">

        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg
            className="h-8 w-8 text-green-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="mb-3 text-3xl font-bold tracking-tight text-gray-900">
          Thank You!
        </h1>

        <p className="mb-2 text-lg font-medium text-gray-700">
          Your order has been successfully booked.
        </p>

        <button
          type="button"
          className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 sm:w-auto"
          onClick={handleClick}
        >
          Back to Main Page
        </button>

      </div>
    </div>
  );
}
