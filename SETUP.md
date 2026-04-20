# Setup Instructions for ReactApp1

## Current Status

✅ Project structure created
✅ All code implemented and commented
✅ Git repository initialized
✅ Initial commit completed

## Next Steps

### 1. Install Dependencies

Before running the application, install the required packages:

```bash
cd c:\Users\nyachuba\source\repos\canada\ReactApp1
npm install
```

### 2. Run the Development Server

After dependencies are installed, start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 3. Set Up GitHub Repository

#### Create a new repository on GitHub:

1. Go to https://github.com/new
2. Repository name: **ReactApp1**
3. Keep it public or private (your choice)
4. **DO NOT** initialize with README, .gitignore, or license
5. Click "Create repository"

#### Connect your local repository to GitHub:

```bash
git remote add origin https://github.com/YOUR_USERNAME/ReactApp1.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### 4. Submit to Instructor

Send the link to your GitHub repository via Microsoft Teams or email:

```
https://github.com/YOUR_USERNAME/ReactApp1.git
```

## Features Implemented

### ✅ All Assignment Requirements Met:

1. **New React Project** - Created with Vite + TypeScript
2. **Focus Session Tracking App** with:
   - ✅ Start new focus session with task name input
   - ✅ Live timer showing seconds counting up
   - ✅ Stop button that logs the session and resets timer
   - ✅ List of completed focus sessions (task name and duration)
3. **Code Quality**:
   - ✅ Proper TypeScript interfaces and types
   - ✅ Comprehensive code comments
   - ✅ Clean component structure
   - ✅ React hooks (useState, useEffect, useRef)
4. **Git Repository**:
   - ✅ Initialized with meaningful commit messages
   - ✅ Ready to push to GitHub

## Project Structure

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
├── index.html                          # HTML template
├── package.json                        # Dependencies
├── tsconfig.json                       # TypeScript config
├── vite.config.ts                      # Vite config
└── README.md                           # Project documentation
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features
- **Git** - Version control

## How the Application Works

### Timer Implementation

- Uses `useEffect` hook to manage interval
- Updates every 1000ms (1 second)
- Properly cleaned up on unmount or when stopped

### State Management

- `taskName` - Current task input value
- `isActive` - Whether session is running
- `seconds` - Current timer value
- `completedSessions` - Array of finished sessions

### Session Logging

- Each session gets unique ID (timestamp)
- Stores task name, duration, and completion time
- Displayed in reverse chronological order

## Build and Deploy

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

The production-ready files will be in the `dist/` folder.

## Notes

- The application uses local state (no database), so sessions are lost on page refresh
- Timer shows MM:SS format during active session
- Completed sessions show duration in human-readable format (e.g., "2m 30s")
- Responsive design works on mobile and desktop
- Supports both light and dark color schemes
