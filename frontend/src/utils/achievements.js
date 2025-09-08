// Système d'achievements
export const ACHIEVEMENTS = {
  FIRST_TASK: { id: 'first_task', name: 'Premier Pas', icon: '🌟', description: 'Créer votre première tâche' },
  TASK_MASTER: { id: 'task_master', name: 'Maître des Tâches', icon: '🏆', description: 'Compléter 10 tâches' },
  SPEED_DEMON: { id: 'speed_demon', name: 'Démon de Vitesse', icon: '⚡', description: 'Compléter 5 tâches en un jour' },
  PERFECTIONIST: { id: 'perfectionist', name: 'Perfectionniste', icon: '💎', description: '100% de taux de réussite avec 20+ tâches' },
  STREAK_WARRIOR: { id: 'streak_warrior', name: 'Guerrier des Séries', icon: '🔥', description: '7 jours consécutifs d\'activité' },
  LEGEND: { id: 'legend', name: 'Légende Vivante', icon: '👑', description: 'Atteindre 5000 XP' }
};

export const checkAchievements = (stats, tasks, streakDays = 0) => {
  const unlocked = [];
  
  if (stats.total >= 1) unlocked.push(ACHIEVEMENTS.FIRST_TASK);
  if (stats.completed >= 10) unlocked.push(ACHIEVEMENTS.TASK_MASTER);
  if (stats.completed >= 20 && stats.total > 0 && (stats.completed / stats.total) === 1) unlocked.push(ACHIEVEMENTS.PERFECTIONIST);
  if (streakDays >= 7) unlocked.push(ACHIEVEMENTS.STREAK_WARRIOR);
  if (stats.completed * 100 >= 5000) unlocked.push(ACHIEVEMENTS.LEGEND);
  
  return unlocked;
};