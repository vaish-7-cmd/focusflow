# 🎯 FocusFlow — Smart Study Planner

A beautiful, fully-featured study planner built with React + Vite.

## Features

- 📝 **Add study tasks** with subject picker (12 subjects) and custom duration
- ⏱️ **Countdown timers** with Start / Pause / Resume / Reset per task
- ✅ **Mark tasks complete** manually or auto-complete when timer ends
- 📊 **Daily progress dashboard** with animated ring chart and stats
- 🔍 **Filter tasks** — All / Active / Completed
- 💾 **Persistent storage** — tasks survive page refreshes (localStorage)
- 🎨 **Polished UI** — soft blue theme, smooth animations, mobile responsive
- ♿ **Accessible** — keyboard navigation, ARIA labels, roles

## Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or newer
- npm (comes with Node)

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

### Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Project Structure

```
focusflow/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite config
├── package.json
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # App shell & state management
    ├── App.module.css
    ├── index.css               # Global styles & CSS variables
    ├── hooks/
    │   └── useTimers.js        # Custom hook: all timer logic
    ├── utils/
    │   ├── dateUtils.js        # Date helpers & formatTime
    │   └── subjects.js         # Subject list with emoji & colors
    └── components/
        ├── Header.jsx/css      # Sticky top nav with Add button
        ├── ProgressDashboard   # Daily stats with ring chart
        ├── FilterBar           # All/Active/Completed tabs
        ├── TaskGrid            # Responsive card grid
        ├── TaskCard            # Individual task with timer
        ├── AddTaskModal        # Form modal to add tasks
        └── EmptyState          # Friendly empty-state view
```

## Tech Stack

- **React 18** — UI components & hooks
- **Vite 5** — Lightning-fast dev server & build
- **CSS Modules** — Scoped styles, no conflicts
- **No external UI library** — 100% custom components
