# Recruitly - Next.js 14 App Router Demo

A modern, high-performance Recruitment CRM shell demonstrating the advanced routing capabilities of the Next.js 14 App Router, styled beautifully with Tailwind CSS.

## 🚀 Advanced Routing Features Implemented

1. **Route Groups `(main)`** 
   - Keeps URLs clean (e.g. `/dashboard` instead of `/main/dashboard`).
   - Applies a shared layout (`Sidebar` and `Navbar`) exclusively to internal pages without affecting the root `/` landing page.

2. **Intercepting Routes `(.)` & Parallel Routes `@modal`**
   - **How it works:** Clicking on a candidate from the `/candidates` list *intercepts* the navigation and opens a sleek frosted-glass modal overlay using the `@modal` parallel slot.
   - **Escape Hatch:** The modal includes a "View Full Profile" button that bypasses the interception and performs a hard navigation to the standalone page.
   - **Fallback Handling:** A `default.tsx` file ensures that users don't hit a 404 when navigating to pages that don't trigger the modal.

3. **Dynamic Routes `[id]`**
   - Dedicated standalone pages for individual candidate profiles (`/candidates/[id]`).

4. **Catch-all Routes `[...query]`**
   - Infinite parameter nesting handled gracefully on the `/search` route. (e.g. `/search/react/developer/hyderabad`).

5. **Global Error & Loading States**
   - `loading.tsx`: Implements React Suspense. Noticeable when visiting `/candidates`, where an artificial 2-second delay simulates a database fetch.
   - `error.tsx`: Implements React Error Boundaries. Can be tested by clicking the **"🚨 Simulate Crash"** button on the `/jobs` page.
   - `not-found.tsx`: Clean, custom 404 fallback page.

6. **Dynamic Client Components**
   - A smart `Navbar` that uses the Next.js `usePathname()` hook to automatically detect the current route and display the correct page title.

## 📂 Project Structure Overview

```text
src/
├── app/
│   ├── layout.tsx           # Global Root Layout
│   ├── page.tsx             # Global Landing Page
│   ├── globals.css          # Tailwind CSS Injection
│   ├── loading.tsx          # Global Suspense boundary
│   ├── error.tsx            # Global Error boundary
│   ├── not-found.tsx        # Global 404 page
│   │
│   ├── (main)/              # Route Group
│   │   ├── layout.tsx       # Sidebar & Navbar Wrapper
│   │   ├── dashboard/       # Analytics dashboard
│   │   ├── candidates/      # Candidate list & New forms
│   │   │   ├── page.tsx     
│   │   │   ├── new/         # Add new candidate page
│   │   │   └── [id]/        # Standalone dynamic route
│   │   ├── jobs/            # Job listings (Crash simulation)
│   │   └── search/          
│   │       └── [...query]/  # Catch-all search handler
│   │
│   └── @modal/              # Parallel Route Slot
│       ├── default.tsx      # Fallback to prevent 404s
│       └── (.)candidates/   # Intercepting Route
│           └── [id]/        
│               └── page.tsx # The Modal Component
│
├── components/
│   ├── Navbar.tsx           # Dynamic Top Navigation
│   ├── Sidebar.tsx          # Main Left Navigation
│   └── Modal.tsx            # Reusable UI component
│
└── data/
    └── candidates.ts        # Mock database
```

## 🛠️ How to Test Locally

1. Install dependencies: `npm install`
2. Run the server: `npm run dev`
3. Visit `http://localhost:3000`
