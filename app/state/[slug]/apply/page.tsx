'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FaFileMedical, FaArrowLeft } from 'react-icons/fa';
import { applicationSchema, ApplicationFormData } from '@/services/schemas';

import FormInput from '@/components/FormInput';
import FormTextarea from '@/components/FormTextarea';
import FormCheckbox from '@/components/FormCheckbox';

export default function ApplyPage({ params }: { params: Promise<{ slug: string }> }) {
    const [slug, setSlug] = useState<string>('');
    const [submitError, setSubmitError] = useState('');
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setValue,
    } = useForm({
        resolver: zodResolver(applicationSchema),
        defaultValues: {
            privacyAgreed: false,
        },
    });

    useEffect(() => {
        params.then(p => {
            setSlug(p.slug);
            setValue('stateSlug', p.slug);
        });
    }, [params, setValue]);

    if (!slug) return <div className="p-20 text-center">Loading...</div>;

    const onSubmit = async (data: ApplicationFormData) => {
        setSubmitError('');
        try {
            const response = await fetch('/api/eligibility', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (!response.ok) throw new Error(result.error || 'Something went wrong');

            router.push(`/state/${slug}/success?name=${encodeURIComponent(data.fullName)}`);
        } catch (err) {
            setSubmitError(err instanceof Error ? err.message : 'An error occurred');
        }
    };

    return (
        <div className="min-h-screen py-16 px-4 bg-gray-50 flex justify-center">
            <div className="w-full max-w-2xl">

                <div className="text-center mb-8">
                    <Link href={`/state/${slug}`} className="text-sm font-medium text-gray-500 hover:text-emerald-600 mb-6 inline-flex items-center gap-2 group transition-colors">
                        <div className="p-1 rounded-full bg-gray-100 group-hover:bg-emerald-100 transition-colors">
                            <FaArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                        </div>
                        Back to State Details
                    </Link>

                    <div className="flex justify-center mb-4">
                        <div className="p-4 bg-emerald-100 rounded-2xl text-emerald-600 shadow-inner">
                            <FaFileMedical className="w-8 h-8" />
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Application Form</h1>
                    <p className="text-gray-500 mt-2 text-lg">Secure intake for <span className="font-semibold text-emerald-700 capitalize">{slug.replace('-', ' ')}</span></p>
                </div>

                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10">
                    {submitError && (
                        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg text-sm border border-red-100">
                            {submitError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormInput
                                label="Full Name"
                                placeholder="e.g. John Doe"
                                {...register('fullName')}
                                error={errors.fullName?.message}
                            />

                            <FormInput
                                label="Age"
                                type="number"
                                placeholder="Age"
                                {...register('age')}
                                error={errors.age?.message}
                            />
                        </div>

                        <FormInput
                            label="Email Address"
                            type="email"
                            placeholder="name@example.com"
                            {...register('email')}
                            error={errors.email?.message}
                        />

                        <FormTextarea
                            label="Medical Condition"
                            placeholder="Please describe your symptoms..."
                            className="bg-gray-50 border-gray-200 focus:bg-white min-h-[120px]"
                            {...register('medicalCondition')}
                            error={errors.medicalCondition?.message}
                        />

                        <div className="pt-2">
                            <FormCheckbox
                                label="I certify that the information provided is true."
                                {...register('privacyAgreed')}
                                error={errors.privacyAgreed?.message}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-4 px-6 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg transition-transform hover:scale-[1.01] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-6 shadow-md"
                        >
                            {isSubmitting ? (
                                <div className="flex items-center justify-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Processing...
                                </div>
                            ) : 'Submit Application'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
