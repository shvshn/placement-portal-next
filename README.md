# Campus Placement Portal - Next.js

A Next.js version of the Campus Placement & Interview Experience Portal, built with Next.js 15, React 19, Tailwind CSS, and Recharts.

## Features

- Company listings with filtering and search
- Company detail pages with interview experiences
- Share interview experience form
- Placement statistics and analytics
- Alumni login/register and dashboard
- Admin login and dashboard
- Responsive design with Tailwind CSS

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `/src/app` - Next.js App Router pages
- `/src/components` - Reusable React components
- `/src/pages` - Page components
- `/src/context` - React Context providers (Auth)
- `/src/services` - API service layer

## Environment Variables

Create a `.env.local` file for environment variables:

```
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

## Build

To build for production:

```bash
npm run build
npm start
```

