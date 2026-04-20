import { useState, useEffect, useRef } from 'react';
import { FocusSession } from '../types';
import './FocusSessionTracker.css';

/**
 * FocusSessionTracker Component
 * Main component for tracking focus sessions
 * 
 * Features:
 * - Start a new focus session with a task name
 * - Display a live timer counting seconds
 * - Stop and log sessions
 * - Display completed sessions history
 */
const FocusSessionTracker = () => {
  // State for the current task name input
  const [taskName, setTaskName] = useState<string>('');
  
  // State for whether a session is currently active
  const [isActive, setIsActive] = useState<boolean>(false);
  
  // State for the current timer value in seconds
  const [seconds, setSeconds] = useState<number>(0);
  
  // State for storing completed sessions
  const [completedSessions, setCompletedSessions] = useState<FocusSession[]>([]);
  
  // Ref to store the interval ID for cleanup
  const intervalRef = useRef<number | null>(null);

  /**
   * Effect hook to manage the timer
   * Runs whenever isActive state changes
   * Increments seconds every 1000ms when active
   */
  useEffect(() => {
    if (isActive) {
      // Start the timer - increment seconds every 1000ms
      intervalRef.current = window.setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    } else {
      // Clear the interval when not active
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    // Cleanup function to clear interval on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive]);

  /**
   * Handles starting a new focus session
   * Validates that a task name is provided
   */
  const handleStart = () => {
    if (taskName.trim() === '') {
      alert('Please enter a task name before starting.');
      return;
    }
    setIsActive(true);
  };

  /**
   * Handles stopping the current focus session
   * Logs the session and resets the timer
   */
  const handleStop = () => {
    if (!isActive) return;

    // Create a new session object
    const newSession: FocusSession = {
      id: Date.now().toString(), // Simple ID generation using timestamp
      taskName: taskName,
      duration: seconds,
      completedAt: new Date(),
    };

    // Add the new session to the completed sessions list
    setCompletedSessions((prevSessions) => [newSession, ...prevSessions]);

    // Reset the form
    setIsActive(false);
    setSeconds(0);
    setTaskName('');
  };

  /**
   * Formats seconds into MM:SS format
   * @param totalSeconds - Total seconds to format
   * @returns Formatted time string
   */
  const formatTime = (totalSeconds: number): string => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  /**
   * Formats duration in seconds to a readable string
   * @param totalSeconds - Total seconds to format
   * @returns Human-readable duration string
   */
  const formatDuration = (totalSeconds: number): string => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  return (
    <div className="focus-tracker">
      {/* Session Input Section */}
      <div className="tracker-card">
        <h2>Current Session</h2>
        
        <div className="input-group">
          <label htmlFor="task-input">Task Name:</label>
          <input
            id="task-input"
            type="text"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            placeholder="Enter your task name"
            disabled={isActive}
            className="task-input"
          />
        </div>

        {/* Timer Display */}
        <div className="timer-display">
          <div className="timer-label">Time Elapsed</div>
          <div className="timer-value">{formatTime(seconds)}</div>
        </div>

        {/* Control Buttons */}
        <div className="button-group">
          {!isActive ? (
            <button 
              onClick={handleStart} 
              className="btn btn-start"
              disabled={taskName.trim() === ''}
            >
              Start Session
            </button>
          ) : (
            <button 
              onClick={handleStop} 
              className="btn btn-stop"
            >
              Stop Session
            </button>
          )}
        </div>

        {isActive && (
          <div className="session-status">
            <span className="status-indicator"></span>
            Session in progress...
          </div>
        )}
      </div>

      {/* Completed Sessions List */}
      <div className="tracker-card">
        <h2>Completed Sessions ({completedSessions.length})</h2>
        
        {completedSessions.length === 0 ? (
          <p className="empty-state">No completed sessions yet. Start your first focus session!</p>
        ) : (
          <div className="sessions-list">
            {completedSessions.map((session) => (
              <div key={session.id} className="session-item">
                <div className="session-info">
                  <h3 className="session-task">{session.taskName}</h3>
                  <p className="session-time">
                    Completed at: {session.completedAt.toLocaleTimeString()}
                  </p>
                </div>
                <div className="session-duration">
                  {formatDuration(session.duration)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FocusSessionTracker;
