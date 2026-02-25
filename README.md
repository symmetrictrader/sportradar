# SportRadar

"Tinder for Sports" - A modern web application for finding and connecting with local athletes. Built with React, TypeScript, Vite, Tailwind CSS v4, and Supabase.

## Features

- **Radar Discovery**: Find athletes nearby based on their location, sports, and skill level.
- **Real-time Matchmaking**: Swipe and send match requests. Get instantly notified when someone accepts.
- **Live Chat**: Real-time messaging with matched athletes, powered by Supabase Realtime subscriptions.
- **Trust & Ratings**: Double-blind rating system to score punctuality and sportsmanship. Ghost mode and block capabilities.
- **Dual Themes**: Switch between "Amateur" (Emerald green) and "Pro" (Indigo) themes.
- **PWA Ready**: Installable on iOS and Android as a Progressive Web App.
- **Clean Architecture**: Designed using Hexagonal Architecture (Ports and Adapters) for business logic isolation.

## Tech Stack

- **Frontend**: React 19, react-router-dom v7, Tailwind CSS v4, framer-motion, lucide-react.
- **Backend & Database**: Supabase (Auth, Postgres, PostGIS for geospatial queries, Storage, Realtime).
- **Build Tooling**: Vite with `vite-plugin-pwa`.
- **Infrastructure**: GitHub Actions (CI).

## Prerequisites

1. Node.js (v20+ recommended)
2. A Supabase account and project.

## Setup Instructions

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
   > **Note for macOS Users:** If you experience `EPERM` issues relating to `node_modules` during `npm install` on specific macOS environments with strict Sandbox/ACLs, try using a temporary build directory, or `npm ci --cache=/tmp/npm-cache`.

2. Set up environment variables:
   Create a `.env.local` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

## Supabase Schema

To run this application, you must configure your Supabase SQL database. Important tables include:
- `profiles` (managed via triggers extending `auth.users`)
- `sports` and `profile_sports` (M:N relationship)
- `matches` (tracks pending and accepted match requests)
- `messages` (real-time chat)
- `ratings` and `reports` (for the Trust ecosystem)

Ensure you have the `postgis` extension enabled via `CREATE EXTENSION postgis;` for location-based radar discovery to work.

## Architecture

The `src/` directory is organized following Clean/Hexagonal Architecture:
- `domain/`: Business entities (`User`, `Match`), Value Objects, and domain error definitions.
- `application/`: Use cases handling specific operations (e.g., `UpdateLocationUseCase`, `SendMessageUseCase`).
- `infrastructure/`: Implementations of repository interfaces (talking to Supabase APIs or Geocoding APIs).
- `presentation/`: React UI layer, React hooks (`useAuth`, `useRadar`), and Context providers.
- `composition-root.ts`: DI container wiring infrastructure to the application.
