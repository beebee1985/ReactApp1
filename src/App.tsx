import FocusSessionTracker from "./components/FocusSessionTracker";
import "./App.css";

/**
 * Main App component
 * Renders the Focus Session Tracker application
 */
function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Focus Session Tracker</h1>
        <p>Track your focus sessions throughout the day</p>
      </header>
      <main className="app-main">
        <FocusSessionTracker />
      </main>
    </div>
  );
}

export default App;
