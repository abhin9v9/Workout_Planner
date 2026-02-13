# Workout Planner 💪

A modern, mobile-first web application designed to help you create, manage, and track your weekly workout routines effortlessly. Built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🚀 Features

- **Weekly Schedule**: Visual 7-day grid to plan your workouts.
- **Progress Tracking**: Real-time stats dashboard showing weekly goals, completed workouts, and overall progress.
- **Smart Persistence**: Your data is automatically saved to your browser's local storage—no login required.
- **Responsive Design**: Mobile-optimized layout that adapts seamlessly to desktop views.
- **Interactive UI**: Smooth animations, hover effects, and clean modal interactions using `shadcn/ui` components.
- **Category Management**: Tag workouts as Strength, Cardio, Mobility, or Custom.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Hooks + LocalStorage API

## 📂 Project Structure

```bash
src/
├── app/              # Next.js App Router pages
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Main Dashboard & Planner view
├── components/       # React UI components
│   ├── ui/           # Reusable shadcn/ui primitives (Button, Card, Dialog, etc.)
│   ├── AddWorkoutModal.tsx
│   ├── StatsCard.tsx
│   └── WorkoutCard.tsx
├── hooks/            # Custom hooks
│   └── useWorkouts.ts # Core logic for state & storage
├── lib/              # Utilities
│   └── storage.ts    # LocalStorage helper functions
└── types/            # TypeScript interfaces
```

## 🏁 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📦 Deployment

This project is optimized for deployment on [Vercel](https://vercel.com).

1. Push your code to a GitHub repository.
2. Import the project into Vercel.
3. Deploy! (No additional configuration required).

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
