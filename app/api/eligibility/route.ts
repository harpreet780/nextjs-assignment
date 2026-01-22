import { NextResponse } from 'next/server';
import { saveSubmission, SubmissionData } from '@/services/data';
import { applicationSchema } from '@/services/schemas';
import { randomUUID } from 'crypto';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Validate with Zod
        const result = applicationSchema.safeParse(body);

        if (!result.success) {
            // Return first error message
            const firstError = result.error.issues[0];
            return NextResponse.json(
                { error: firstError.message },
                { status: 400 }
            );
        }

        const { fullName, email, age, medicalCondition, stateSlug } = result.data;

        const newSubmission: SubmissionData = {
            id: randomUUID(),
            fullName,
            email,
            age,
            medicalCondition,
            stateSlug,
            submittedAt: new Date().toISOString(),
        };

        await saveSubmission(newSubmission);

        return NextResponse.json({ success: true, id: newSubmission.id });
    } catch (error) {
        console.error('Submission error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
