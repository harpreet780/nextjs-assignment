import { z } from 'zod';

export const applicationSchema = z.object({
    fullName: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    age: z.coerce.number().min(18, "You must be at least 18 years old").max(120, "Invalid age"),
    medicalCondition: z.string().optional(),
    stateSlug: z.string(),
    privacyAgreed: z.boolean().refine(val => val === true, {
        message: "You must agree to the privacy policy",
    }),
});

export type ApplicationFormData = z.infer<typeof applicationSchema>;
