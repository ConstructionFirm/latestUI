# ConstructCo — Construction Management System

## Overview
A frontend-only Construction Management System built with React, TypeScript, Vite, and Tailwind CSS. It provides mockup/showcase screens for managing attendance, sites, workers, materials, and cashbook records across desktop and mobile views.

## Tech Stack
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 3
- **Icons:** lucide-react
- **Package Manager:** npm

## Project Structure
```
/
├── src/
│   ├── main.tsx        # App entry point
│   ├── App.tsx         # Root component with navigation
│   └── index.css       # Tailwind base styles
├── *.tsx               # Page/screen components (flat structure)
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── package.json
```

## Pages / Screens
- **LoginPage** — Authentication UI
- **DashboardShowcase** — Main dashboard (desktop + mobile preview)
- **InternalAttendance/Sites/Workers/Materials/Cashbook** — Desktop management views
- **AddAttendance/Site/Worker/Material/Cashbook** — Desktop data entry forms
- **MoneySent** — Financial transfers (desktop)
- **Mobile*** — Mobile versions of all above screens

## Running the App
```bash
npm run dev     # Dev server on port 5000
npm run build   # Production build to dist/
```

## Deployment
Configured as a static site deployment. Build command: `npm run build`. Public directory: `dist`.
