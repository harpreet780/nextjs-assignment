import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getStateBySlug, getStates } from '@/services/data';
import { FaDollarSign, FaUserClock, FaCalendarCheck, FaArrowRight, FaNotesMedical, FaUserMd, FaEnvelopeOpenText } from 'react-icons/fa';

export const revalidate = 3600;

export async function generateStaticParams() {
    const states = getStates();
    return states.map((state) => ({
        slug: state.slug,
    }));
}

export default async function StatePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const state = getStateBySlug(slug);

    if (!state) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Header / Hero */}
            <div className="bg-white border-b border-gray-100 pt-16 pb-12 px-6">
                <div className="container mx-auto max-w-5xl">
                    <div className="text-sm text-gray-500 mb-6 flex gap-2 items-center">
                        <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-gray-900 font-medium">{state.name}</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
                        {state.name} Medical Card
                    </h1>
                    <p className="text-xl text-gray-500 max-w-3xl leading-relaxed">
                        {state.description}
                    </p>
                </div>
            </div>

            <div className="container mx-auto max-w-5xl px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 group">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-600 group-hover:scale-110 transition-transform duration-300">
                                <FaDollarSign className="w-6 h-6" />
                            </div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">State Fee</p>
                        </div>
                        <p className="text-4xl font-extrabold text-gray-900 tracking-tight">${state.fee}</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 group">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2.5 bg-blue-50 rounded-lg text-blue-600 group-hover:scale-110 transition-transform duration-300">
                                <FaUserClock className="w-6 h-6" />
                            </div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Age Requirement</p>
                        </div>
                        <p className="text-4xl font-extrabold text-gray-900 tracking-tight">{state.age_min}+</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 group">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2.5 bg-purple-50 rounded-lg text-purple-600 group-hover:scale-110 transition-transform duration-300">
                                <FaCalendarCheck className="w-6 h-6" />
                            </div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Valid For</p>
                        </div>
                        <p className="text-4xl font-extrabold text-gray-900 tracking-tight">12 Months</p>
                    </div>
                </div>

                {/* Application CTA */}
                <div className="bg-emerald-700 rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left shadow-lg">
                    <div className="relative z-10 max-w-xl">
                        <h2 className="text-3xl font-bold text-white mb-3">Ready to apply?</h2>
                        <p className="text-emerald-100 text-lg leading-relaxed font-medium">
                            Our process is fast, secure, and fully refundable if you are not approved.
                            Connect with a doctor in {state.name} today.
                        </p>
                    </div>
                    <div className="relative z-10">
                        <Link
                            href={`/state/${slug}/apply`}
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-emerald-700 font-bold rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-1 hover:bg-gray-50"
                        >
                            <span>Start Evaluation</span>
                            <FaArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                {/* Steps */}
                <div className="mt-16">
                    <h3 className="text-xl font-bold text-gray-900 mb-8 tracking-tight">How it works</h3>
                    <div className="border-t border-gray-200 pt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="relative pl-6 border-l-2 border-emerald-100 hover:border-emerald-500 transition-colors duration-300">
                            <div className="mb-4 text-emerald-600 bg-emerald-50 w-12 h-12 rounded-lg flex items-center justify-center">
                                <FaNotesMedical className="w-6 h-6" />
                            </div>
                            <span className="text-xl font-bold text-gray-900 block mb-2">01. Register</span>
                            <p className="text-gray-600 leading-relaxed">Complete our HIPAA-compliant intake form in minutes securely.</p>
                        </div>
                        <div className="relative pl-6 border-l-2 border-emerald-100 hover:border-emerald-500 transition-colors duration-300">
                            <div className="mb-4 text-blue-600 bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center">
                                <FaUserMd className="w-6 h-6" />
                            </div>
                            <span className="text-xl font-bold text-gray-900 block mb-2">02. Consult</span>
                            <p className="text-gray-600 leading-relaxed">Hop on a brief video call with a licensed doctor at your convenience.</p>
                        </div>
                        <div className="relative pl-6 border-l-2 border-emerald-100 hover:border-emerald-500 transition-colors duration-300">
                            <div className="mb-4 text-purple-600 bg-purple-50 w-12 h-12 rounded-lg flex items-center justify-center">
                                <FaEnvelopeOpenText className="w-6 h-6" />
                            </div>
                            <span className="text-xl font-bold text-gray-900 block mb-2">03. Receive</span>
                            <p className="text-gray-600 leading-relaxed">Receive your recommendation letter via email immediately after approval.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
