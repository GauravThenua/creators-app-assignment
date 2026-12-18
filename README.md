# Creators.app — Login & Bookings Flows

Frontend implementation of the **Creator Registration & Login** and **Bookings** flows built with React, TypeScript, Vite, and Tailwind CSS v4.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react`

## Prerequisites

- **Node.js** 18+ (tested with Node v22.14.0 and npm 11.12.1)

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Open the local URL printed in the terminal (default `http://localhost:5173/`).

3. **Build for production**

   ```bash
   npm run build
   ```

   Type-checks with `tsc` and outputs the production bundle to `dist/`.

4. **Preview the production build locally**

   ```bash
   npm run preview
   ```

## How It Works

The application runs as a self-contained client-side React app (all data and state transitions live in React state seeded from `src/data/mockBookings.ts`).

### 1. Creator Registration & Login (`src/components/auth/AuthFlow.tsx`)

- **Lo-Fi Landing Page:** Clicking **Sign In**, **Join as a Creator**, **Get Started**, or **Learn More** opens the auth modal over a blurred landing backdrop. You can also click **Skip to Bookings** in the bottom-right corner to jump straight to the Bookings section.
- **Email & Mobile Entry (`3a`):** Toggle between **Email** and **Use Mobile Number**, or use **Sign in with Google** / **Sign in with Apple** to skip directly to profile completion.
  - Invalid email input (e.g. `aanya.kapoor`) triggers inline validation (`Please enter a valid email address.`).
- **Existing vs. New Account (`3b` / `3c`):**
  - Entering `aanya@example.com` (or any email containing `existing`) routes to **Enter your password**. Entering `wrong` triggers `Incorrect password. Try again or reset it.`; **Forgot password?** opens the **Reset your password** → **Check your inbox** recovery flow.
  - Any other valid email routes to **Create a password**, enforcing 8+ characters with a letter, number, and symbol.
- **Phone OTP Verification (`3e`):** Entering a 10+ digit mobile number routes to a 6-digit OTP input with auto-advance, paste support, and a 30-second resend countdown. Entering `000000` shows the invalid-code error; any other 6-digit code proceeds.
- **Profile Completion (`3f`):**
  - Upload a PNG/JPG under 5 MB to open the **Crop your photo** modal with a zoom slider and circular cropper (rendered via HTML Canvas).
  - Submitting without a photo displays `A profile photo is required`; files larger than 5 MB show a size error; filenames containing `fail` simulate the **Upload failed** fallback modal.
  - Usernames `taken`, `admin`, `creator`, or `maya` trigger `This username is already taken.` with clickable suggestions (`aanya.kapoor`, `aanya_k`, `itsaanya`).
- **Website Preview & Customizer (`src/components/auth/WebsiteCustomizer.tsx`):** Preview `creators.app/<username>` with live **Color** (`Purple`, `Charcoal`, `Orange`, `Red`) and **Font** (`Geist`, `Figtree`, `DM Sans`, `Urbanist`) switching, then click **Complete Building the Website** or **Skip to Dashboard**.

### 2. Bookings Flow (`src/components/bookings/`)

- **Responsive App Shell (`BookingsShell.tsx`):** Fixed sidebar on desktop (`lg+`) and a slide-over navigation drawer on mobile/tablet, plus global top-right call alert notifications (`STARTS IN 10 MIN` and `LIVE NOW`) visible across all pages. Use the bottom-left user card menu to sign out and replay the login flow.
- **First-Time Intro (`BookingsIntro.tsx`):** Hero banner with floating booking preview card and a 2-step setup checklist (**Set hours & prices** + optional **Let AI take brand calls** toggle).
- **Bookings Dashboard (`BookingsDashboard.tsx`):**
  - **KPI Summary & Past Calls:** 4 top KPI cards, right-column summary metrics (dynamically updated as requests are accepted), and a **Past calls** modal.
  - **Needs Your Response & Side Panel (`C23` / `C36`):** Accept requests (moves the call to **Upcoming** and updates monthly earnings) or open **View details >** for the slide-over Fan Request Side Panel. Clicking **Decline** opens the decline modal with reason pills, an optional 300-character note, booking-link toggle, automatic refund notice, and confirmation toast.
  - **Upcoming & Call States (`C48` / `C50` / `C49`):** Use the **Default / 10m before / Live now** toggle in the header to preview join-window countdowns, live call indicators, global notification toasts, and the **Call Lobby** modal (mic/camera toggles and active session state). The `···` menu on any upcoming row allows viewing details, cancelling a single call, or cancelling all upcoming calls.
- **Availability & Pricing (`AvailabilityPage.tsx`):**
  - **Weekly Hours (`C25` / `C26` / `C26b`):** Toggle days on/off, remove slots, click **+** to add slots inline (already-used start times are disabled), and click **Copy** to duplicate a day's schedule across other days (detecting days that already match).
  - **Unavailable Days (`C27`):** Add date ranges on the October 2026 calendar with an optional note and automatic booked-call conflict warnings.
  - **Booking Rules, Pricing & Unsaved Guard (`C41` / `C42`):** Configure break duration, notice period, booking window, and per-call pricing (`Pricing` tab). Leaving or switching tabs with unsaved changes prompts to **Discard**, **Save**, or continue editing.
  - **Floating Booking Link:** Copy or preview your public `creator.link/<username>` booking page.

## Project Structure

```text
src/
├── App.tsx                                  # Top-level routing, call lobby, and shared state
├── main.tsx                                 # React entry point
├── index.css                                # Tailwind CSS import and base styles
├── types.ts                                 # Shared TypeScript interfaces
├── data/
│   └── mockBookings.ts                      # Initial schedule, requests, calls, and pricing data
└── components/
    ├── ui.tsx                               # Shared Modal, ModalHeader, FieldError, and Toast primitives
    ├── auth/
    │   ├── AuthFlow.tsx                     # Landing, email/phone auth, OTP, and profile completion
    │   └── WebsiteCustomizer.tsx            # Live site preview and color/font customizer
    └── bookings/
        ├── BookingsShell.tsx                # Responsive sidebar shell and global call alert toasts
        ├── BookingsIntro.tsx                # First-time onboarding hero and setup checklist
        ├── BookingsDashboard.tsx            # Requests, upcoming calls, side panel, and decline modal
        └── AvailabilityPage.tsx             # Weekly hours, copy popover, unavailable days, and pricing
```

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Use the default Vite build settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
