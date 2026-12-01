export default function HeroHeader() {

    return (
        <section className="w-full flex items-center justify-start mb-5">
            {/* Page Heading */}
            <div className="ml-8 mt-8 flex flex-col gap-1">
                <h1 className="text-xl font-semibold text-gray-800">
                    Overview
                </h1>

                <p className="text-sm text-gray-500">
                    For the entire service
                </p>
            </div>
        </section>
    )
}