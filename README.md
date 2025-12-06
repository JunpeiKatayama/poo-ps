# poo.ps 💩

**Ephemeral • Anonymous • Premium**

poo.ps is a premium, ephemeral chat experience designed for the modern web. Share your thoughts, and watch them flush away after 45 minutes.

## Features

- **Ephemeral Messaging**: All posts automatically disappear after 45 minutes.
- **Anonymous**: No login required. Just drop your thoughts.
- **Premium Design**: A "Luxury Bronze" dark mode aesthetic with glassmorphism and smooth animations.
- **Live Sync**: Real-time-ish updates (polling) to keep the conversation flowing.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: Vanilla CSS (Modern Variables & Animations) - *No Tailwind dependency*
- **Typography**: [Outfit](https://fonts.google.com/specimen/Outfit) via `next/font`
- **Backend (Current)**: In-memory storage (Note: Posts reset on server restart)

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

## License

MIT
