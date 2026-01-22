# Medical Card Eligibility - Next.js Application

A simplified Next.js application to check medical card eligibility across U.S. states and submit applications.

## Table of Contents
- [Project Overview](#project-overview)
- [How to Run](#how-to-run)
- [Project Structure](#project-structure)
- [Features](#features)

## Project Overview

This project allows users to:
1.  Select a U.S. state to check medical card requirements.
2.  View state-specific details (fee, age, description).
3.  Submit an eligibility application form.
4.  Admin users can view all submissions in a simple dashboard.

## How to Run

1.  **Clone the repository:**
    ```bash
    git clone [repository-url]
    cd my-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open the application:**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

-   `app/`: Main application directory (Next.js App Router).
    -   `page.tsx`: Home page with state selector.
    -   `state/[slug]/`: Dynamic state details page.
        -   `apply/`: Application form page.
        -   `success/`: Application confirmation page.
    -   `admin/submissions/`: Admin dashboard to view submissions.
    -   `api/eligibility/`: API route for handling form submissions.
-   `components/`: Reusable UI components (`StateSelector`, `FormInput`, `Navbar`, etc.).
-   `data/`: JSON data files (`states.json`, `submissions.json`).
-   `services/`: Helper functions for data fetching and validation (`data.ts`, `schemas.ts`).

## Features

-   **Dynamic Routing:** State pages are generated dynamically based on `states.json`.
-   **Static Generation:** Uses `generateStaticParams` for improved performance.
-   **Form Validation:** Implemented using Zod schema validation.
-   **API Integration:** Secure API route handles form data and saves it to a JSON file.
-   **Responsive Design:** Mobile-friendly UI with Tailwind CSS.
