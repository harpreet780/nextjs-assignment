# System Architecture

## Project Structure

The project follows the standard **Next.js App Router** structure, optimizing for performance and modularity.

```
/
├── app/                        # App Router (Pages & Routes)
│   ├── api/                    # API Routes (Backend Logic)
│   │   └── eligibility/       # Logic for handling form submissions
│   ├── state/[slug]/          # Dynamic State Pages
│   │   ├── page.tsx           # State Details (Static Generation)
│   │   ├── apply/             # Application Form (Client Component)
│   │   └── success/           # Confirmation Page
│   ├── admin/                  # Admin Section
│   └── layout.tsx              # Root Layout (Navbar, Footer)
├── components/                 # Reusable UI Components
├── data/                       # Data Storage
│   ├── states.json             # Source of Truth for State Data
│   └── submissions.json        # "Database" for Application Submissions
└── services/                   # Business Logic
    ├── data.ts                 # Data Access Layer (Filesystem Ops)
    └── schemas.ts              # Zod Validation Schemas
```

## Data Flow Explanation

1.  **State Selection Flow:**
    *   **User** visits Home Page (`/`).
    *   `getStates()` reads from `data/states.json`.
    *   **User** selects a state -> Navigates to `/state/[state-slug]`.

2.  **Application Flow:**
    *   **User** clicks "Start Evaluation" -> Navigates to `/state/[state-slug]/apply`.
    *   **User** fills form -> Client-side validation via `react-hook-form` & `zod`.
    *   **Submit**: POST request sent to `/api/eligibility`.
    *   **API**:
        *   Validates payload against Zod schema.
        *   Generates unique ID.
        *   Reads `data/submissions.json`.
        *   Appends new submission.
        *   Writes back to file.
    *   **Success**: Client redirects to `/state/[state-slug]/success`.

3.  **Admin Flow:**
    *   **Admin** visits `/admin/submissions`.
    *   Server Component calls `getSubmissions()`.
    *   Reads `data/submissions.json`.
    *   Renders list in a table.

## Improvements for Production

If this were a production-grade application, I would improve the following:

1.  **Database**: Replace `submissions.json` with a real database (PostgreSQL or MongoDB) to handle concurrent writes and data integrity.
2.  **Authentication**: Secure the `/admin` route with authentication (e.g., NextAuth.js or Clerk).
3.  **Error Handling**: Implement more robust error boundaries and logging (e.g., Sentry).
4.  **Testing**: Add unit tests (Jest) and end-to-end tests (Playwright) for critical flows.
5.  **Rate Limiting**: Add rate limiting to the API route to prevent abuse.

## Trade-offs Made

*   **File-based Storage**: Used `fs` and JSON files for storage instead of a DB to keep the assignment simple and self-contained, as requested.
*   **Simple Admin**: No login implemented for the admin panel to focus on the core requirement of "No authentication required".
*   **Inline Types**: Some shared types are kept in `data.ts` rather than a dedicated `types` folder for simplicity.
