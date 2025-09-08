// Système de gamification
export const calculateXP = (completedTasks) => {
  return completedTasks * 100;
};

export const calculateLevel = (xp) => {
  if (xp >= 5000) return { name: 'Mode Légende', icon: '✨', color: 'from-purple-400 to-pink-500' };
  if (xp >= 2000) return { name: 'Niveau Pro', icon: '🏆', color: 'from-yellow-400 to-orange-500' };
  if (xp >= 500) return { name: 'Expert', icon: '💪', color: 'from-green-400 to-blue-500' };
  return { name: 'Débutant', icon: '🌟', color: 'from-blue-400 to-purple-500' };
};

export const getMotivationalMessage = (level, completedTasks) => {
  const messages = {
    'Mode Légende': [
      '🌟 Vous êtes une légende vivante !',
      '👑 Maître absolu de la productivité !',
      '🚀 Rien ne peut vous arrêter !'
    ],
    'Niveau Pro': [
      '🏆 Champion de la productivité !',
      '💎 Excellence en action !',
      '⚡ Puissance maximale !'
    ],
    'Expert': [
      '💪 Force et détermination !',
      '🎯 Précision chirurgicale !',
      '🔥 En feu total !'
    ],
    'Débutant': [
      '🌟 Chaque grande réussite commence par une simple tâche !',
      '🚀 Votre aventure commence maintenant !',
      '💫 Le potentiel illimité vous attend !'
    ]
  };
  
  const levelMessages = messages[level.name] || messages['Débutant'];
  return levelMessages[completedTasks % levelMessages.length];
};