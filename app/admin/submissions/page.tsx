import { getSubmissions } from '@/services/data';
import { Suspense } from 'react';
import { FaInbox } from 'react-icons/fa';

export const dynamic = 'force-dynamic';

function LoadingTable() {
    return (
        <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="h-16 border-b border-gray-200 bg-gray-50"></div>
            <div className="p-6 space-y-4">
                {[1, 2, 3].map(i => <div key={i} className="h-12 bg-gray-100 rounded-lg w-full"></div>)}
            </div>
        </div>
    );
}

async function SubmissionsTable() {
    const submissions = await getSubmissions();

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                        <th className="px-8 py-5 text-xs font-bold text-gray-600 uppercase tracking-wider">Patient Name</th>
                        <th className="px-8 py-5 text-xs font-bold text-gray-600 uppercase tracking-wider">Email</th>
                        <th className="px-8 py-5 text-xs font-bold text-gray-600 uppercase tracking-wider">State</th>
                        <th className="px-8 py-5 text-xs font-bold text-gray-600 uppercase tracking-wider">Date</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100/50">
                    {submissions.length === 0 ? (
                        <tr>
                            <td colSpan={4} className="px-8 py-16 text-center text-gray-500">
                                <div className="flex flex-col items-center gap-2">
                                    <FaInbox className="w-12 h-12 text-gray-300" />
                                    <span className="text-sm">No records found.</span>
                                </div>
                            </td>
                        </tr>
                    ) : (
                        submissions.map((sub, index) => {
                            const initial = sub.fullName.charAt(0).toUpperCase();
                            return (
                                <tr key={sub.id} className="hover:bg-gray-50 transition-colors duration-200 group border-b border-gray-100 last:border-0">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                                                {initial}
                                            </div>
                                            <span className="text-sm font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                                                {sub.fullName}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-sm text-gray-600 font-medium">{sub.email}</td>
                                    <td className="px-8 py-5">
                                        <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 capitalize border border-emerald-100">
                                            {sub.stateSlug.replace('-', ' ')}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-sm text-gray-500">
                                        {new Date(sub.submittedAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            );
                        })
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default function AdminPage() {
    return (
        <div className="min-h-screen bg-gray-50/50 py-12 px-6">
            <div className="container mx-auto max-w-5xl">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">Submissions</h1>
                    <p className="text-gray-500 text-sm">Real-time application tracking.</p>
                </div>

                <Suspense fallback={<LoadingTable />}>
                    <SubmissionsTable />
                </Suspense>
            </div>
        </div>
    );
}
