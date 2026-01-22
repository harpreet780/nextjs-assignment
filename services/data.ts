import { promises as fs } from 'fs';
import path from 'path';

// For reading static data (simpler and faster)
import statesData from '@/data/states.json';

// Define the shape of our data (Types)
export interface StateData {
    name: string;
    slug: string;
    age_min: number;
    fee: number;
    description: string;
}

export interface SubmissionData {
    id: string;
    fullName: string;
    email: string;
    age: number;
    medicalCondition?: string;
    stateSlug: string;
    submittedAt: string;
}

// === READING DATA ===

// Simple function to get all states
// We just return the imported JSON data
export function getStates(): StateData[] {
    return statesData;
}

// Function to find a single state by its URL slug
export function getStateBySlug(slug: string): StateData | undefined {
    return statesData.find((state) => state.slug === slug);
}

// === WRITING DATA ===

// Get the path to the submissions file
// process.cwd() gets the current folder where our app is running
const SUBMISSIONS_FILE = path.join(process.cwd(), 'data', 'submissions.json');

// Get all submissions from the file
export async function getSubmissions(): Promise<SubmissionData[]> {
    try {
        // Read the file text
        const fileContents = await fs.readFile(SUBMISSIONS_FILE, 'utf8');
        // Convert text to JavaScript objects (JSON)
        return JSON.parse(fileContents);
    } catch {
        // If file doesn't exist or is empty, return empty list
        return [];
    }
}

// Save a new submission to the file
export async function saveSubmission(submission: SubmissionData): Promise<void> {
    // 1. Get existing submissions
    const submissions = await getSubmissions();

    // 2. Add the new one
    submissions.push(submission);

    // 3. Save everything back to the file
    // JSON.stringify makes it text, 'null, 2' makes it pretty/readable
    await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(submissions, null, 2));
}
