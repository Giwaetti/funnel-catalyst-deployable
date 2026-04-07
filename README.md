# Funnel Catalyst Deployable Starter

This is a deployable Next.js starter for the Funnel Catalyst dashboard you built in canvas.

## 1. Install

```bash
npm install
```

## 2. Add environment variables

Copy `.env.example` to `.env.local` and fill in your values.

```bash
cp .env.example .env.local
```

## 3. Run locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## 4. Deploy to Vercel

### Git-based deploy
1. Push this project to GitHub.
2. Import the repo into Vercel.
3. Add the same environment variables in the Vercel project settings.
4. Deploy.

### CLI deploy
```bash
npm i -g vercel
vercel
vercel --prod
```

## 5. What is included
- Next.js app router scaffold
- the Funnel Catalyst dashboard as a client component
- starter API routes
- environment variable template

## 6. What still needs real backend wiring
- replace localStorage with Supabase
- replace the fake auth gate with Supabase Auth
- implement the scan route against YouTube/OpenAI/Brave
- add database schema + row level security
