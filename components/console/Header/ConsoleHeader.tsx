export default function ConsoleHeader() {

    return (
        <header className="w-full h-14 flex items-center justify-end px-6 bg-white border-b border-gray-300">
            <div className="flex items-center gap-5">
                {/* Logout */}
                <button
                    type="button"
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                    >
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <path d="M16 17l5-5-5-5" />
                        <path d="M21 12H9" />
                    </svg>
                    <span>Sign out</span>
                </button>
            </div>
        </header>
    )
}