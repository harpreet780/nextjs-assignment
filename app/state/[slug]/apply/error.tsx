'use client';

import { useEffect } from 'react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="container mx-auto px-4 py-16 max-w-2xl text-center">
            <div className="bg-red-50 text-red-700 p-8 rounded-2xl border border-red-100">
                <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
                <p className="mb-6">{error.message || "We couldn't load the application form."}</p>
                <button
                    onClick={reset}
                    className="px-6 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-colors"
                >
                    Try again
                </button>
            </div>
        </div>
    );
}
