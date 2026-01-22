export default function Loading() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-2xl">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-12 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-6"></div>
                <div className="mb-8">
                    <div className="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
                <div className="space-y-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex flex-col gap-1.5 w-full">
                            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                            <div className="h-10 bg-gray-200 rounded w-full"></div>
                        </div>
                    ))}
                    <div className="h-24 bg-gray-200 rounded w-full"></div>
                    <div className="h-12 bg-emerald-100 rounded w-full mt-6"></div>
                </div>
            </div>
        </div>
    );
}
