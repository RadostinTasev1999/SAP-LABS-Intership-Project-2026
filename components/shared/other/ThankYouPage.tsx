import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function ThankYouPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const quote_id = searchParams.get("quoteId");

  const handleClick = () => {
    router.refresh();
    window.location.href = "/";
  };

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

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/tracking?quoteId=${encodeURIComponent(quote_id ?? "")}`}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-blue-600 px-6 py-3 text-xs font-bold text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:flex-1"
          >
            View full booking details
            <span aria-hidden="true">→</span>
          </Link>

          <button
            type="button"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:flex-1"
            onClick={handleClick}
          >
            Back to Main Page
          </button>
        </div>
      </div>
    </div>
  );
}
