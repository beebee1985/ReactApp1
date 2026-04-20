/**
 * Interface representing a completed focus session
 */
export interface FocusSession {
  id: string;
  taskName: string;
  duration: number; // duration in seconds
  completedAt: Date;
}
