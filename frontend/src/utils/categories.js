// Système de catégories/tags
export const CATEGORIES = {
  WORK: { id: 'work', name: 'Travail', icon: '💼', color: 'from-blue-500 to-blue-600' },
  PERSONAL: { id: 'personal', name: 'Personnel', icon: '🏠', color: 'from-green-500 to-green-600' },
  STUDY: { id: 'study', name: 'Études', icon: '📚', color: 'from-purple-500 to-purple-600' },
  HEALTH: { id: 'health', name: 'Santé', icon: '💪', color: 'from-red-500 to-red-600' },
  HOBBY: { id: 'hobby', name: 'Loisirs', icon: '🎨', color: 'from-pink-500 to-pink-600' },
  SHOPPING: { id: 'shopping', name: 'Courses', icon: '🛒', color: 'from-orange-500 to-orange-600' }
};

export const getCategoryById = (id) => {
  return Object.values(CATEGORIES).find(cat => cat.id === id) || CATEGORIES.PERSONAL;
};