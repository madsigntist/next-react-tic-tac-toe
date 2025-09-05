# Tic-Tac-Toe Game

This is a modern Tic-Tac-Toe game built with [Next.js](https://nextjs.org), [React](https://react.dev), and [Tailwind CSS](https://tailwindcss.com). The app features a clean UI and persistent scores, making it fun and competitive!

## Features

- **Scores are saved**: Player scores and ties are saved in your browser (localStorage) and persist across sessions.
- **Color-coded moves**: X and O moves are color-coded for clarity. Winning moves are highlighted in red (X) or blue (O), and all other moves are yellow.
- **New Round button**: Start a new round while keeping the current scores.
- **Reset Scores button**: Reset all scores and start fresh.
- **Tie detection**: The game automatically detects ties and updates the score.
- **Alternating starting player**: The starting player alternates after each round for fairness.
- **Responsive design**: Works well on desktop and mobile devices.

## Tech Stack

- **Next.js**: React framework for building fast web apps
- **React**: UI library for building interactive interfaces
- **TypeScript**: Type-safe code for reliability
- **Tailwind CSS**: Utility-first CSS for rapid styling
- **shadcn/ui**: Accessible React components for modern UI
- **LocalStorage**: For persistent score saving

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, React, or Tailwind CSS, check out:

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/learn)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use [Vercel](https://vercel.com/). See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
