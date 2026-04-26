# Beep — Personal Assistant

A mobile-first personal assistant PWA that helps you manage your tasks and plan your day with Claude AI.

## Features

- **Task Manager** — Add tasks with priority (high/medium/low), category, and time estimates
- **AI Day Planner** — Hit "Plan My Day" and Claude builds a realistic schedule from your task list
- **PWA-ready** — Install to your phone home screen like a native app
- **Offline-friendly** — Tasks saved to localStorage, no account needed

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) on your phone (same Wi-Fi) or deploy to Vercel/Netlify.

## Using the AI Planner

The day planner uses the [Anthropic API](https://console.anthropic.com). On first use:

1. Tap **Plan My Day** tab
2. Enter your `sk-ant-...` API key (stored locally in your browser only)
3. Set your wake-up time and any notes for Claude
4. Tap **Generate Day Plan**

## Deploy to Phone

**Vercel (recommended):**
```bash
npm run build
npx vercel --prod
```

Then open the URL on your phone and tap **"Add to Home Screen"** in your browser menu.

## Stack

- React 19 + Vite
- Tailwind CSS v4
- Anthropic SDK (claude-opus-4-6, streaming)
- localStorage persistence
