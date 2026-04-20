# Focus Session Tracker

A modern React + TypeScript application for tracking focus sessions throughout the day. Built with Vite for fast development and optimal performance.

## 📋 Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Assignment](#assignment)

## ✨ Features

### Core Functionality
- ✅ **Start Focus Sessions** - Enter a task name and begin tracking time
- ✅ **Live Timer** - Real-time display showing elapsed time (MM:SS format)
- ✅ **Stop & Log Sessions** - End sessions to save and reset the timer
- ✅ **Session History** - View all completed sessions with task names and durations
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile devices
- ✅ **Dark/Light Mode** - Automatic color scheme support

### Technical Highlights
- Type-safe with TypeScript interfaces
- Comprehensive code documentation
- Clean component architecture
- Proper React hooks usage (`useState`, `useEffect`, `useRef`)
- Modern CSS with animations

## 🛠 Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.0 | UI library |
| **TypeScript** | 5.6 | Type safety |
| **Vite** | 5.4 | Build tool & dev server |
| **ESLint** | 9.10 | Code linting |
| **CSS3** | - | Styling with modern features |

## 🚀 Getting Started

### Prerequisites
- Node.js (latest LTS version recommended)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/beebee1985/ReactApp1.git
   cd ReactApp1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   
   The application will be available at `http://localhost:5173`

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📁 Project Structure

```
ReactApp1/
├── src/
│   ├── components/
│   │   ├── FocusSessionTracker.tsx    # Main tracker component
│   │   └── FocusSessionTracker.css    # Component styles
│   ├── App.tsx                         # Root component
│   ├── App.css                         # App styles
│   ├── main.tsx                        # Entry point
│   ├── index.css                       # Global styles
│   └── types.ts                        # TypeScript interfaces
├── public/
│   └── vite.svg                        # Vite logo
├── index.html                          # HTML template
├── package.json                        # Dependencies
├── tsconfig.json                       # TypeScript config
├── vite.config.ts                      # Vite config
├── eslint.config.js                    # ESLint config
└── README.md                           # Documentation
```

## 🔧 How It Works

### Timer Implementation
The timer uses React's `useEffect` hook to manage a JavaScript interval:
- Increments every 1000ms (1 second) when active
- Properly cleaned up on component unmount
- Displays time in MM:SS format

### State Management
Four key state variables manage the application:
- `taskName` - Current task input value
- `isActive` - Whether a session is running
- `seconds` - Current timer value (in seconds)
- `completedSessions` - Array of finished sessions

### Session Storage
- Each session has a unique ID (timestamp-based)
- Stores task name, duration, and completion time
- Sessions displayed in reverse chronological order
- **Note:** Uses local state (resets on page refresh)

### Data Flow
1. User enters task name → `taskName` state updates
2. User clicks "Start" → `isActive` becomes `true`, timer starts
3. Timer increments `seconds` every 1000ms
4. User clicks "Stop" → Session saved to `completedSessions`, state resets

## 📝 Assignment

This project was created for **MWD4C (React Development) - Assignment 1** at triOS College / Eastern College.

### Assignment Requirements Met
- [x] New React project with Vite + TypeScript
- [x] Start focus session with task name input
- [x] Live timer showing seconds counting up
- [x] Stop button that logs session and resets timer
- [x] Display list of completed focus sessions
- [x] Proper code comments and documentation
- [x] Git repository with meaningful commits
- [x] Pushed to GitHub

### Textbook Reference
Based on: *Rippon, C. (2025). Learn React with TypeScript: A beginner's guide to building real-world, production-ready web apps with React 19 and TypeScript, 3rd Edition. Packt.*

---

**Author:** beebee1985  
**Repository:** https://github.com/beebee1985/ReactApp1  
**License:** MIT
