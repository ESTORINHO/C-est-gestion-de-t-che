// Système de notifications
export const requestNotificationPermission = async () => {
  if ('Notification' in window) {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  return false;
};

export const showNotification = (title, options = {}) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    return new Notification(title, {
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      ...options
    });
  }
};

export const scheduleTaskReminder = (task) => {
  if (!task.dueDate) return;
  
  const dueTime = new Date(task.dueDate).getTime();
  const now = Date.now();
  const timeUntilDue = dueTime - now;
  
  if (timeUntilDue > 0 && timeUntilDue <= 24 * 60 * 60 * 1000) { // 24h
    setTimeout(() => {
      showNotification(`⏰ Rappel: ${task.title}`, {
        body: 'Cette tâche arrive à échéance bientôt !',
        tag: `task-${task.id}`
      });
    }, Math.max(0, timeUntilDue - 60 * 60 * 1000)); // 1h avant
  }
};