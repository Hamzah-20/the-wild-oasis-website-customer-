# The Wild Oasis — Luxury Cabin Reservation Platform

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![React](https://img.shields.io/badge/React-18-blue)
![Supabase](https://img.shields.io/badge/Supabase-Backend-green)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-UI-38BDF8)
![NextAuth](https://img.shields.io/badge/NextAuth-Authentication-purple)
![License](https://img.shields.io/badge/License-MIT-yellow)

> A modern full-stack luxury cabin reservation platform built with Next.js 14, Supabase, and NextAuth. The system allows users to browse cabins, authenticate with Google, make reservations, manage bookings, and explore an immersive premium travel experience.

---

# Overview

**Live Project Repository:** [[The Wild Oasis](https://github.com/Hamzah-20)]

The **Wild Oasis Reservation Platform** is a production-style full-stack booking application designed for luxury cabin and eco-resort reservations.

The platform demonstrates modern web engineering practices using:

* **Next.js 14 App Router**
* **Server Components & Server Actions**
* **Supabase Database Integration**
* **Authentication with Google OAuth**
* **Responsive UI with Tailwind CSS**
* **Dynamic Booking & Reservation Management**
* **Modern Component-Based Architecture**

The project simulates a real-world travel and hospitality platform where users can:

* Browse premium cabins
* View cabin details dynamically
* Reserve cabins by date
* Manage personal reservations
* Authenticate securely with Google
* Explore responsive modern UI/UX

---

# Why This Project Matters

This project demonstrates real-world Full-Stack Software Engineering by combining:

* Modern React & Next.js architecture
* Authentication & protected routes
* Database integration with Supabase
* Real-world booking workflows
* Dynamic routing & server rendering
* Scalable frontend component structure
* Responsive and production-ready UI
* State management and server actions
* Clean code organization for maintainability

---

# Key Features

## Authentication System

* Google OAuth login with NextAuth
* Protected account pages
* Secure session handling
* Persistent authentication state

## Reservation System

* Real-time cabin reservation flow
* Dynamic date selection
* Booking management dashboard
* Reservation editing & deletion
* Availability handling

## Cabin Management

* Dynamic cabin pages
* Cabin filtering & listing
* Responsive image galleries
* Cabin capacity and pricing display

## Modern Frontend Experience

* Responsive design across all devices
* Premium luxury UI styling
* Skeleton loading states
* Error boundaries
* Not-found pages
* Optimized layouts with Tailwind CSS

## Backend & Database

* Supabase database integration
* API interaction with server actions
* Dynamic data fetching
* Efficient server-side rendering

---

# Technologies Used

## Frontend

* **Next.js 14** — Full-stack React framework
* **React 18** — Component-based frontend architecture
* **Tailwind CSS** — Utility-first modern styling
* **Heroicons** — UI icon system

## Backend & Authentication

* **Supabase** — Database & backend services
* **NextAuth.js** — Authentication & session management

## Utilities

* **date-fns** — Date formatting and manipulation
* **react-day-picker** — Reservation calendar/date picker

---

# Project Structure

```bash
the-wild-oasis-website/
│
├── app/                     # Next.js App Router صفحات
├── components/              # Reusable UI components
├── lib/                     # API & helper functions
├── public/                  # Static assets
├── styles/                  # Global styles
├── middleware.js            # Route protection
│
├── package.json             # Dependencies & scripts
├── jsconfig.json            # Path aliases
└── README.md
```

---

# Installation

## Prerequisites

* Node.js 18+
* npm or yarn
* Supabase account

---

## Clone Repository

```bash
git clone https://github.com/Hamzah-20/the-wild-oasis.git
cd the-wild-oasis
```

---

## Install Dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env.local` file:

```env
NEXTAUTH_URL=http://localhost:3000

NEXTAUTH_SECRET=your_secret

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
```

---

## Run Development Server

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

---

# Dependencies

The project uses:

* Next.js 14
* React 18
* Supabase
* NextAuth
* Tailwind CSS
* date-fns
* react-day-picker

As configured in the project dependencies. 

---

# Application Workflow

```text
1. User visits homepage
        ↓
2. Browse available cabins
        ↓
3. Open cabin details page
        ↓
4. Authenticate with Google
        ↓
5. Select reservation dates
        ↓
6. Create booking
        ↓
7. Manage reservations from account dashboard
```

---

# System Features Breakdown

| Feature          | Description                       |
| ---------------- | --------------------------------- |
| Authentication   | Google OAuth login system         |
| Reservations     | Dynamic cabin booking             |
| Dashboard        | User reservation management       |
| Protected Routes | Secure account pages              |
| Responsive UI    | Mobile-first experience           |
| Dynamic Routing  | Cabin pages generated dynamically |
| Loading States   | Skeleton loaders & smooth UX      |
| Error Handling   | Error boundaries & fallback pages |

---

# Example Use Cases

## Luxury Cabin Booking

```text
User selects:
- Cabin
- Check-in date
- Check-out date
- Guest count

→ System creates reservation
```

## Reservation Management

```text
Authenticated users can:
- View reservations
- Update bookings
- Delete reservations
```

## Authentication Flow

```text
Google OAuth
→ Secure session
→ Protected dashboard access
```

---

# Engineering Practices Used

* Component-based architecture
* Server-side rendering (SSR)
* Server Actions
* Reusable UI components
* Path aliasing with jsconfig
* Authentication middleware
* Environment variable security
* Responsive-first design
* Clean project organization

---

# UI & UX Highlights

* Minimal luxury aesthetic
* Smooth navigation experience
* Responsive layouts
* Clean typography
* Immersive cabin visuals
* Optimized spacing and hierarchy

---

# Future Improvements

## Short-term

* [ ] Stripe payment integration
* [ ] Email confirmation system
* [ ] Booking cancellation policy
* [ ] Cabin reviews & ratings
* [ ] Search & filtering system

## Medium-term

* [ ] Admin dashboard
* [ ] Reservation analytics
* [ ] Multi-language support
* [ ] Notifications system
* [ ] User profile customization

## Long-term

* [ ] Mobile application
* [ ] AI-based travel recommendations
* [ ] Dynamic pricing engine
* [ ] Real-time chat support
* [ ] Smart occupancy forecasting

---

# Challenges Solved

* Handling authenticated server-side rendering
* Managing reservations with dynamic dates
* Creating scalable folder architecture
* Integrating Supabase with Next.js
* Implementing protected routes
* Optimizing responsive layouts

---

# System Preview

## Homepage

(Add Screenshot Here)

## Cabin Details

(Add Screenshot Here)

## Reservation Interface

(Add Screenshot Here)

## User Dashboard

(Add Screenshot Here)

## Mobile Responsive View

(Add Screenshot Here)

---

# package.json Overview

The project uses modern production-ready dependencies including:

* `next`
* `react`
* `next-auth`
* `@supabase/supabase-js`
* `react-day-picker`
* `tailwindcss`

Configured in the project setup. 

---

# Configuration Files

## jsconfig.json

Path aliases are configured for cleaner imports:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```



---

# Author

**Hamzah Al-basyouni**

Specialized in:

* Full-Stack Development
* React & Next.js Applications
* Authentication Systems
* Modern UI/UX Engineering
* AI & Software Engineering

GitHub: [Hamzah-20](https://github.com/Hamzah-20)

LinkedIn: [Hamzah Al-basyouni](https://www.linkedin.com/in/hamzah-al-basyouni-967122369)

---

# Acknowledgments

* Next.js team
* Supabase team
* Tailwind CSS team
* NextAuth maintainers
* React ecosystem contributors

---

# Project Status

![Status](https://img.shields.io/badge/Status-Active-brightgreen)
![Frontend](https://img.shields.io/badge/Frontend-Next.js-black)
![Backend](https://img.shields.io/badge/Backend-Supabase-green)
![Authentication](https://img.shields.io/badge/Auth-NextAuth-purple)

---

# Star the Project

If you like the project, consider starring the repository ⭐

```bash
https://github.com/Hamzah-20
```

---

**Built with Next.js, React, and modern web technologies for real-world hospitality platforms.**
