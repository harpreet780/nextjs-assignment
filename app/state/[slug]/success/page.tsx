'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState, useEffect } from 'react';
import { FaCheckCircle, FaClipboardCheck, FaVideo, FaHome, FaQuestionCircle } from 'react-icons/fa';

function SuccessContent({ params }: { params: Promise<{ slug: string }> }) {
    const [slug, setSlug] = useState<string>('');
    const searchParams = useSearchParams();
    const name = searchParams.get('name') || 'Patient';

    useEffect(() => {
        params.then(p => setSlug(p.slug));
    }, [params]);

    if (!slug) return null;

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
            <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl border border-gray-100 p-10 text-center">

                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
                    <FaCheckCircle className="w-24 h-24 text-emerald-500" />
                </div>

                <h1 className="text-4xl font-bold text-gray-900 mb-6 tracking-tight">Application Received</h1>
                <p className="text-gray-600 text-lg mb-12 leading-relaxed">
                    Thank you, <span className="font-bold text-emerald-700">{name}</span>. Your eligibility check for <span className="capitalize text-emerald-700 font-bold">{slug.replace('-', ' ')}</span> has been securely submitted.
                </p>

                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-2 mb-12 text-left">
                    <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                        <FaQuestionCircle className="w-5 h-5 text-emerald-600" />
                        What happens next?
                    </h3>
                    <div className="space-y-6">
                        <div className="flex gap-4 items-start group hover:translate-x-1 transition-transform duration-300">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                                <FaClipboardCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 text-sm">Review in Progress</h4>
                                <p className="text-sm text-gray-600 font-medium mt-1">Review form submisiion on admin dashboard.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <Link
                    href="/"
                    className="flex items-center justify-center gap-2 w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
                >
                    <FaHome className="w-5 h-5" />
                    <span>Return to Homepage</span>
                </Link>
            </div>
        </div>
    );
}

export default function SuccessPage({ params }: { params: Promise<{ slug: string }> }) {
    return (
        <Suspense>
            <SuccessContent params={params} />
        </Suspense>
    );
}
