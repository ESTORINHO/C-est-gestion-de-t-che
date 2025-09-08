// Timer Pomodoro
export class PomodoroTimer {
  constructor() {
    this.workTime = 25 * 60; // 25 minutes
    this.breakTime = 5 * 60; // 5 minutes
    this.longBreakTime = 15 * 60; // 15 minutes
    this.currentTime = this.workTime;
    this.isRunning = false;
    this.isWorkSession = true;
    this.sessionsCompleted = 0;
    this.interval = null;
    this.callbacks = {};
  }

  start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.interval = setInterval(() => {
      this.currentTime--;
      this.callbacks.onTick?.(this.currentTime);
      
      if (this.currentTime <= 0) {
        this.complete();
      }
    }, 1000);
  }

  pause() {
    this.isRunning = false;
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  reset() {
    this.pause();
    this.currentTime = this.isWorkSession ? this.workTime : this.breakTime;
    this.callbacks.onTick?.(this.currentTime);
  }

  complete() {
    this.pause();
    
    if (this.isWorkSession) {
      this.sessionsCompleted++;
      this.callbacks.onWorkComplete?.(this.sessionsCompleted);
    }
    
    this.isWorkSession = !this.isWorkSession;
    
    // Long break every 4 sessions
    if (!this.isWorkSession && this.sessionsCompleted % 4 === 0) {
      this.currentTime = this.longBreakTime;
    } else {
      this.currentTime = this.isWorkSession ? this.workTime : this.breakTime;
    }
    
    this.callbacks.onComplete?.(this.isWorkSession);
  }

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  on(event, callback) {
    this.callbacks[event] = callback;
  }
}