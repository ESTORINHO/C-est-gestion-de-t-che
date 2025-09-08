import React, { useState, useEffect } from 'react';

const AchievementNotification = ({ achievement, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (achievement) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [achievement, onClose]);

  if (!achievement) return null;

  return (
    <div className={`fixed top-4 right-4 z-50 transform transition-all duration-300 ${
      isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
    }`}>
      <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-2xl p-6 shadow-2xl border-4 border-yellow-300 max-w-sm animate-bounce">
        <div className="text-center">
          <div className="text-6xl mb-3 animate-pulse">{achievement.icon}</div>
          <h3 className="text-xl font-black text-white mb-2">🎉 ACHIEVEMENT DÉBLOQUÉ !</h3>
          <h4 className="text-lg font-bold text-yellow-100 mb-2">{achievement.name}</h4>
          <p className="text-sm text-yellow-50">{achievement.description}</p>
        </div>
        
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-2 right-2 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default AchievementNotification;